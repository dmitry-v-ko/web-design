# Basedash-Inspired Dark BI Landing Page Design System

## Source And Confidence

This design system is derived from a single supplied desktop screenshot of a
Basedash marketing page for an AI-native business intelligence platform. It is
intended to reproduce the page's visual language, not to claim official
Basedash brand tokens.

| Area | Confidence | Basis |
| --- | --- | --- |
| Theme and composition | High | Clearly visible in the supplied screenshot |
| Surface hierarchy and component patterns | Medium-high | Repeated dashboard and landing-page structures are visible |
| Color values | Medium | Estimated visually from a compressed screenshot; confirm against source assets before production |
| Typography family | Low-medium | Character and proportions are visible, but no CSS/font metadata was supplied |
| Exact spacing and breakpoints | Medium | Inferred from the approximately 768px-wide capture |
| Interaction and motion | Low | A static screenshot cannot reveal states or animation behavior |

## 1. Visual Theme And Atmosphere

The page is a nearly monochrome, midnight-black marketing experience built
around the product UI itself. Instead of colorful illustrations, it uses
dimensional analytics panels, hairline grids, tiny labels, and subtle gray
chart marks to establish credibility. White headline text appears luminous
against an almost black canvas, while nearly every secondary detail recedes
into charcoal.

The atmosphere is quiet, technical, and cinematic: an enterprise dashboard
seen in a dark room. Contrast is deliberately concentrated in only three
places: large marketing headings, key metric values, and small white call-to-
action buttons. Most dashboard data is kept low contrast so the page never
looks busy despite its dense information.

### Core Principles

1. Keep the canvas nearly black and let fine tonal changes define surfaces.
2. Treat product dashboards as the primary visual asset, framed like precision instrumentation.
3. Center marketing messages in compact blocks with generous darkness around them.
4. Use borders and grid lines at very low contrast; avoid visible shadows and bright gradients.
5. Reserve bright white for headings, selected metrics, and conversion actions.
6. Allow partner logo colors only in the narrow integration row; the rest remains monochrome.

## 2. Colour Palette And Roles

All color values below are **estimated from the screenshot**. Sample or
extract production values from original files when exact reproduction is
required.

### Foundation Neutrals

| Token | Approx. value | Role | Usage |
| --- | --- | --- | --- |
| `canvas` | `#020303` | Deep page background | Full viewport background and section gaps |
| `canvas-raised` | `#050606` | Subtle band background | Content rails and dashboard surround |
| `surface-1` | `#080909` | Primary dark panel | Dashboard cards and header data panels |
| `surface-2` | `#0C0D0D` | Raised module | Inner KPI tiles and active tab backgrounds |
| `surface-3` | `#111313` | Hover/selected surface | Interactive UI only |
| `border-soft` | `#111313` | Nearly invisible structure | Section divisions and large panel edges |
| `border` | `#191B1B` | Card outline | Dashboard/module frames |
| `border-strong` | `#262929` | Focused structure | Active tabs, selected cards, accessible focus base |

### Ink And Data Marks

| Token | Approx. value | Role | Usage |
| --- | --- | --- | --- |
| `ink-primary` | `#E7E8E6` | Main light ink | Hero headings and important values |
| `ink-secondary` | `#A2A5A2` | Supporting ink | Section headings and readable labels |
| `ink-muted` | `#656967` | Low-emphasis ink | Paragraphs, captions, chart axes |
| `ink-faint` | `#3A3D3C` | Ambient detail | Inactive ticks and background metrics |
| `chart-line` | `#454846` | Default data line | Trend lines and radial chart track |
| `chart-highlight` | `#767A77` | Highlight data line | Primary series and filled bars |
| `grid-line` | `rgba(231,232,230,0.045)` | Technical grid | Dividers and chart grid |

### Controlled Accents

The screenshot is intentionally neutral. Do not invent a product accent color
for primary UI. Limited color is acceptable only where the supplied product
content calls for it.

| Token | Approx. value | Role | Usage |
| --- | --- | --- | --- |
| `action-light` | `#E9E9E6` | High-contrast CTA fill | Primary button |
| `action-on-light` | `#101111` | Text on CTA | Primary button label |
| `data-negative` | `#644B47` | Quiet comparison series | Secondary/revenue comparison chart, used sparingly |
| `logo-snowflake` | `#29A7DC` | Third-party brand | Partner logo only |
| `logo-stripe` | `#F4F4F4` | Third-party brand | Partner logo only |

### Color Usage Rules

| Context | Background | Text | Border / data |
| --- | --- | --- | --- |
| Marketing canvas | `canvas` | `ink-primary` | Optional `border-soft` |
| Supporting copy | Transparent | `ink-muted` | None |
| Product screenshot frame | `surface-1` | `ink-secondary` | `border` |
| Nested metric cell | `surface-1` | `ink-primary` | `grid-line` |
| Inactive navigation tab | Transparent | `ink-muted` | None |
| Active navigation tab | `surface-2` | `ink-secondary` | Top/bottom `border` |
| Primary CTA | `action-light` | `action-on-light` | None |
| Secondary CTA | Transparent | `ink-secondary` | `border-strong` |

## 3. Typography

The screenshot suggests a modern neutral grotesk for marketing copy, paired
with compact monospaced or tabular numerals within the product UI. Because no
font metadata is available, use the following as a practical implementation
choice:

- Marketing family: `"Inter", "Geist", Arial, sans-serif`.
- Dashboard/UI family: `"Inter", "Geist", Arial, sans-serif`.
- Metrics and table numerals: `"Geist Mono", "IBM Plex Mono", monospace`,
  with `font-variant-numeric: tabular-nums`.

### Marketing Scale

| Token | Family | Desktop style | Purpose |
| --- | --- | --- | --- |
| `display-hero` | Sans | `44px / 1.06`, weight `400`, tracking `-0.045em` | Main two/three-line hero statement |
| `display-section` | Sans | `31px / 1.12`, weight `400`, tracking `-0.035em` | Section titles such as "Generate Beautiful Dashboards" |
| `body-lead` | Sans | `12px / 1.55`, weight `400`, tracking `-0.01em` | Centered supporting paragraph |
| `button-label` | Sans | `11px / 1`, weight `500`, tracking `0` | CTA labels |
| `nav-label` | Sans | `11px / 1.2`, weight `400`, tracking `0` | Tab/navigation row |

### Product UI Scale

| Token | Family | Desktop style | Purpose |
| --- | --- | --- | --- |
| `panel-title` | Sans | `15px / 1.3`, weight `400`, tracking `-0.02em` | Dashboard titles |
| `metric-large` | Mono | `24px / 1.1`, weight `400` | Primary KPI values |
| `metric-medium` | Mono | `17px / 1.1`, weight `400` | Secondary KPI values |
| `ui-label` | Sans | `9px / 1.35`, weight `400`, tracking `0.02em` | Metric and chart labels |
| `ui-caption` | Mono | `8px / 1.35`, weight `400` | Axes, table cells, timestamps |

### Typography Rules

1. Use regular-weight headlines; the clean geometry and contrast provide emphasis without boldness.
2. Keep hero lines narrow enough to wrap intentionally at approximately 16-20 characters per line.
3. Use subdued body copy: it should remain readable, but never compete with the title.
4. Use monospaced tabular values inside dashboards so charts and tables feel analytical.
5. Never apply large uppercase marketing text; tiny uppercase labels may appear within product UI.

## 4. Spacing, Grid And Layout

### Base Tokens

| Token | Value | Usage |
| --- | --- | --- |
| `space-1` | `4px` | Tight internal gaps, axis labels |
| `space-2` | `8px` | Label-to-value separation |
| `space-3` | `12px` | Button padding and small panel gutters |
| `space-4` | `16px` | Card inner padding |
| `space-5` | `24px` | CTA groups and component groupings |
| `space-6` | `32px` | Marketing content separations |
| `space-7` | `48px` | Heading-to-visual separation |
| `space-8` | `72px` | Section breathing space |
| `space-9` | `112px` | Major dark intervals between narratives |

### Desktop Composition

| Property | Approximate rule |
| --- | --- |
| Canvas width | Full bleed black viewport |
| Main centered rail | `max-width: 1040px`, horizontally centered |
| Hero text rail | `max-width: 540px`, centered |
| Supporting text rail | `max-width: 400px`, centered |
| Product dashboard rail | `max-width: 760px`, centered |
| Dashboard aspect | Wide 16:8 to 16:9 product panel |
| Section rhythm | Large uninterrupted dark gaps, usually `96-128px` |
| Dashboard grid | Thin rectangular modules divided by 1px rules |

### Observed Page Sequence

1. Upper product montage: a cropped horizontal group of analytics cards, faded toward the edges.
2. Centered hero statement: "The AI-native Business Intelligence Platform", compact support text, and two actions.
3. Spacious gap followed by a second centered narrative title and paragraph.
4. Thin category-tab band stretching across the screen.
5. Large framed KPI dashboard with charts, KPI cards, and table fragments.
6. Centered "Uses data from" integration logo strip.
7. A further large gap and the next centered feature statement, "Chat -> Chart".

### Layout Behavior

- Align marketing content centrally; align all product dashboard content to strict internal grids.
- Allow top product imagery to be partially cropped, as though more data exists beyond the viewport.
- Build dashboard framing with 1px dividers rather than shadow elevation.
- Keep decorative content behind the dashboard very faint: fragmented charts or dots may appear only below reading contrast.

## 5. Component Styles

### Header And Product Montage

The visible upper area behaves more like a product preview than a traditional
navigation bar. Place a small brand mark at the upper left of the content
rail, subtle log-in text near the upper right, and a small light CTA. Behind
or beneath it, arrange three analytics panels: a radial KPI, a central line
chart, and a vertical-bar chart. Panels are dark, square-edged or minimally
rounded, with low-contrast borders.

| Part | Styling |
| --- | --- |
| Brand mark | Small white geometric mark plus wordmark, around `14px` high |
| Utility link | `ui-label` or `button-label`, `ink-muted`, minimal hover brightening |
| Header CTA | Compact light rectangular button, `28-32px` height |
| Preview cards | `surface-1`, `1px border`, `2-4px` radius, faint internal grid |

### Hero

The hero is centered below the top dashboard montage rather than dominating
the initial page with illustration. It should read as a quiet statement
surrounded by empty black space.

| Part | Styling |
| --- | --- |
| Title | `display-hero`, `ink-primary`, centered, three deliberate lines |
| Description | `body-lead`, `ink-muted`, centered, roughly two lines |
| CTA group | Horizontal, centered, `8px` gap, positioned `20-24px` below description |
| Section space | At least `72px` above title and `112px` below actions |

### Buttons

| Component | Background | Text | Border | Shape / size |
| --- | --- | --- | --- | --- |
| Primary CTA | `action-light` | `action-on-light` | None | `2px` radius, `30-32px` height, `12px` horizontal padding |
| Secondary CTA | Transparent | `ink-secondary` | `1px border` | `2px` radius, same height |
| Small header CTA | `action-light` | `action-on-light` | None | `2px` radius, slightly shorter |

Interaction states cannot be read from the image. For usability, brighten
secondary text on hover, lower primary-button brightness slightly on press,
and provide a visible `2px` keyboard focus outline in `ink-secondary` with a
`2px` offset.

### Narrative Section

A narrative section consists of a short centered heading and one compact
paragraph. It does not use badges, colored eyebrows, or feature icons.

| Part | Styling |
| --- | --- |
| Heading | `display-section`, `ink-primary`, centered |
| Body | `body-lead`, `ink-muted`, `max-width: 420px`, centered |
| Gap | `16px` title-to-copy; large dark margin before next product object |

### Segmented Feature Tabs

The dashboard feature chooser is a full-width horizontal hairline band. It
introduces the product visual without using a conventional pill switcher.

| Part | Styling |
| --- | --- |
| Band | Transparent on `canvas`, `1px` top and bottom `border-soft` |
| Tab row | Centered within dashboard width; four evenly divided items |
| Item | `nav-label`, muted, approximately `42px` high |
| Active item | Slightly brighter text and a barely raised `surface-2` cell |

### Dashboard Frame

The major product screenshot is a large bordered instrument panel. It should
be built as a coherent application view, not a collection of decorative
cards.

| Part | Styling |
| --- | --- |
| Outer frame | `surface-1`, `1px border`, approximately `4px` radius |
| App top bar | `32-36px` high, tiny metadata left/center/right |
| Main title | Light heading positioned above chart/KPI grid |
| Internal cells | `grid-line` dividers, no shadows, square corners |
| Charts | Low-saturation gray strokes and bars; sparse labels |
| Table | Tiny mono numeric cells, low contrast, fixed columns |

### Integration Logo Strip

Place a tiny muted "Uses data from:" label below the dashboard, followed by a
centered horizontal row of small partner marks. Logos may retain recognizable
brand colors; keep their total scale low so they do not become a color palette.

### Chart Treatments

| Visualization | Treatment |
| --- | --- |
| Line chart | Thin `1px` gray stroke on near-invisible grid; optional second muted brown comparison line |
| Bar chart | Thin dense vertical bars with varied gray opacity |
| Donut chart | Broad muted gray ring with charcoal center and mono KPI |
| KPI metric | Mono value, concise label above, faint delta beside or below |
| Data table | Small mono cells with high row density and almost invisible dividers |

## 6. Responsive Guidance

Responsive states are not shown; the rules below preserve the observed intent.

| Viewport | Adaptation |
| --- | --- |
| `>= 1024px` | Use the centered desktop layout and full dashboard widths described above |
| `768-1023px` | Reduce title to `38px`; keep dashboard wide within `24px` page gutters; hide peripheral background fragments |
| `< 768px` | Use `32px / 1.1` hero type; stack hero actions; turn tab band into a horizontally scrollable row |
| `< 640px` | Convert dashboard from dense full screenshot into either a horizontally scrollable fixed-width preview or a vertical sequence of 2-3 representative KPI modules |

Do not shrink dashboard labels below legibility merely to preserve every
desktop cell on mobile. The product feeling is more important than exposing
all data simultaneously.

## 7. Motion And Interaction

No animation can be confirmed from the screenshot. If motion is implemented,
it should remain restrained and technical:

- Use a slow `opacity + translateY(8px)` reveal for marketing copy and the major dashboard, lasting `400-600ms`.
- Allow chart strokes or bars to draw once when the dashboard enters view, with subtle timing and no looping.
- Use `120-160ms` fades for button and tab hover states.
- Disable entry/chart motion under `prefers-reduced-motion: reduce`.
- Avoid glow pulses, parallax, floating cards, and saturated animated gradients.

## 8. Accessibility And Implementation Guardrails

1. The screenshot uses very faint detail; all functional text and controls must meet accessible contrast even if decorative chart marks do not.
2. Keep normal readable body text at least `14px` in production content; the screenshot's tiny labels belong only to illustrative dashboard UI.
3. Provide keyboard-visible focus styles despite the minimally bordered visual language.
4. Treat logo colors and muted chart series as decorative unless paired with text or a non-color indicator.
5. Use semantic headings and buttons; do not implement the dashboard preview as inaccessible text inside a single image when it conveys real functionality.

## 9. Generation Prompt Block

Use the following block when generating pages or components in this direction:

> Build a near-black AI business-intelligence marketing page inspired by the
> supplied Basedash screenshot. Use an almost pure black canvas (`#020303`)
> with charcoal analytic panels (`#080909`) and extremely subtle 1px borders.
> Center regular-weight, tightly tracked off-white sans headlines within
> generous empty vertical space. Use muted gray compact supporting copy and
> small rectangular white primary CTAs. Make the key visual a coherent dark
> KPI dashboard: mono tabular values, faint grid dividers, thin gray line and
> bar charts, and a small integration logo row beneath it. Keep nearly
> everything monochrome; recognizable partner-logo color may appear only in
> the integration strip. Avoid large gradients, bright accent colors, shadows,
> oversized rounding, and playful illustration. Preserve accessibility for
> actual controls and text even while decorative dashboard details stay faint.

## 10. Verification Checklist

- The page initially reads as black negative space punctuated by product data, not as a conventional card grid.
- Hero and narrative titles are the brightest, largest text elements.
- Panels separate through hairlines and tonal surface steps rather than drop shadows.
- The major dashboard contains believable, tightly aligned analytics UI.
- Primary CTAs are compact light rectangles; there is no colorful dominant action.
- Partner marks are the only noticeable source of chromatic color.
- Any implemented mobile state prioritizes readable hierarchy over literal shrinking of the desktop dashboard.

