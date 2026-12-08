# Brief: Meta banner generator visual redesign

Repository: `/Users/dk1/go/web-design`, base `main` (PR #1 merged at `ab71182`). Area: `tools/meta-banners/`.

## Goal

`node tools/meta-banners/generate.js tools/meta-banners/samples/config.json` produces the same 10 files as today, but every format is laid out on one shared grid, spacing scale and type scale with a deliberate per-format composition (clear headline → text → CTA → brand hierarchy, stories/reels safe zone respected), and the PR shows the five new sample PNGs next to the five old ones.

## Current state (why it is weak)

`buildHtml` renders every format as the same single left-aligned column, vertically centred, with one `gap: .42em` for every pair of blocks and font sizes as ad-hoc em multipliers of `min(w,h) × .034`. Result: a centred text slab with large empty bands (landscape uses under half the width), no anchored top/bottom zones, `cta-text` looks like body text, badge sits mid-stack, and no gap or size comes from a scale.

## Out of scope

- Config input format: top-level keys, the eight block names, `colors`/`fonts` keys, `sizes.json` ids, sizes and safe zones.
- New formats, image backgrounds generation, network fonts, AI, upload to Meta.
- New runtime dependencies (only `playwright`).
- GxG brand colours/logo inside the generated banners (the banners carry the user's brand from the config).

## Critical parts

None (no auth, money, personal data, deletion or exposure). No secrets in the diff.

## Brand / design material that applies

- `design/systems/GxG_style/GxG_SMM_Design/DESIGN.md` (social still/video system): use its structure rules — signal vs texture (avoid many equally readable blocks), left-aligned signal block, tight header tracking, one CTA as a pill separate from the signal, at most two display sizes, re-compose per ratio instead of scaling, verify at 25% size.
- `design/systems/GxG_style/DESIGN.md`: spacious, high-contrast, large compressed type as the main driver.
- Colours and fonts are NOT taken from GxG: they stay config-driven (`colors.*`, `fonts.*`), because the tool makes banners for any brand.
- `playbook_ui_kit.md` and `.design/systems/` (empty) add nothing concrete.

## Defaults chosen (and why)

1. **Tokens are exported from `generator.js`** as `export const tokens = { unit, spacing, type, grid }` where `spacing` and `type` are arrays of multipliers of a per-render base unit `u` (px), and `u` is exposed on the page as the CSS custom property `--u` on `#content` (px value). Why: the "one scale for all formats" criterion must be machine-checkable; names are fixed so a stranger can test them. Auto-shrink may lower `u` but must keep the ratios.
2. **Grid**: `tokens.grid` gives a column count and gutter (in spacing steps); each format's content area is split into those columns; every text box starts and ends on a column edge. Why: makes "one layout grid" testable.
3. **Stories/reels safe zone** stays the `sizes.json` value (14% top, 35% bottom, 6% sides = x 64.8–1015.2, y 268.8–1248 on 1080×1920), stricter than GxG SMM's 250/340 px. Other formats keep the ≥ 5.5%-of-short-side edge.
4. **Test file**: existing assertions stay; the only one that may change is the AC-11 helper line `boxes[i].y >= boxes[i-1].bottom` (DOM-order vertical stacking), which may be replaced by "no two text boxes intersect", so that landscape can use two columns and badge/brand can sit in a top rail. Why: the old rule forbids any non-stacked composition; non-intersection keeps the overlap guarantee.
5. **`samples/config.json` and `sizes.json` unchanged** so old vs new samples compare the same input.
6. **Side-by-side image**: one PNG committed at `tools/meta-banners/samples/compare.png` (old left, new right, all 5 formats, labelled by size id) and embedded in the PR body; old images taken from `ab71182`.
7. Fonts: only locally installed families via the config (no `@font-face` from network; CSP stays `default-src 'none'`).

## Check command

`cd tools/meta-banners && npm test`
