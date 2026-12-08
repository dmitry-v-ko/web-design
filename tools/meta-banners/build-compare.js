#!/usr/bin/env node
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../../', import.meta.url));
const sizes = JSON.parse(await readFile(new URL('./sizes.json', import.meta.url), 'utf8'));
const { name } = JSON.parse(await readFile(new URL('./samples/config.json', import.meta.url), 'utf8'));
const rows = [];
for (const size of sizes) {
  const file = `tools/meta-banners/samples/${name}-${size.id}.png`;
  const old = execFileSync('git', ['show', `ab71182:${file}`], { cwd:root });
  const current = await readFile(new URL(`./samples/${name}-${size.id}.png`, import.meta.url));
  for (const bytes of [old,current]) assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[size.width,size.height]);
  rows.push(`<section><h2>${size.id} · ${size.width} × ${size.height}</h2><div class="pair">${[old,current].map((bytes,i)=>`<figure><figcaption>${i ? 'NEW / Shared grid' : 'OLD / ab71182'}</figcaption><img width="${size.width}" height="${size.height}" src="data:image/png;base64,${bytes.toString('base64')}"></figure>`).join('')}</div></section>`);
}
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport:{width:2544,height:1000}, deviceScaleFactor:1 });
  await page.setContent(`<!doctype html><meta charset="utf-8"><title>Meta banners — old vs new</title>
    <style>*{box-sizing:border-box}body{margin:0;padding:48px;width:2544px;background:#e9e6de;color:#192b28;font-family:Arial,sans-serif}h1{font-size:56px;margin:0}p{font-size:28px;margin:16px 0 0}section{margin-top:48px}h2{font-size:36px;margin:0 0 24px}.pair{display:grid;grid-template-columns:repeat(2,1200px);gap:48px}figure{margin:0}figcaption{font-size:28px;font-weight:700;margin-bottom:16px}img{display:block}</style>
    <h1>Meta banners / A composition for each ratio</h1><p>Same config, colours and fonts · Old on the left, new on the right · Inspect at 25% zoom</p>${rows.join('')}`);
  await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(img=>img.decode())); });
  assert.equal(await page.locator('img').count(), sizes.length*2);
  assert.equal(await page.locator('section').count(), sizes.length);
  const bytes = await page.screenshot({ path:fileURLToPath(new URL('./samples/compare.png', import.meta.url)), fullPage:true });
  assert.equal(bytes.readUInt32BE(16),2544);
  console.log('Created samples/compare.png: five labelled old/new pairs, native dimensions.');
} finally { await browser.close(); }
