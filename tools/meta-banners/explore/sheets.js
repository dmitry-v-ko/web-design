import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { directory, versions, sizes, samplePaths, escape } from './render.js';

export async function buildSheet(format) {
  const size=sizes.find(s=>s.id===format);
  if (!size) throw new Error(`format: unknown ${format}`);
  const configs=await Promise.all((await samplePaths()).map(async f=>JSON.parse(await readFile(f,'utf8'))));
  const rows=[];
  for(const config of configs) {
    const images=[];
    for(const id of Object.keys(versions)) {
      const name=`${id}-${config.name}-${format}`;
      const bytes=await readFile(path.join(directory,'out',`${name}.png`));
      images.push(`<img alt="${name}" src="data:image/png;base64,${bytes.toString('base64')}">`);
    }
    rows.push(`<section data-ad="${config.name}"><h2>${escape(config.brand)} · ${escape(config.text.badge)}</h2><div class="tiles">${images.join('')}</div></section>`);
  }
  return `<!doctype html><html lang="ru"><meta charset="utf-8"><title>${format} comparison</title>
    <style>*{box-sizing:border-box}body{margin:0;padding:48px;width:2892px;background:#e5e5e1;color:#272727;font-family:Arial,sans-serif}
    h1{font-size:44px;font-weight:500;margin:0 0 36px}header,.tiles{display:grid;grid-template-columns:repeat(5,540px);gap:24px}
    header{margin-bottom:28px}header div{font-size:36px;line-height:1.22;letter-spacing:-.025em}
    h2{font-size:30px;font-weight:400;margin:36px 0 16px}img{display:block;width:540px;height:${540*size.height/size.width}px}
    </style><body><h1>${format} · ${size.width} × ${size.height} · 5 methods / 3 ads</h1>
    <header>${Object.entries(versions).map(([id,v])=>`<div data-version="${id}">${escape(`${id} · ${v.skill}`)}</div>`).join('')}</header>
    ${rows.join('')}</body></html>`;
}

export async function sheets() {
  const browser=await chromium.launch();
  try {
    const page=await browser.newPage({viewport:{width:2892,height:1000},deviceScaleFactor:1});
    for(const size of sizes) {
      await page.setContent(await buildSheet(size.id));
      await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));});
      const bytes=await page.screenshot({type:'png',fullPage:true});
      if(bytes.length>6*1024*1024)throw new Error(`${size.id}: sheet exceeds 6 MB`);
      await writeFile(path.join(directory,'out',`compare-${size.id}.png`),bytes);
    }
  } finally {await browser.close();}
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {await sheets();console.log('Rendered four comparison sheets.');}
  catch(error){console.error(error.message);process.exitCode=1;}
}
