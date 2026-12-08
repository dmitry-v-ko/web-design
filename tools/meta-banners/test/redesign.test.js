import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import { readFile, mkdtemp, writeFile, readdir, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';
import * as api from '../generator.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const sizes = JSON.parse(await readFile(path.join(root, 'sizes.json'), 'utf8'));
const sample = JSON.parse(await readFile(path.join(root, 'samples/config.json'), 'utf8'));
const all = { ...sample, text: Object.fromEntries(Object.keys(sample.text).map(key => [key, `${key}: Привет <b>& мир</b>`])) };
let browser, page, temp;
before(async () => {
  temp = await mkdtemp(path.join(tmpdir(), 'meta-redesign-'));
  browser = await chromium.launch();
  page = await browser.newPage();
});
after(async () => { await browser?.close(); await rm(temp, { recursive: true, force: true }); });

async function measure(config, size) {
  await api.renderPage(page, await api.prepareConfig(config, temp, page), size);
  return page.evaluate(() => {
    const rect = n => { const r = n.getBoundingClientRect(); return { x:r.x, y:r.y, right:r.right, bottom:r.bottom, width:r.width, height:r.height }; };
    return {
      area: rect(document.querySelector('main')),
      u: parseFloat(getComputedStyle(document.querySelector('#content')).getPropertyValue('--u')),
      boxes: [...document.querySelectorAll('[data-block],.brand')].map(n => {
        const s = getComputedStyle(n);
        return { ...rect(n), name:n.dataset.block ?? 'brand', font:parseFloat(s.fontSize),
          background:s.backgroundColor, border:parseFloat(s.borderTopWidth),
          padding:['Top','Right','Bottom','Left'].map(side => parseFloat(s[`padding${side}`])),
          sw:n.scrollWidth, cw:n.clientWidth, sh:n.scrollHeight, ch:n.clientHeight };
      })
    };
  });
}
const intersects = (a,b) => Math.min(a.right,b.right) - Math.max(a.x,b.x) > .1 && Math.min(a.bottom,b.bottom) - Math.max(a.y,b.y) > .1;
function contained({ boxes, area }, label) {
  for (const b of boxes) {
    assert.ok(b.x >= area.x-.05 && b.right <= area.right+.05 && b.y >= area.y-.05 && b.bottom <= area.bottom+.05, `${label}: ${b.name} outside usable area`);
    assert.ok(b.sw <= b.cw && b.sh <= b.ch, `${label}: ${b.name} overflows`);
  }
  for (let i=0;i<boxes.length;i++) for (const b of boxes.slice(i+1)) assert.ok(!intersects(boxes[i],b), `${label}: ${boxes[i].name}/${b.name} overlap`);
}
function pngSize(bytes) { return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]; }
function jpgSize(bytes) {
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  for (let i=2;i<bytes.length;) {
    const marker=bytes[i+1], length=bytes.readUInt16BE(i+2);
    if ([0xc0,0xc1,0xc2].includes(marker)) return [bytes.readUInt16BE(i+7),bytes.readUInt16BE(i+5)];
    i += length+2;
  }
  assert.fail('JPEG size missing');
}
async function cli(config, label) {
  const cwd = path.join(temp,label);
  await writeFile(`${cwd}.json`, JSON.stringify(config));
  // Each invocation has its own working directory and output, including the failing one.
  await mkdir(cwd);
  return { ...spawnSync(process.execPath,[path.join(root,'generate.js'),`${cwd}.json`], { cwd, encoding:'utf8' }), output:path.join(cwd,'_output/meta-banners') };
}

test('[AC-4] redesign: README and sample CLI inputs each export exactly ten correctly sized files', async () => {
  const readme = await readFile(path.join(root,'README.md'),'utf8');
  const example = JSON.parse(readme.match(/```json\n([\s\S]*?)\n```/)[1]);
  for (const [i, config] of [example,sample].entries()) {
    const result = await cli(config,`export-${i}`);
    assert.equal(result.status,0,result.stderr);
    assert.deepEqual((await readdir(result.output)).sort(),sizes.flatMap(s=>['png','jpg'].map(ext=>`${config.name}-${s.id}.${ext}`)).sort());
    for (const size of sizes) for (const ext of ['png','jpg']) {
      const bytes = await readFile(path.join(result.output,`${config.name}-${size.id}.${ext}`));
      assert.deepEqual(ext==='png'?pngSize(bytes):jpgSize(bytes),[size.width,size.height]);
    }
  }
});
test('[AC-5] redesign: shared tokens define a positive grid, spacing and compact type scale', () => {
  const t=api.tokens;
  assert.ok(t,'export tokens');
  assert.ok(t.unit>0);
  for (const key of ['spacing','type']) assert.ok(Array.isArray(t[key]) && t[key].length && t[key].every(n=>Number.isFinite(n)&&n>0));
  assert.ok(t.type.length<=6);
  assert.ok(Number.isInteger(t.grid.columns)&&t.grid.columns>0);
  assert.ok(t.spacing.includes(t.grid.gutter));
});
test('[AC-6] [AC-7] [AC-8] redesign: all formats use the shared type, spacing and column edges', async () => {
  assert.ok(api.tokens,'export tokens');
  for (const size of sizes) {
    const { area,u,boxes }=await measure(sample,size), t=api.tokens;
    assert.ok(Number.isFinite(u)&&u>0);
    const gap=t.grid.gutter*u, col=(area.width-gap*(t.grid.columns-1))/t.grid.columns;
    const lefts=Array.from({length:t.grid.columns},(_,i)=>area.x+i*(col+gap));
    const rights=lefts.map(x=>x+col);
    for (const b of boxes) {
      assert.ok(t.type.some(step=>Math.abs(b.font-step*u)<=.5),`${size.id}/${b.name}: type`);
      assert.ok(lefts.some(x=>Math.abs(b.x-x)<=1),`${size.id}/${b.name}: left grid edge`);
      assert.ok(rights.some(x=>Math.abs(b.right-x)<=1),`${size.id}/${b.name}: right grid edge`);
    }
    const distances=[Math.min(...boxes.map(b=>b.x))-area.x,area.right-Math.max(...boxes.map(b=>b.right)),Math.min(...boxes.map(b=>b.y))-area.y,area.bottom-Math.max(...boxes.map(b=>b.bottom))];
    for (const a of boxes) for (const b of boxes) {
      // Adjacent boxes share a projected axis, with no box between them in that corridor.
      const x=Math.max(a.x,b.x), right=Math.min(a.right,b.right);
      if (right>x+.1 && b.y>=a.bottom-.1 && !boxes.some(c=>c!==a&&c!==b&&c.y>=a.bottom-.1&&c.bottom<=b.y+.1&&c.right>x+.1&&c.x<right-.1)) distances.push(b.y-a.bottom);
      const y=Math.max(a.y,b.y), bottom=Math.min(a.bottom,b.bottom);
      if (bottom>y+.1 && b.x>=a.right-.1 && !boxes.some(c=>c!==a&&c!==b&&c.x>=a.right-.1&&c.right<=b.x+.1&&c.bottom>y+.1&&c.y<bottom-.1)) distances.push(b.x-a.right);
    }
    for (const d of distances) assert.ok([0,...t.spacing].some(step=>Math.abs(d-step*u)<=1),`${size.id}: off-scale gap ${d}, u=${u}`);
  }
});
test('[AC-9] [AC-10] [AC-11] redesign: headline hierarchy, padded CTA and full composition in every ratio', async () => {
  for (const size of sizes) {
    const { area,u,boxes }=await measure(sample,size);
    const header=boxes.find(b=>b.name==='header'), disclaimer=boxes.find(b=>b.name==='disclaimer'), cta=boxes.find(b=>b.name==='cta-text');
    assert.equal(header.font,Math.max(...boxes.map(b=>b.font)));
    assert.ok(header.font>=3*disclaimer.font && disclaimer.font>=18);
    assert.ok(boxes.filter(b=>b.font===header.font).length<=2);
    assert.ok(cta.border>=1 || !['transparent','rgba(0, 0, 0, 0)'].includes(cta.background));
    assert.ok(cta.padding.every(p=>p>=Math.min(...api.tokens.spacing)*u-.05));
    assert.ok(!intersects(header,cta));
    assert.ok(Math.max(...boxes.map(b=>b.right))-Math.min(...boxes.map(b=>b.x))>=area.width*.8);
    assert.ok(Math.max(...boxes.map(b=>b.bottom))-Math.min(...boxes.map(b=>b.y))>=area.height*.8);
  }
});
test('[AC-12] [AC-13] redesign: all blocks and long copy stay inside every usable area without overlap', async () => {
  const cases=[sample,all,...['Текст '.repeat(100),'W'.repeat(80)].map(long=>({...all,text:{...all.text,header:long,body:long,disclaimer:long}}))];
  for (const size of sizes) for (const config of cases) {
    const result=await measure(config,size);
    contained(result,size.id);
    if (size.id==='stories-reels') for (const b of result.boxes) assert.ok(b.x>=64.8-.05&&b.right<=1015.2+.05&&b.y>=268.8-.05&&b.bottom<=1248+.05);
    for (const [name,text] of Object.entries(config.text)) assert.equal(await page.locator(`[data-block="${name}"]`).textContent(),text);
  }
});
test('[AC-14] redesign: excessive text fails with actionable error before writing any files', async () => {
  const result=await cli({...sample,text:{header:'Текст '.repeat(2000)}},'excessive');
  assert.notEqual(result.status,0);
  assert.match(result.stderr,/сократите текст/);
  assert.deepEqual(await readdir(result.output).catch(()=>[]),[]);
});
