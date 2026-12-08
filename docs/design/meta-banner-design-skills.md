# Meta banner design skills: inventory and 5 method picks

Purpose: choose 5 different design-thinking **methods** (not visual styles) to
drive 5 versions of the Meta banner generator (`tools/meta-banners/`). Owner bar:
premium, minimalist, excellent typography, few elements, generous whitespace.
The block template is only a catalogue of optional elements, never a layout.

## 1. Inventory

Paths: `WD` = this repo, `MA` = `GxG Agents Mastra v2/ai/skills`, `SR` = `GxG Skills Repo/skills`.

| Skill | Where | Kind | One line |
|---|---|---|---|
| design-taste-frontend (v2) | WD `.agents/skills/` | method + style | §0 "Design Read" brief inference and three dials (variance, motion, density) before any visual choice |
| design-taste-frontend-v1 | WD `.agents/skills/` | style | Older taste rules, kept for compatibility |
| gpt-taste | WD `.agents/skills/` | method + style | AIDA page sequence plus GSAP motion and bento rules |
| high-end-visual-design | WD `.agents/skills/` | visual style | Agency-grade fonts, shadows, "double bezel" cards, motion |
| minimalist-ui | WD `.agents/skills/` | visual style | Warm monochrome editorial minimalism, typographic contrast |
| industrial-brutalist-ui | WD `.agents/skills/` | visual style | Swiss print plus terminal aesthetics, extreme type contrast |
| stitch-design-taste | WD `.agents/skills/` | visual style | Premium DESIGN.md generator for Google Stitch |
| redesign-existing-projects | WD `.agents/skills/` | method | Audit-first upgrade: audit list, then fix priority |
| brandkit | WD `.agents/skills/` | visual style | Image-generated brand boards and identity decks |
| imagegen-frontend-web / -mobile | WD `.agents/skills/` | tooling | Generate design reference images per section or screen |
| image-to-code | WD `.agents/skills/` | tooling | Generate a design image, then code to match it |
| design-distiller | WD `.agents/skills/` | tooling | Scrape a site into Design MD and tokens |
| design-system (jezweb) | WD `.agents/skills/` | tooling | Extract a DESIGN.md from a site or screenshot |
| design-md (stitch) | WD `skills-lock.json` only | tooling | Listed in the lock file, folder not installed |
| full-output-enforcement | WD `.agents/skills/` | tooling | Forbids truncated output |
| playbook_ui_kit.md | WD root | method (spec) | 7 layers of a text UI kit an agent can follow |
| GxG_style, AI black DESIGN.md | WD folders | visual style | Two existing design systems |
| extracting-design-context | SR `design/`, MA | tooling | Design DNA from screenshots into JSON |
| operator-ui-redesign | MA | method | Jobs and action priority; every block keep, remove, merge or disclose |
| paper-create-design, paper-edit-design, paper-create-design-system, paper-design-to-code, paper-carousel | MA | tooling | Design inside the Paper app via MCP |
| visual-generation | MA | tooling | Pick a visual type and provider, write the prompt |
| ideation, belief-shift, angle-sharpening, narrative, restyle | MA | method (message) | Content pipeline: idea, belief before and after, angle, story, style |
| quality-scoring | MA | method (evaluation) | Score an artifact by dimensions, no rewrite |
| web-design-guidelines | `~/.claude/skills`, `~/.agents/skills` | method (review) | Web interface guidelines compliance audit |
| frontend-slides | `~/.claude/skills` | style + tooling | Animated HTML slide decks |

Not found: no design skills in `GxG-landings-engine` (no `.agents/skills`; it uses
templates only), `libraries/awesome-design-md` is an empty folder, `home-coding/ai`,
`home-base/ai`, `~/.codex/skills` and the `.pi/prompts` and `reports/prompts`
folders hold process and dev skills only, no design ones. `SR/playbooks` has no
design playbook.

Finding: most installed "design skills" are visual styles. True methods exist,
but no skill covers typographic structure (grid and type scale). Pick 5 fills
that gap with an established method.

## 2. The 5 picks

Shared rules for every version: one main message, one secondary, the rest
dropped; at most 3-4 elements including brand; stories inside safe zones (14%
top, 35% bottom, 6% sides).

### M1. Belief shift (message first)
- Source: `MA/belief-shift/SKILL.md`.
- Method, not style: it decides what to say (belief before, belief after, the
  shift device), with no visual rule at all.
- Fit: the owner's first complaint is "no understanding of what to say"; a
  premium ad says one idea.
- Brief: write before and after beliefs; the **headline is the after-belief** in
  at most 6 words. Keep one proof line (highlight or body: a number or
  counterexample) and the CTA. Drop subheader, badge, caption, disclaimer unless
  legally required. Type: headline at least 4x the proof line; whitespace
  isolates the headline as the only thing seen at a glance.

### M2. Subtraction: keep, remove, merge, disclose
- Source: `MA/operator-ui-redesign/SKILL.md` steps 2-3 (information-density
  critique).
- Method: a per-element decision procedure over the catalogue, style-neutral.
- Fit: directly cures "too many elements"; minimalism is the result of
  subtraction, not a look applied on top.
- Brief: list all 9 catalogue blocks with the ad text, mark each keep, remove,
  merge (for example badge into headline, cta-text into caption) or disclose
  (moved to the landing page). Ship only the keep set, maximum 3. Type: two
  sizes only, ratio at least 3:1; empty space is at least half the canvas.

### M3. Design Read and dials (register calibration)
- Source: `WD/.agents/skills/design-taste-frontend/SKILL.md` §0-§1.
- Method: infers audience and register first, then sets numeric dials that
  gate every later choice; the style is an output, not an input.
- Fit: the dial table maps "minimalist, premium, editorial" to low density
  (2-3) and medium variance (5-6), which is the owner's bar made measurable.
- Brief: write the one-line Design Read ("Reading this as: Meta ad for ...").
  Set DENSITY 2 (at most 3 elements), VARIANCE 6 (asymmetric, headline anchored
  to one edge, not centered), MOTION 1. Keep headline, one support line, brand;
  CTA only if the read is conversion. Type: one display serif or grotesk for the
  headline paired with one quiet text face; large off-center negative space.

### M4. AIDA reading path
- Source: `WD/.agents/skills/gpt-taste/SKILL.md` §2 (method part only; ignore
  GSAP, bento and navigation rules).
- Method: fixes the order in which the eye moves, not how things look.
- Fit: the owner says primary and secondary are unclear; AIDA assigns each kept
  element one job in one order.
- Brief: Attention = headline, Interest+Desire = one line (highlight or
  subheader, never both), Action = CTA. Brand sits outside the path, small.
  Layout follows reading order top-to-bottom (portrait, stories) or
  left-to-right (landscape). Type: three clear steps, roughly 1 : 0.35 : 0.25;
  the CTA is the only accent colour; whitespace between steps, not inside them.

### M5. Swiss typographic grid and modular scale (not yet a skill in our repos)
- Source: established method of the International Typographic Style (Müller-
  Brockmann, *Grid Systems*); `industrial-brutalist-ui` only borrows its look.
- Method: structure from a column and baseline grid plus a ratio-based type
  scale; any typeface or colour can sit on it.
- Fit: the owner's third complaint is "font sizes too close"; a modular scale
  makes contrast a rule, and Swiss flush-left setting is the core of premium
  typographic minimalism.
- Brief: 6-column grid, margins = 1 module, sizes from a perfect-fifth or larger
  scale (for example 24, 36, 54, 81, 121 px; use the two ends and skip the
  middle). Keep headline, one line of body, brand; all flush-left on one axis.
  Type: one family, weight contrast instead of extra elements; headline in the
  top or bottom two thirds, the rest of the grid deliberately empty.

## 3. Why the 5 are mutually different

| Pick | Question it answers | Primary lever |
|---|---|---|
| M1 Belief shift | What single idea do we say? | Copy and message |
| M2 Subtraction | Which catalogue blocks survive? | Element count |
| M3 Design Read and dials | What register fits this audience? | Calibrated parameters |
| M4 AIDA | In what order is it read? | Eye path and sequence |
| M5 Swiss grid and scale | How is it structured and sized? | Grid and type ratios |

Each starts from a different question, so the 5 versions should differ in
message, element set, composition and scale, not just in colour or font.
Expected overlap: all five end with few elements because of the shared rules;
judge them on hierarchy and typography, as the owner asked.

## 4. Renders

The exploration is in [`tools/meta-banners/explore/`](../../tools/meta-banners/explore/README.md).
[`versions.json`](../../tools/meta-banners/explore/versions.json) maps M1–M5 one
to one to the picks above, with source locations and layout module paths.
[`decisions.md`](../../tools/meta-banners/explore/decisions.md) records the
before/after beliefs, all nine subtraction decisions per ad, Design Reads,
AIDA roles, and the grid/type-scale choices.

Three full-catalogue inputs live in `tools/meta-banners/explore/samples/`:
`ceramics.json`, `lighting.json`, `retreat.json`. Each has brand plus all eight
blocks. The modules choose three elements (M1/M2/M3/M5) or four (M4).

All 60 full-size PNGs are committed under `tools/meta-banners/explore/out/`,
named `<M1–M5>-<ceramics|lighting|retreat>-<format>.png`. Formats are
`feed-square`, `feed-portrait`, `stories-reels`, `landscape-wide`.

Comparison sheets (rows = products; columns = methods):

- [Square](../../tools/meta-banners/explore/out/compare-feed-square.png)
- [Portrait](../../tools/meta-banners/explore/out/compare-feed-portrait.png)
- [Stories / Reels](../../tools/meta-banners/explore/out/compare-stories-reels.png)
- [Landscape](../../tools/meta-banners/explore/out/compare-landscape-wide.png)

Rebuild with `node explore/render.js` then `node explore/sheets.js` from
`tools/meta-banners`. `npm test` checks all sixty layouts and the artifact
inventory. The main generator and its input format are unchanged; the owner
still selects the final layout before any production integration.
