import { readFile, mkdir, writeFile, lstat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const blocks = ['header', 'subheader', 'body', 'highlight', 'badge', 'cta-text', 'caption', 'disclaimer'];
const adFields = ['Primary Text', 'Headline', 'Description', 'CTA Button'];
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const error = (field, message) => { throw new Error(`${field}: ${message}`); };

export const tokens = {
  unit: 1 / 80,
  spacing: [1, 2, 4, 8],
  type: [1.5, 2, 3, 8, 12],
  grid: { columns: 6, gutter: 2 }
};

async function cssValue(page, property, value) {
  if (typeof value !== 'string' || /[;{}<>]|\b(?:var|env|url)\s*\(|^(?:inherit|initial|unset|revert|currentcolor)$/i.test(value.trim())) return false;
  return page.evaluate(({ property, value }) => CSS.supports(property, value), { property, value });
}

export async function prepareConfig(raw, baseDir, page) {
  if (!object(raw)) error('config', 'ожидается JSON-объект');
  for (const field of adFields) if (Object.hasOwn(raw, field) || (object(raw.text) && Object.hasOwn(raw.text, field))) {
    error(field, 'это поле рекламного кабинета Meta, оно не рисуется в креативе; используйте header для заголовка в изображении');
  }
  if (!object(raw.text)) error('text', 'ожидается объект текстовых блоков');
  for (const [name, value] of Object.entries(raw.text)) {
    if (!blocks.includes(name)) error(`text.${name}`, `допустимые имена: ${blocks.join(', ')}`);
    if (typeof value !== 'string') error(`text.${name}`, 'ожидается строка');
  }
  if (raw.brand !== undefined && typeof raw.brand !== 'string') error('brand', 'ожидается строка');
  if (raw.name !== undefined && (typeof raw.name !== 'string' || !/^[\p{L}\p{N}_-]+$/u.test(raw.name))) {
    error('name', 'используйте только буквы, цифры, дефис и подчёркивание');
  }
  for (const [field, property, extra] of [['colors', 'color', ['text', 'accent']], ['fonts', 'font-family', ['text']]]) {
    if (raw[field] === undefined) continue;
    if (!object(raw[field])) error(field, 'ожидается объект');
    for (const [name, value] of Object.entries(raw[field])) {
      if (![...blocks, ...extra].includes(name)) error(`${field}.${name}`, `допустимые имена: ${[...extra, ...blocks].join(', ')}`);
      if (!await cssValue(page, property, value)) error(`${field}.${name}`, `недопустимое CSS-значение ${property}`);
    }
  }
  if (typeof raw.background !== 'string' || !raw.background.trim()) error('background', 'укажите CSS-цвет или путь к файлу изображения');
  let background;
  if (await cssValue(page, 'color', raw.background)) {
    background = { color: raw.background };
  } else {
    const filename = path.resolve(baseDir, raw.background);
    const mime = { '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.webp':'image/webp', '.gif':'image/gif', '.avif':'image/avif' }[path.extname(filename).toLowerCase()];
    try {
      if (!mime) throw new Error('поддерживаются PNG, JPEG, WebP, GIF, AVIF');
      const bytes = await readFile(filename);
      const src = `data:${mime};base64,${bytes.toString('base64')}`;
      const valid = await page.evaluate(async src => {
        const img = new Image(); img.src = src;
        try { await img.decode(); return img.naturalWidth > 0 && img.naturalHeight > 0; } catch { return false; }
      }, src);
      if (!valid) throw new Error('файл повреждён или не является изображением');
      background = { src };
    } catch (cause) { error('background', `${filename}: ${cause.message}`); }
  }
  return { ...raw, background };
}

export function buildHtml(config, size) {
  const edge = Math.min(size.width, size.height) * .055;
  const zone = size.safeZone ?? {};
  const inset = side => Math.max(edge, (zone[side] ?? 0) * (['top', 'bottom'].includes(side) ? size.height : size.width));
  const color = config.colors?.text ?? '#ffffff';
  const font = config.fonts?.text ?? 'Arial, sans-serif';
  const composition = size.width > size.height ? 'landscape' : size.id === 'feed-portrait' ? 'portrait' : 'square';
  const u = Math.max(12, Math.min(size.width, size.height) * tokens.unit);
  const step = n => `calc(var(--u) * ${n})`;
  const [micro, body, support, display, impact] = tokens.type.map(step);
  const [small, gap] = tokens.spacing.map(step);
  const text = blocks.filter(name => Object.hasOwn(config.text, name)).map(name => {
    const styles = `color:${config.colors?.[name] ?? (name === 'highlight' ? config.colors?.accent ?? color : color)};font-family:${config.fonts?.[name] ?? font}`;
    return `<div data-block="${name}" style="${escape(styles)}">${escape(config.text[name])}</div>`;
  }).join('');
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>${escape(config.name ?? 'Meta banner')}</title><style>
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%}
body{background:#fff}#background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
main{position:absolute}
#content{width:100%;height:100%;display:grid;grid-template-columns:repeat(${tokens.grid.columns},minmax(0,1fr));grid-template-rows:auto minmax(min-content,1fr) auto auto auto auto;gap:${gap} ${step(tokens.grid.gutter)};line-height:1.25}
[data-block],.brand{white-space:pre-wrap;overflow-wrap:anywhere;min-width:0;margin:0;font-size:${body}}
.brand{grid-area:1 / 1 / 2 / 4;font-size:${micro};font-weight:700;letter-spacing:.08em}
[data-block="badge"]{grid-area:1 / 4 / 2 / 7;font-size:${micro};font-weight:700;letter-spacing:.08em;text-align:right}
[data-block="header"]{grid-area:2 / 1 / 3 / 7;display:flex;align-items:center;font-size:${impact};font-weight:800;line-height:1.02;letter-spacing:-.045em}
[data-block="subheader"]{grid-area:3 / 1 / 4 / 4;font-size:${support};font-weight:600;line-height:1.15}
[data-block="body"]{grid-area:3 / 4 / 4 / 7}
[data-block="highlight"]{grid-area:4 / 1 / 5 / 7;font-size:${support};font-weight:700}
[data-block="cta-text"]{grid-area:5 / 1 / 6 / 4;font-size:${body};font-weight:700;border:1px solid currentColor;border-radius:999px;padding:${small};display:flex;align-items:center;justify-content:center;text-align:center}
[data-block="caption"]{grid-area:5 / 4 / 6 / 7;display:flex;align-items:center;font-size:${micro}}
[data-block="disclaimer"]{grid-area:6 / 1 / 7 / 7;font-size:${micro}}
.portrait#content{grid-template-rows:auto minmax(min-content,1fr) auto auto auto auto auto}
.portrait [data-block="subheader"]{grid-area:3 / 1 / 4 / 7}
.portrait [data-block="body"]{grid-area:4 / 1 / 5 / 7}
.portrait [data-block="highlight"]{grid-area:5 / 1 / 6 / 7}
.portrait [data-block="cta-text"]{grid-area:6 / 1 / 7 / 4}
.portrait [data-block="caption"]{grid-area:6 / 4 / 7 / 7}
.portrait [data-block="disclaimer"]{grid-area:7 / 1 / 8 / 7}
.landscape [data-block="header"]{grid-area:2 / 1 / 5 / 4;font-size:${display}}
.landscape [data-block="subheader"]{grid-area:2 / 4 / 3 / 7;display:flex;align-items:end}
.landscape [data-block="body"]{grid-area:3 / 4 / 4 / 7}
.landscape [data-block="cta-text"]{grid-area:4 / 4 / 5 / 7}
.landscape [data-block="highlight"]{grid-area:5 / 1 / 6 / 4}
</style></head><body style="background-color:${escape(config.background.color ?? '#fff')}">
${config.background.src ? `<img id="background" alt="" src="${config.background.src}">` : ''}
<main style="top:${inset('top')}px;bottom:${inset('bottom')}px;left:${inset('left')}px;right:${inset('right')}px;color:${escape(color)};font-family:${escape(font)}">
<div id="content" class="${composition}" style="--u:${u}px">${config.brand ? `<div class="brand">${escape(config.brand)}</div>` : ''}${text}</div>
</main></body></html>`;
}

export async function renderPage(page, config, size) {
  await page.setViewportSize({ width: size.width, height: size.height });
  await page.setContent(buildHtml(config, size));
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
    const area = document.querySelector('main'), content = document.querySelector('#content');
    const initial = parseFloat(content.style.getPropertyValue('--u'));
    const fits = () => {
      const bounds = area.getBoundingClientRect();
      return [...content.children].every(n => {
        const r = n.getBoundingClientRect();
        return r.left >= bounds.left - .05 && r.right <= bounds.right + .05 &&
          r.top >= bounds.top - .05 && r.bottom <= bounds.bottom + .05 &&
          n.scrollWidth <= n.clientWidth && n.scrollHeight <= n.clientHeight;
      });
    };
    let current = initial;
    while (!fits() && current > 3) { current = Math.max(3, current * .95); content.style.setProperty('--u', `${current}px`); }
    if (!fits()) throw new Error('text: слишком много текста для этого формата; сократите текст');
  });
}

export async function generate(configPath, outputDir = path.resolve('_output/meta-banners')) {
  let raw;
  try { raw = JSON.parse(await readFile(configPath, 'utf8')); }
  catch (cause) { error(`config ${configPath}`, `не удалось прочитать JSON: ${cause.message}`); }
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    const config = await prepareConfig(raw, path.dirname(path.resolve(configPath)), page);
    const name = config.name ?? path.parse(configPath).name;
    if (!/^[\p{L}\p{N}_-]+$/u.test(name)) error('name', 'задайте безопасное имя: буквы, цифры, дефис, подчёркивание');
    const sizes = JSON.parse(await readFile(new URL('./sizes.json', import.meta.url), 'utf8'));
    const files = [];
    for (const size of sizes) {
      await renderPage(page, config, size);
      for (const [ext, type] of [['png', 'png'], ['jpg', 'jpeg']]) {
        files.push({ filename: path.join(outputDir, `${name}-${size.id}.${ext}`), bytes: await page.screenshot({ type, ...(type === 'jpeg' ? { quality: 95 } : {}) }) });
      }
    }
    // Validate and render everything before touching any output files.
    for (const { filename } of files) {
      const existing = await lstat(filename).catch(cause => { if (cause.code !== 'ENOENT') throw cause; });
      if (existing && !existing.isFile()) error('output', `отказ перезаписать не обычный файл: ${filename}`);
    }
    await mkdir(outputDir, { recursive: true });
    for (const { filename, bytes } of files) await writeFile(filename, bytes);
    return files.map(file => file.filename);
  } finally { await browser.close(); }
}
