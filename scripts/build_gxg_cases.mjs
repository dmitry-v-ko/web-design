import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const source = '/Users/dk1/go/GxG Content Framework/tenants/gxg-labs/cases/cases_readable.html';
const output = resolve('_output/cases_gxg.html');

const gxgCss = String.raw`
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root { --ink:#030712; --gray:#374151; --muted:#6b7280; --line:#e5e7eb; --surface:#f9fafb; --pink:#ff14b1; --violet:#c04dff; --blue:#0062ff; --aqua:#24e0ff; --yellow:#e2e603; }
    * { box-sizing:border-box; } body { font-family:"Inter Tight",Arial,sans-serif; background:#fff; color:var(--ink); line-height:1.5; }
    header { padding:64px clamp(20px,5vw,72px) 80px; background:#fff; border-bottom:1px solid var(--line); }
    .header-inner { max-width:1440px; margin:0 auto; } h1 { max-width:1100px; margin:0; font-size:clamp(56px,8vw,104px); line-height:1; letter-spacing:-.04em; font-weight:700; text-wrap:balance; }
    .lead { max-width:720px; margin:32px 0 0; color:var(--gray); font-size:22px; line-height:1.3; }
    .stats { display:flex; flex-wrap:wrap; gap:12px; margin-top:48px; } .stat { min-width:146px; padding:16px 20px; border:1px solid var(--line); border-radius:100px; background:#fff; }
    .stat strong { font-size:28px; line-height:1; } .stat span { color:var(--muted); font-size:14px; }
    .layout { max-width:1440px; margin:0 auto; padding:72px clamp(20px,5vw,72px) 80px; display:grid; grid-template-columns:280px minmax(0,1fr); gap:32px; }
    aside { position:sticky; top:24px; align-self:start; padding:24px; border:1px solid var(--line); border-radius:20px; box-shadow:none; background:#fff; }
    .search { padding:16px; border:1px solid #d1d5db; border-radius:8px; font:500 16px/24px inherit; }
    .filter-group { margin-top:24px; } .filter-group h2,h3 { color:var(--muted); font-size:14px; letter-spacing:.04em; text-transform:uppercase; }
    .filter,.reset { border:1px solid var(--ink); border-radius:100px; background:#fff; color:var(--ink); padding:12px 16px; font:600 14px/21px inherit; transition:opacity .2s,background .2s; }
    .filter { margin:8px 0; } .filter.active,.filter:hover { background:var(--surface); } .filter span { color:var(--muted); } .reset { width:100%; margin-top:16px; background:var(--ink); color:#fff; } .filter:hover,.reset:hover,.copy-id:hover { opacity:.65; }
    .quick { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:24px; margin-bottom:32px; } .quick-filter { min-height:112px; padding:24px; border:1px solid var(--line); border-radius:20px; box-shadow:none; background:#fff; transition:transform .2s, border-color .2s; } .quick-filter:hover { transform:translateY(-4px); border-color:var(--ink); } .quick-filter strong { font-size:18px; } .quick-filter span { color:var(--muted); }
    .rules { margin-bottom:56px; padding:32px; border-left:8px solid var(--yellow); background:var(--surface); } .rules h2,.content-head h2 { color:var(--ink); font-size:32px; line-height:1; letter-spacing:-.03em; text-transform:none; } .rules ul { padding-left:24px; color:var(--gray); }
    .content-head { margin:0 0 32px; display:flex; justify-content:space-between; gap:24px; align-items:end; } .content-head h2 { font-size:clamp(40px,5vw,64px); } .muted { color:var(--muted); }
    .case-card { margin-bottom:32px; padding:32px; border:1px solid var(--line); border-radius:20px; box-shadow:none; background:#fff; scroll-margin-top:24px; } .case-card:nth-child(5n+1) { border-top:8px solid var(--pink); } .case-card:nth-child(5n+2) { border-top:8px solid var(--violet); } .case-card:nth-child(5n+3) { border-top:8px solid var(--blue); } .case-card:nth-child(5n+4) { border-top:8px solid var(--aqua); } .case-card:nth-child(5n) { border-top:8px solid var(--yellow); }
    .case-number { font-variant-numeric:tabular-nums; } .copy-id { display:inline-flex; gap:8px; padding:8px 12px; border:1px solid var(--ink); border-radius:100px; color:var(--ink); background:#fff; font-weight:700; cursor:pointer; transition:opacity .2s; } .case-id-label { color:var(--muted); }
    .case-card h2 { margin:16px 0 0; font-size:clamp(32px,4vw,56px); line-height:1; letter-spacing:-.035em; } .context { margin-top:12px; color:var(--muted); font-size:18px; }
    .meta-row,.profile-row,.tags,.chips { gap:8px; } .meta-row { margin-top:24px; } .profile-row { margin-top:12px; } .pill,.profile,.chip,.tag { border:1px solid var(--line); border-radius:100px; padding:6px 12px; font-size:14px; background:#fff; } .type { color:var(--ink); } .profile { color:var(--ink); } .profile-hands_on_ai_integrator { background:var(--aqua); border-color:var(--aqua); } .profile-ai_lead { background:var(--violet); border-color:var(--violet); } .profile-cmo { background:var(--pink); border-color:var(--pink); }
    .summary { max-width:780px; margin:32px 0; font-size:22px; line-height:1.3; } .grid { gap:24px; } .grid section { padding:24px 0 0; border-top:1px solid var(--line); } .grid h3 { margin-bottom:12px; } .grid p,.metrics { color:var(--gray); } .metrics { padding-left:24px; }
    details { margin-top:24px; border:1px solid var(--line); border-radius:8px; padding:16px 20px; } summary { cursor:pointer; font-weight:600; } .details-grid { margin-top:24px; gap:24px; } .details-grid h4 { margin-bottom:12px; }
    .note { margin-top:24px; padding:16px; border-left:4px solid var(--blue); background:var(--surface); color:var(--gray); }
    @media (max-width:991px) { .layout { grid-template-columns:1fr; padding-top:40px; } aside { position:static; } .quick { grid-template-columns:1fr; } }
    @media (max-width:767px) { header { padding-top:48px; } .lead { font-size:18px; } .layout { padding-bottom:56px; } .case-card { padding:24px; } .grid { grid-template-columns:1fr; } .stats { margin-top:32px; } }
  </style>`;

const gxgRefinement = String.raw`
  <style>
    /* Faithful GxG production treatment: colour marks structure, never decorates every card. */
    body { background:#fff; color:#030712; }
    header { padding:0; border:0; background:#fff; color:#030712; }
    .header-inner { max-width:1440px; padding:0 clamp(20px,5vw,72px) 80px; }
    .brandbar { height:80px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid #e5e7eb; margin-bottom:64px; }
    .brandbar img { width:82px; height:auto; } .brandbar span { color:#374151; font-size:16px; font-weight:500; }
    .header-inner h1 { max-width:960px; font-size:clamp(56px,7.2vw,104px); font-weight:700; letter-spacing:-.055em; }
    .header-inner h1 em { font-style:normal; color:#b6bcc6; } .lead { max-width:620px; margin-top:32px; font-size:22px; line-height:1.3; }
    .stats { gap:0; margin-top:56px; border-top:1px solid #e5e7eb; border-bottom:1px solid #e5e7eb; }
    .stat { min-width:0; flex:1 1 160px; padding:20px 24px 24px 0; border:0; border-radius:0; background:transparent; }
    .stat + .stat { padding-left:24px; border-left:1px solid #e5e7eb; } .stat strong { display:block; font-size:32px; letter-spacing:-.04em; }
    .layout { max-width:1440px; grid-template-columns:260px minmax(0,1fr); gap:64px; padding-top:64px; }
    aside { padding:0; border:0; border-radius:0; box-shadow:none; }
    .search { border-color:#d1d5db; } .filter-group { padding-top:24px; border-top:1px solid #e5e7eb; }
    .filter-group h2 { color:#030712; font-size:16px; letter-spacing:0; text-transform:none; }
    .filter,.reset { width:100%; justify-content:space-between; border:0; border-radius:0; border-bottom:1px solid #e5e7eb; padding:12px 0; font-weight:500; }
    .filter.active { background:#f9fafb; color:#030712; padding-left:12px; padding-right:12px; border-radius:8px; border-bottom:0; }
    .reset { display:block; width:auto; margin-top:24px; padding:12px 20px; border:1px solid #030712; border-radius:100px; background:#030712; }
    .quick { grid-template-columns:repeat(3,1fr); gap:0; margin-bottom:64px; border:1px solid #e5e7eb; border-radius:20px; overflow:hidden; }
    .quick-filter { min-height:0; padding:24px; border:0; border-radius:0; background:#fff; } .quick-filter + .quick-filter { border-left:1px solid #e5e7eb; }
    .quick-filter:hover { transform:none; background:#f9fafb; border-color:transparent; }
    .rules { margin-bottom:64px; padding:32px; border:0; border-radius:20px; background:#e2e603; } .rules h2 { margin-bottom:16px; font-size:32px; } .rules ul { color:#030712; }
    .content-head { margin-bottom:24px; padding-bottom:24px; border-bottom:1px solid #e5e7eb; } .content-head h2 { font-size:64px; letter-spacing:-.045em; }
    .case-card { position:relative; margin:0; padding:32px 0 40px; border:0; border-radius:0; border-bottom:1px solid #e5e7eb; box-shadow:none; }
    .case-card:nth-child(n) { border-top:0; } .case-card:first-child { padding-top:0; }
    .case-card::before { content:""; position:absolute; left:-32px; top:32px; width:8px; height:8px; border-radius:50%; background:#0062ff; opacity:0; }
    .case-card:hover::before { opacity:1; } .case-card h2 { max-width:860px; font-size:40px; letter-spacing:-.04em; }
    .summary { max-width:720px; margin:24px 0 32px; font-size:22px; }.meta-row { margin-top:20px; } .profile-row { margin-top:8px; }
    .pill,.profile,.chip,.tag { padding:5px 10px; font-size:12px; } .profile-hands_on_ai_integrator,.profile-ai_lead,.profile-cmo { background:#fff; border-color:#e5e7eb; }
    .grid { grid-template-columns:repeat(4,minmax(0,1fr)); gap:24px; } .grid section { padding-top:16px; } .grid h3 { font-size:12px; } .grid p,.metrics { font-size:16px; }
    details { border:0; border-top:1px solid #e5e7eb; border-radius:0; padding:16px 0 0; } .note { border-left:0; border-top:1px solid #0062ff; padding:16px 0 0; background:transparent; }
    @media (max-width:991px) { .layout { gap:40px; } .grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
    @media (max-width:767px) { .brandbar { height:64px; margin-bottom:48px; } .brandbar span { font-size:14px; } .header-inner { padding-bottom:56px; } .stats { margin-top:40px; } .stat { flex-basis:50%; } .stat + .stat { border-left:0; } .stat:nth-child(even) { padding-left:24px; border-left:1px solid #e5e7eb; } .layout { gap:32px; } .quick { grid-template-columns:1fr; } .quick-filter + .quick-filter { border-top:1px solid #e5e7eb; border-left:0; } .rules { margin-bottom:48px; } .content-head h2 { font-size:48px; } .case-card h2 { font-size:32px; } .grid { grid-template-columns:1fr; } }
  </style>`;

const headerMarkup = String.raw`<header><div class="header-inner"><div class="brandbar"><img src="../GxG_style/gxg-logo-dark.svg" alt="GxG"><span>Архив кейсов</span></div><h1>Кейсы <em>Дмитрия Козлова</em></h1><p class="lead">Единый источник фактов для CV, сопроводительных писем, интервью и автоматизации откликов.</p><div class="stats"><div class="stat"><strong>58</strong><span>кейсов</span></div><div class="stat"><strong>3</strong><span>профиля</span></div><div class="stat"><strong>4</strong><span>типа работ</span></div><div class="stat"><strong>10.08.26</strong><span>обновлено</span></div></div></div></header>`;

let html = await readFile(source, 'utf8');
html = html.replace('</head>', `${gxgCss}${gxgRefinement}\n</head>`);
html = html.replace(/<header>[\s\S]*?<\/header>/, headerMarkup);
html = html.replace(/\s*<span class="pill evidence[^"]*">Доказательство:[^<]*<\/span>/g, '');
html = html.replace(/const cards = Array\.from\(document\.querySelectorAll\('\.case-card'\)\);/, `const casesSection = document.getElementById('cases');\n    const cards = Array.from(document.querySelectorAll('.case-card')).reverse();\n    cards.forEach(card => casesSection.appendChild(card));`);
await mkdir(dirname(output), { recursive: true });
await writeFile(output, html);
console.log(output);
