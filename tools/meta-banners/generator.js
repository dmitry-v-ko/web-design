import { readFile, mkdir, writeFile, lstat } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const blocks = ['header', 'subheader', 'body', 'highlight', 'badge', 'cta-text', 'caption', 'disclaimer'];
const adFields = ['Primary Text', 'Headline', 'Description', 'CTA Button'];
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);
const error = (field, message) => { throw new Error(`${field}: ${message}`); };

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
  const text = blocks.filter(name => Object.hasOwn(config.text, name)).map(name => {
    const styles = `color:${config.colors?.[name] ?? (name === 'highlight' ? config.colors?.accent ?? color : color)};font-family:${config.fonts?.[name] ?? font}`;
    return `<div data-block="${name}" style="${escape(styles)}">${escape(config.text[name])}</div>`;
  }).join('');
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>${escape(config.name ?? 'Meta banner')}</title><style>
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%}
body{background:#fff}#background{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
main{position:absolute;display:flex;align-items:center}
#content{width:100%;display:flex;flex-direction:column;gap:.42em;line-height:1.25}
[data-block],.brand{white-space:pre-wrap;overflow-wrap:anywhere;flex:none;max-width:100%;margin:0}
.brand{font-size:.7em;font-weight:bold;letter-spacing:.08em;margin-bottom:.6em}
[data-block="header"]{font-size:2.8em;font-weight:800;line-height:1.2;letter-spacing:-.035em}
[data-block="subheader"]{font-size:1.35em;font-weight:600}
[data-block="highlight"]{font-size:1.8em;font-weight:800}
[data-block="badge"]{font-size:.72em;font-weight:700;letter-spacing:.08em}
[data-block="cta-text"]{font-size:1.05em;font-weight:700}
[data-block="caption"]{font-size:.85em}
[data-block="disclaimer"]{font-size:.7em;line-height:1.25}
</style></head><body style="background-color:${escape(config.background.color ?? '#fff')}">
${config.background.src ? `<img id="background" alt="" src="${config.background.src}">` : ''}
<main style="top:${inset('top')}px;bottom:${inset('bottom')}px;left:${inset('left')}px;right:${inset('right')}px;color:${escape(color)};font-family:${escape(font)}">
<div id="content" style="font-size:${Math.min(size.width, size.height) * .034}px">${config.brand ? `<div class="brand">${escape(config.brand)}</div>` : ''}${text}</div>
</main></body></html>`;
}

export async function renderPage(page, config, size) {
  await page.setViewportSize({ width: size.width, height: size.height });
  await page.setContent(buildHtml(config, size));
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(img => img.decode()));
    const area = document.querySelector('main'), content = document.querySelector('#content');
    const initial = parseFloat(content.style.fontSize);
    const fits = () => content.getBoundingClientRect().height <= area.getBoundingClientRect().height &&
      [...content.children].every(n => n.scrollWidth <= n.clientWidth && n.scrollHeight <= n.clientHeight);
    let current = initial;
    while (!fits() && current > 10) { current = Math.max(10, current * .95); content.style.fontSize = `${current}px`; }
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
