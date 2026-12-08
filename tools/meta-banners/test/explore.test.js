import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import { readFile, readdir, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';
import { prepareConfig } from '../generator.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const repository = path.resolve(root, '../..');
const directory = path.join(root, 'explore');
const versions = ['M1', 'M2', 'M3', 'M4', 'M5'];
const formats = [['feed-square',1080,1080], ['feed-portrait',1080,1350], ['stories-reels',1080,1920], ['landscape-wide',1200,628]];
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const dimensions = bytes => [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
let browser, page, temp;
before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage({ deviceScaleFactor: 1 });
  temp = await mkdtemp(path.join(tmpdir(), 'meta-explore-'));
});
after(async () => { await browser?.close(); await rm(temp, { recursive:true, force:true }); });
async function samples() {
  const files = (await readdir(path.join(directory, 'samples'))).filter(f => f.endsWith('.json'));
  return Promise.all(files.map(f => json(path.join(directory, 'samples', f))));
}

test('[AC-4] catalogue: three Russian product samples validate with the existing input contract', async () => {
  const configs = await samples();
  assert.equal(configs.length, 3);
  assert.equal(new Set(configs.map(c => c.name)).size, 3);
  assert.equal(new Set(configs.map(c => c.text.badge)).size, 3);
  for (const config of configs) {
    await prepareConfig(config, directory, page);
    assert.ok(config.brand);
    assert.ok(Object.keys(config.text).length >= 6);
    for (const text of Object.values(config.text)) assert.match(text, /[А-Яа-яЁё]/);
  }
});

test('[AC-5] catalogue: every combination has exactly one committed PNG of the right size', async () => {
  const configs = await samples();
  const expected = versions.flatMap(v => configs.flatMap(c => formats.map(([f]) => `${v}-${c.name}-${f}.png`)));
  assert.deepEqual((await readdir(path.join(directory,'out'))).filter(f => /^M\d-.*\.png$/.test(f)).sort(), expected.sort());
  for (const v of versions) for (const c of configs) for (const [f,w,h] of formats) {
    assert.deepEqual(dimensions(await readFile(path.join(directory,'out',`${v}-${c.name}-${f}.png`))), [w,h]);
  }
});

test('[AC-6] catalogue: each method in the design brief maps to exactly one version', async () => {
  const map = await json(path.join(directory, 'versions.json'));
  const doc = await readFile(path.join(root,'../../docs/design/meta-banner-design-skills.md'), 'utf8');
  const headings = [...doc.matchAll(/^### (M\d)\. (.+)$/gm)];
  assert.deepEqual(Object.keys(map), versions);
  assert.equal(headings.length, 5);
  assert.equal(new Set(Object.values(map).map(v => v.skill)).size, 5);
  for (const [,id,skill] of headings) {
    assert.equal(map[id].skill, skill);
    assert.ok(map[id].source);
    assert.ok((await readFile(path.join(directory, map[id].module),'utf8')).length);
  }
});

test('[AC-7] [AC-8] [AC-9] [AC-10] catalogue: all sixty real browser layouts subtract, separate and fit', async () => {
  const { renderPage } = await import('../explore/render.js');
  const sizes = await json(path.join(root, 'sizes.json'));
  for (const version of versions) for (const config of await samples()) for (const [format,w,h] of formats) {
    const label = `${version}/${config.name}/${format}`;
    await renderPage(page, await prepareConfig(config,directory,page), sizes.find(s => s.id===format), version);
    const boxes = await page.locator('[data-block],.brand').evaluateAll(nodes => nodes.map(n => {
      const r=n.getBoundingClientRect(), s=getComputedStyle(n);
      return { name:n.dataset.block??'brand', x:r.x, y:r.y, right:r.right, bottom:r.bottom,
        width:r.width,height:r.height,font:parseFloat(s.fontSize),sw:n.scrollWidth,cw:n.clientWidth,sh:n.scrollHeight,ch:n.clientHeight };
    }));
    assert.ok(boxes.length>=2 && boxes.length<=4, label);
    assert.ok(boxes.filter(b=>b.name!=='brand').length<Object.keys(config.text).length, label);
    const fonts=boxes.map(b=>b.font).sort((a,b)=>b-a);
    assert.ok(fonts[0]>=3*fonts[1]-.01, `${label}: type ratio ${fonts}`);
    if (version==='M1') assert.ok(fonts[0]>=4*fonts[1]-.01, label);
    if (['M2','M3'].includes(version)) assert.ok(boxes.length<=3,label);
    if (version==='M2') {
      assert.equal(new Set(fonts).size,2,label);
      assert.ok(boxes.reduce((a,b)=>a+b.width*b.height,0)<=w*h/2,label);
    }
    for (const b of boxes) {
      assert.ok(b.x>=-.05&&b.y>=-.05&&b.right<=w+.05&&b.bottom<=h+.05,`${label}: ${b.name} outside canvas`);
      assert.ok(b.sw<=b.cw&&b.sh<=b.ch,`${label}: ${b.name} clipped`);
      if (format==='stories-reels') assert.ok(b.x>=64.8-.05&&b.right<=1015.2+.05&&b.y>=268.8-.05&&b.bottom<=1248+.05,`${label}: ${b.name} unsafe`);
    }
    for (let i=0;i<boxes.length;i++) for (const b of boxes.slice(i+1)) {
      const a=boxes[i];
      assert.ok(Math.min(a.right,b.right)-Math.max(a.x,b.x)<=.05 || Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)<=.05,`${label}: ${a.name}/${b.name} overlap`);
    }
  }
});

test('[AC-11] catalogue: unfit copy identifies its block and writes no PNG, for each method', async () => {
  const config=(await samples())[0];
  for (const version of versions) {
    const input=path.join(temp,`${version}.json`), output=path.join(temp,version);
    await writeFile(input,JSON.stringify({...config,text:{...config.text,header:'Текст '.repeat(2000)}}));
    const result=spawnSync(process.execPath,[path.join(directory,'render.js'),input,output,version],{encoding:'utf8'});
    assert.notEqual(result.status,0);
    assert.match(result.stderr,/header:.*(?:fit|помещ)/);
    assert.deepEqual(await readdir(output).catch(()=>[]),[]);
  }
});

test('[AC-10] catalogue: markup is literal and an oversized secondary block also fails by name', async () => {
  const { renderPage } = await import('../explore/render.js');
  const config=(await samples())[0], size={id:'feed-square',width:1080,height:1080};
  const literal={...config,text:{...config.text,header:'<b>Свет</b>'}};
  await renderPage(page,await prepareConfig(literal,directory,page),size,'M5');
  assert.equal(await page.locator('[data-block="header"] b').count(),0);
  assert.equal(await page.locator('[data-block="header"]').textContent(),literal.text.header);
  await assert.rejects(renderPage(page,await prepareConfig({...config,text:{...config.text,body:'Текст '.repeat(2000)}},directory,page),size,'M5'),/body:.*fit/);
});

test('[AC-12] catalogue: four labelled 5-column by 3-row sheets contain the sixty actual images', async () => {
  const { buildSheet }=await import('../explore/sheets.js');
  const configs=await samples(), map=await json(path.join(directory,'versions.json'));
  assert.deepEqual((await readdir(path.join(directory,'out'))).filter(f=>f.startsWith('compare-')).sort(),formats.map(([f])=>`compare-${f}.png`).sort());
  for (const [format] of formats) {
    const sheet=await readFile(path.join(directory,'out',`compare-${format}.png`));
    assert.ok(sheet.length<6*1024*1024);
    await page.setContent(await buildSheet(format));
    assert.equal(await page.locator('img').count(),15);
    assert.equal(await page.locator('[data-ad]').count(),3);
    for (const id of versions) assert.equal(await page.locator(`[data-version="${id}"]`).textContent(),`${id} · ${map[id].skill}`);
    const images=await page.locator('img').evaluateAll(nodes=>nodes.map(n=>({alt:n.alt,src:n.src})));
    for (const id of versions) for (const c of configs) {
      const image=images.find(i=>i.alt===`${id}-${c.name}-${format}`);
      assert.ok(image);
      assert.equal(image.src,`data:image/png;base64,${(await readFile(path.join(directory,'out',`${image.alt}.png`))).toString('base64')}`);
    }
  }
});

test('[AC-15] catalogue: instruction rewrite is exactly one documents-only commit', () => {
  const result=spawnSync('git',['log','--format=%H','origin/main..HEAD','--','tools/meta-banners/README.md','AGENTS.md'],{cwd:repository,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  const commits=result.stdout.trim().split('\n').filter(Boolean);
  assert.equal(commits.length,1);
  const files=spawnSync('git',['diff-tree','--no-commit-id','--name-only','-r',commits[0]],{cwd:repository,encoding:'utf8'}).stdout.trim().split('\n');
  assert.ok(files.every(f=>['tools/meta-banners/README.md','AGENTS.md'].includes(f)),files.join(', '));
});

test('[AC-16] catalogue: composing instructions spell out message selection and measurable limits', async () => {
  const readme=await readFile(path.join(root,'README.md'),'utf8');
  for (const term of [/optional catalogue/i,/main message/i,/secondary/i,/at most 4/i,/at least 3 times/i,/14%/,/35%/,/6%/]) assert.match(readme,term);
});

test('[AC-18] [AC-19] catalogue: production renderer and its input contract stay byte-identical to GitHub main', () => {
  const result=spawnSync('git',['diff','origin/main','--','tools/meta-banners/generator.js','tools/meta-banners/generate.js','tools/meta-banners/sizes.json','tools/meta-banners/samples/config.json'],{cwd:repository,encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.equal(result.stdout,'');
});
