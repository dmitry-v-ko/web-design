import { readFile, readdir, mkdir, writeFile, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { prepareConfig } from '../generator.js';

export const directory = path.dirname(fileURLToPath(import.meta.url));
export const versions = JSON.parse(await readFile(new URL('./versions.json',import.meta.url),'utf8'));
export const sizes = JSON.parse(await readFile(new URL('../sizes.json',import.meta.url),'utf8')).filter(s=>s.id!=='landscape');
export const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const layouts = Object.fromEntries(await Promise.all(Object.entries(versions).map(async ([id,v])=>[id,(await import(`./${v.module}`)).default])));

export function buildHtml(config,size,version) {
  if (!layouts[version]) throw new Error(`version: unknown ${version}`);
  const layout=layouts[version](config,size.width>size.height);
  const inset=side=>{
    const dimension=['top','bottom'].includes(side)?size.height:size.width;
    const margin=layout.grid?dimension/8:Math.min(size.width,size.height)*.075;
    return Math.max(margin,(size.safeZone?.[side]??0)*dimension);
  };
  const blocks=layout.blocks.filter(name=>name==='brand'?config.brand:config.text[name]).map(name=>name==='brand'
    ? `<div class="brand">${escape(config.brand)}</div>`
    : `<div data-block="${name}">${escape(config.text[name])}</div>`).join('');
  return `<!doctype html><html lang="ru"><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
    <title>${escape(version+' / '+config.name+' / '+size.id)}</title>
    <style>*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%}
    body{background:${layout.background};color:${layout.color};font-family:${layout.font}}
    main{position:absolute;top:${inset('top')}px;bottom:${inset('bottom')}px;left:${inset('left')}px;right:${inset('right')}px;--scale:1}
    [data-block],.brand{position:absolute;margin:0;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.25;max-width:100%}
    [data-block="header"]{padding-bottom:.14em}
    ${layout.grid?'main{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));align-items:start}[data-block],.brand{position:static;min-width:0}':''}
    ${layout.css}</style><body><main>${blocks}</main></body></html>`;
}

export async function renderPage(page,config,size,version) {
  await page.setViewportSize({width:size.width,height:size.height});
  await page.setContent(buildHtml(config,size,version));
  await page.evaluate(async () => {
    await document.fonts.ready;
    const area=document.querySelector('main');
    const nodes=[...area.children];
    const failure=()=>{
      const bounds=area.getBoundingClientRect();
      for (const [i,n] of nodes.entries()) {
        const r=n.getBoundingClientRect();
        if (r.left<bounds.left-.05||r.right>bounds.right+.05||r.top<bounds.top-.05||r.bottom>bounds.bottom+.05||n.scrollWidth>n.clientWidth||n.scrollHeight>n.clientHeight) return n;
        for (const other of nodes.slice(i+1)) {
          const b=other.getBoundingClientRect();
          if (Math.min(r.right,b.right)-Math.max(r.left,b.left)>.05&&Math.min(r.bottom,b.bottom)-Math.max(r.top,b.top)>.05) {
            // Name the expanded copy, not its small neighbour, when boxes collide.
            return n.textContent.length>=other.textContent.length?n:other;
          }
        }
      }
    };
    // Preserve readable type: exploration rejects copy below 75%, unlike the production all-block renderer.
    let scale=1;
    while (failure()&&scale>.75) { scale=Math.max(.75,scale*.95);area.style.setProperty('--scale',scale); }
    const bad=failure();
    if (bad) throw new Error(`${bad.dataset.block??'brand'}: text does not fit; shorten this block`);
  });
}

export async function samplePaths() {
  return (await readdir(path.join(directory,'samples'))).filter(f=>f.endsWith('.json')).sort().map(f=>path.join(directory,'samples',f));
}

export async function generate(inputs=undefined,output=path.join(directory,'out'),ids=Object.keys(versions)) {
  inputs??=await samplePaths();
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage({deviceScaleFactor:1}), files=[];
    for (const input of inputs) {
      const raw=JSON.parse(await readFile(input,'utf8'));
      const config=await prepareConfig(raw,path.dirname(input),page);
      const name=config.name??path.parse(input).name;
      if (!/^[\p{L}\p{N}_-]+$/u.test(name)) throw new Error('name: unsafe filename');
      for (const id of ids) for (const size of sizes) {
        await renderPage(page,config,size,id);
        files.push({filename:path.join(output,`${id}-${name}-${size.id}.png`),bytes:await page.screenshot({type:'png'})});
      }
    }
    // Finish every fit check before writing any PNG, as in the existing generator.
    for (const {filename} of files) {
      const existing=await lstat(filename).catch(e=>{if(e.code!=='ENOENT')throw e;});
      if(existing&&!existing.isFile())throw new Error(`output: refusing non-file ${filename}`);
    }
    await mkdir(output,{recursive:true});
    for (const {filename,bytes} of files) await writeFile(filename,bytes);
    return files.map(f=>f.filename);
  } finally {await browser.close();}
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const [input,output,version]=process.argv.slice(2);
  try {const files=await generate(input?[path.resolve(input)]:undefined,output,version?[version]:undefined);console.log(`Rendered ${files.length} PNGs.`);}
  catch(error){console.error(error.message);process.exitCode=1;}
}
