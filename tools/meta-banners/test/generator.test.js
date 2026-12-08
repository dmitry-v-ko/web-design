import assert from 'node:assert/strict';
import { test, before, after } from 'node:test';
import { mkdtemp, writeFile, readFile, readdir, mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const names = ['header', 'subheader', 'body', 'highlight', 'badge', 'cta-text', 'caption', 'disclaimer'];
const allText = Object.fromEntries(names.map(name => [name, `${name}: Привет <b>& мир</b>`]));
let temp, browser, page, api, sizes;
before(async () => {
  temp = await mkdtemp(path.join(tmpdir(), 'meta-banners-'));
  browser = await chromium.launch();
  page = await browser.newPage();
});
after(async () => { await browser?.close(); await rm(temp, { recursive: true, force: true }); });

async function run(config, label = 'case') {
  const cwd = path.join(temp, label);
  await mkdir(cwd, { recursive: true });
  const filename = path.join(cwd, 'config.json');
  await writeFile(filename, typeof config === 'string' ? config : JSON.stringify(config));
  const result = spawnSync(process.execPath, [path.join(root, 'generate.js'), filename], { cwd, encoding: 'utf8' });
  return { ...result, cwd, output: path.join(cwd, '_output/meta-banners') };
}
async function rejected(config, pattern, label) {
  const result = await run(config, label);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, pattern);
  assert.deepEqual(await readdir(result.output).catch(() => []), []);
}
async function loadApi() {
  api ??= await import('../generator.js');
  sizes ??= JSON.parse(await readFile(path.join(root, 'sizes.json'), 'utf8'));
}
async function layout(config, size) {
  await loadApi();
  const prepared = await api.prepareConfig(config, temp, page);
  await api.renderPage(page, prepared, size ?? sizes[0]);
}
function dimensions(bytes) {
  if (bytes.subarray(1, 4).toString() === 'PNG') return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  assert.equal(bytes.readUInt16BE(0), 0xffd8);
  for (let i = 2; i < bytes.length;) {
    assert.equal(bytes[i], 0xff);
    const marker = bytes[i + 1], length = bytes.readUInt16BE(i + 2);
    if ([0xc0, 0xc1, 0xc2].includes(marker)) return [bytes.readUInt16BE(i + 7), bytes.readUInt16BE(i + 5)];
    i += length + 2;
  }
  assert.fail('JPEG has no size header');
}
async function pixel(bytes, x, y) {
  return page.evaluate(async ({ base64, x, y }) => {
    const img = new Image(); img.src = `data:image/png;base64,${base64}`; await img.decode();
    const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0);
    return [...ctx.getImageData(x, y, 1, 1).data].slice(0, 3);
  }, { base64: bytes.toString('base64'), x, y });
}

test('[AC-1] invalid or broken background fails before writing output', async () => {
  await writeFile(path.join(temp, 'broken.png'), 'not an image');
  for (const background of [undefined, 42, '', 'not-a-color', 'missing.png', path.join(temp, 'broken.png')]) {
    await rejected({ background, text: {} }, /background/);
  }
});
test('[AC-2] malformed JSON and invalid text values identify their field', async () => {
  await rejected('{oops', /JSON/);
  for (const text of [null, [], 'hello', 2]) await rejected({ background: '#fff', text }, /text/);
  await rejected({ background: '#fff', text: { header: 12 } }, /text.header/);
});
test('[AC-3] unknown and noncanonical keys list allowed block names', async () => {
  for (const key of ['foo', 'Header', 'Header / Display']) {
    const result = await run({ background: '#fff', text: { [key]: 'hello' } });
    assert.notEqual(result.status, 0);
    assert.ok(result.stderr.includes(key));
    for (const name of names) assert.ok(result.stderr.includes(name));
  }
});
test('[AC-4] Meta ad setup fields are rejected with the header alternative', async () => {
  for (const key of ['Primary Text', 'Headline', 'Description', 'CTA Button']) {
    await rejected({ background: '#fff', text: { [key]: 'hello' } }, /Meta.*header/);
    await rejected({ background: '#fff', text: {}, [key]: 'hello' }, /Meta.*header/);
  }
});
test('[AC-5] each supplied block occurs exactly once with literal text', async () => {
  await layout({ background: '#fff', text: allText });
  assert.deepEqual(await page.locator('[data-block]').evaluateAll(nodes => Object.fromEntries(nodes.map(n => [n.dataset.block, n.textContent]))), allText);
  assert.equal(await page.locator('[data-block]').count(), 8);
  assert.equal(await page.locator('[data-block] b').count(), 0);
  await layout({ background: '#fff', text: { header: 'Only header' } });
  assert.equal(await page.locator('[data-block]').count(), 1);
});
test('[AC-6] size registry includes required formats and owns all export dimensions', async () => {
  await loadApi();
  for (const pair of [[1080,1080], [1080,1350], [1080,1920], [1200,628], [1080,566]]) {
    assert.ok(sizes.some(s => s.width === pair[0] && s.height === pair[1]));
  }
  assert.equal(new Set(sizes.map(s => s.id)).size, sizes.length);
  for (const size of sizes) { assert.ok(size.id); assert.ok(size.ratio); }
  const vertical = sizes.find(s => s.ratio === '9:16');
  assert.ok(vertical.safeZone.top >= 0.14); assert.ok(vertical.safeZone.bottom >= 0.20);
  for (const file of ['generator.js', 'generate.js']) {
    assert.doesNotMatch(await readFile(path.join(root, file), 'utf8'), /\b(?:1080|1350|1920|1200|628|566)\b/);
  }
});
test('[AC-7] CLI exports exact PNG and JPEG dimensions for every format', async () => {
  await loadApi();
  const result = await run({ name: 'export', background: '#1a73e8', text: allText }, 'export');
  assert.equal(result.status, 0, result.stderr);
  assert.equal((await readdir(result.output)).length, 2 * sizes.length);
  for (const size of sizes) for (const ext of ['png', 'jpg']) {
    assert.deepEqual(dimensions(await readFile(path.join(result.output, `export-${size.id}.${ext}`))), [size.width, size.height]);
  }
});
test('[AC-8] solid CSS color survives rendering', async () => {
  await layout({ background: '#1a73e8', text: { header: 'Hello' } });
  const rgb = await pixel(await page.screenshot(), 2, 2);
  [26,115,232].forEach((expected, i) => assert.ok(Math.abs(expected - rgb[i]) <= 2));
  await layout({ background: 'rgb(26, 115, 232)', text: {} });
  assert.deepEqual(await pixel(await page.screenshot(), 2, 2), [26,115,232]);
});
test('[AC-9] local image uses cover without empty bars', async () => {
  await page.setViewportSize({ width: 240, height: 80 });
  await page.setContent('<body style="margin:0;background:#ff0000"></body>');
  await page.screenshot({ path: path.join(temp, 'red.png') });
  await loadApi();
  for (const size of sizes) {
    await layout({ background: 'red.png', text: { header: 'Image' } }, size);
    const bytes = await page.screenshot();
    for (const [x,y] of [[2,2], [size.width-3, size.height-3]]) {
      const rgb = await pixel(bytes, x, y);
      [255,0,0].forEach((expected, i) => assert.ok(Math.abs(expected - rgb[i]) <= 8));
    }
  }
});
async function assertBounds(size) {
  const boxes = await page.locator('[data-block]').evaluateAll(nodes => nodes.map(n => {
    const r = n.getBoundingClientRect();
    return { x:r.x, y:r.y, right:r.right, bottom:r.bottom, sw:n.scrollWidth, cw:n.clientWidth, sh:n.scrollHeight, ch:n.clientHeight };
  }));
  for (const box of boxes) {
    assert.ok(box.x >= 0 && box.right <= size.width + .01);
    assert.ok(box.y >= size.height * (size.safeZone?.top ?? 0) - .01);
    assert.ok(box.bottom <= size.height * (1 - (size.safeZone?.bottom ?? 0)) + .01);
    assert.ok(box.sw <= box.cw); assert.ok(box.sh <= box.ch);
  }
  for (let i=0; i<boxes.length; i++) for (const other of boxes.slice(i+1)) {
    const box = boxes[i];
    assert.ok(box.right <= other.x || other.right <= box.x || box.bottom <= other.y || other.bottom <= box.y);
  }
}
test('[AC-10] all blocks remain inside vertical safe zone', async () => {
  await loadApi(); const size = sizes.find(s => s.ratio === '9:16');
  await layout({ background: '#123', text: allText }, size);
  await assertBounds(size);
});
test('[AC-11] long paragraphs and unbroken words fit every format without overlap', async () => {
  await loadApi();
  for (const long of ['Текст '.repeat(100), 'W'.repeat(80)]) for (const size of sizes) {
    await layout({ background: '#123', text: { ...allText, header: long, body: long, disclaimer: long } }, size);
    await assertBounds(size);
    for (const name of ['header','body','disclaimer']) assert.equal(await page.locator(`[data-block="${name}"]`).textContent(), long);
  }
});
test('[AC-12] brand, color and fonts apply, defaults remain usable', async () => {
  await layout({ background:'#fff', brand:'ACME', colors:{ text:'#123456' }, fonts:{ header:'Georgia' }, text:{ header:'Hello' } });
  const style = await page.locator('[data-block="header"]').evaluate(n => ({ color:getComputedStyle(n).color, font:getComputedStyle(n).fontFamily }));
  assert.equal(style.color, 'rgb(18, 52, 86)'); assert.match(style.font, /Georgia/);
  assert.ok((await page.locator('body').textContent()).includes('ACME'));
  await layout({ background:'#fff', text:{ header:'Defaults' } });
  assert.equal(await page.locator('[data-block="header"]').textContent(), 'Defaults');
});
test('[AC-13] creates output directory and replaces only own files', async () => {
  const config = { background:'#eee', text:{ header:'One' } };
  const first = await run(config, 'repeat'); assert.equal(first.status, 0, first.stderr);
  await writeFile(path.join(first.output, 'unrelated.txt'), 'keep');
  const files = (await readdir(first.output)).filter(f => f.endsWith('.png'));
  for (const file of files) await writeFile(path.join(first.output, file), 'replace me');
  const second = await run(config, 'repeat'); assert.equal(second.status, 0, second.stderr);
  assert.equal(await readFile(path.join(first.output, 'unrelated.txt'), 'utf8'), 'keep');
  for (const file of files) assert.ok((await readFile(path.join(first.output, file))).length > 100);
});
test('[AC-15] committed samples have matching config and exact dimensions', async () => {
  await loadApi();
  const config = JSON.parse(await readFile(path.join(root, 'samples/config.json'), 'utf8'));
  for (const size of sizes) assert.deepEqual(dimensions(await readFile(path.join(root, `samples/${config.name}-${size.id}.png`))), [size.width, size.height]);
});
test('[AC-16] only Playwright is a runtime dependency, running on Node 22+', async () => {
  const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  assert.deepEqual(Object.keys(pkg.dependencies), ['playwright']);
  assert.ok(Number(process.versions.node.split('.')[0]) >= 22);
});
