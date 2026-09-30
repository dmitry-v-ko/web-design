# GxG / Showcasy Design System

## Source And Authority

This design system is based on:

- Production reference: [gxg-labs.com](https://www.gxg-labs.com/)
- Supporting style guide: [showcasy.webflow.io/template-pages/style-guide](https://showcasy.webflow.io/template-pages/style-guide)

Use the GxG production page as the canonical reference when it differs from the source template. The GxG implementation preserves the Showcasy typographic and component language while establishing its own brand accents and production refinements.

| Area | Confidence | Evidence |
| --- | --- | --- |
| Palette | High | Published style guide, GxG CSS variables and logo SVG assets |
| Typography | High | Style guide values and computed production styles |
| Components | High | Extracted CSS and desktop/mobile renders |
| Layout | High | Computed container/grid styles and media rules |
| Motion | Medium | CSS transitions and exposed marquee variables |

### Production Overrides

| Token | Style guide | GxG production | Canonical rule |
| --- | --- | --- | --- |
| Soft display neutral | `#AEB2BA` | `#B6BCC6` | Use `#B6BCC6` |
| Mobile hero H1 | `64px / 64px` | `60px / 60px` at `390px` | Use `60px / 60px` for GxG marketing heroes |

## 1. Visual Theme And Atmosphere

GxG is a spacious, high-contrast B2B marketing system. Its base interface is editorial and monochrome: white canvas, near-black oversized headings, cool gray supporting copy, thin structural borders, and pill-shaped controls. It communicates clarity and scale through compressed typography and whitespace rather than ornamental complexity.

The brand is not purely monochrome. A high-energy five-color spectrum from the logo introduces a second layer: strong color may appear in deliberate blocks and illustrations, creating contrast against restrained surrounding UI. Color should feel intentional and sectional, not scattered as decoration.

### Design Principles

1. Make large, compressed typography the primary visual driver.
2. Use white and near-black as the default UI foundation.
3. Use the GxG accent palette boldly for selected backgrounds or illustration worlds.
4. Preserve the exact ordered spectrum in the logo; outside the logo, use each accent independently when composition demands it.
5. Define ordinary components with clean borders, generous padding and rounded pills rather than visual noise.
6. Keep page composition spacious even when individual product modules contain dense information.

## 2. Color Palette And Roles

### Neutral Foundation

| Token | Hex | Role | Use |
| --- | --- | --- | --- |
| `neutral-0` | `#FFFFFF` | Canvas white | Page background, cards, inverted text |
| `neutral-10` | `#F9FAFB` | Quiet surface | Selected tab fill, icon wells |
| `neutral-20` | `#E5E7EB` | Structural line | Card borders, separators |
| `neutral-30` | `#D1D5DB` | Input line | Idle input underline |
| `neutral-40` | `#B6BCC6` | Soft display accent | Muted words within display headings |
| `neutral-50` | `#6B7280` | Muted text | Placeholders, tertiary metadata |
| `neutral-60` | `#4B5563` | Secondary ink | Supporting UI content |
| `neutral-70` | `#374151` | Paragraph ink | Hero support copy, section descriptions |
| `neutral-80` | `#1F2937` | Strong secondary ink | Dense secondary headings |
| `neutral-90` | `#111827` | Deep neutral | Strong labels |
| `neutral-100` | `#030712` | Primary ink | Headlines, primary CTA fill, inverse surfaces |

### Brand Accent Spectrum

The five brand accents were extracted directly from the published dark and light GxG logo SVG files.

| Logo order | Token | Hex | Character |
| --- | --- | --- | --- |
| 1 | `accent-pink` | `#FF14B1` | Vivid, energetic, expressive |
| 2 | `accent-violet` | `#C04DFF` | Digital, imaginative, transitional |
| 3 | `accent-blue` | `#0062FF` | Technical, precise, confident |
| 4 | `accent-aqua` | `#24E0FF` | Luminous, synthetic, fresh |
| 5 | `accent-yellow` | `#E2E603` | Electric, disruptive, attention-driving |

#### Accent Rules

- In the GxG logo underline, use the exact ordered sequence: `#FF14B1` -> `#C04DFF` -> `#0062FF` -> `#24E0FF` -> `#E2E603`.
- Outside the logo, each accent color is an independent brand color. It may be used as a full background for a block, a card family, a media frame, an illustration, or an illustration background.
- A colored block does not need to preserve the logo order and does not need to include the other accent colors.
- Keep typography and controls on colored surfaces readable; select dark or white foregrounds by verified contrast.
- Prefer a small number of decisive color fields in a layout rather than many unrelated colored micro-elements.

### Functional Token

| Token | Hex | Role |
| --- | --- | --- |
| `error` | `#EF4444` | Validation and destructive-state color, separate from brand composition |

### Surface Pairings

| Surface context | Background | Preferred foreground | Notes |
| --- | --- | --- | --- |
| Default page | `#FFFFFF` | `#030712` | Primary application/marketing canvas |
| Paragraph copy | Transparent | `#374151` | Reading-oriented support text |
| Dark CTA / inverse band | `#030712` | `#FFFFFF` | Conversion or menu use |
| Soft neutral card | `#F9FAFB` | `#030712` | Quiet supportive surface |
| Pink brand block | `#FF14B1` | `#030712` or verified high-contrast text | Strong expressive feature region |
| Violet brand block | `#C04DFF` | `#030712` or verified high-contrast text | Creative/AI illustration region |
| Blue brand block | `#0062FF` | `#FFFFFF` | Technical or product-forward feature |
| Aqua brand block | `#24E0FF` | `#030712` | Bright system/automation visual |
| Yellow brand block | `#E2E603` | `#030712` | Metric, callout or attention field |

No global dark theme was observed. Dark and chromatic surfaces are local composition tools rather than alternate page modes.

## 3. Typography Rules

### Font Family

| Purpose | Family | Weights observed | Notes |
| --- | --- | --- | --- |
| Display, body and UI | `Inter Tight, sans-serif` | `300`, `400`, `500`, `600`, `700` | GxG Google Fonts asset |
| Icons | Phosphor Icon or equivalent outline set | N/A | Identified by the Showcasy guide |

Headings are compressed, with `100%` line height and approximately `-0.02em` letter spacing. Body copy remains clean and open, with supporting large text using subtle positive tracking.

### Heading Scale

| Style | Desktop | Weight | Tracking | Mobile | Use |
| --- | --- | --- | --- | --- | --- |
| Hero H1 | `104px / 104px` | `700` | `-0.02em` | `60px / 60px` | Lead headline |
| H2 | `72px / 72px` | `600` | `-0.02em` | `56px / 56px` guide reference | Major section statement |
| H3 | `64px / 64px` | `600` | `-0.02em` | `48px / 48px` guide reference | Section headline |
| H4 | `56px / 56px` | `600` | `-0.02em` | `36px / 36px` observed | Result or CTA section |
| H5 | `40px / 40px` | `600` | `-0.02em` | `32px / 32px` | Module title |
| H6 | `32px / 32px` | `600` | `-0.02em` | `28px / 28px` | Card title |

### Body Scale

| Style | Size / line height | Weights | Use |
| --- | --- | --- | --- |
| Extra Large | `28px / 33.6px` | `400`, `500`, `700` | Impact phrase |
| Large | `22px / 28.6px` | `400`, `500`, `700` | Introductory and hero support copy |
| Medium | `18px / 27px` | `400`, `500`, `700` | Tabs, card descriptions |
| Base | `16px / 24px` | `400`, `500`, `700` | Button labels, form controls, standard copy |
| Small | `14px / 21px` | `400`, `500`, `700` | Tags and metadata |
| Caption | `12px / 18px` | `400`, `500`, `700` | Micro labels |

### Typography On Accent Backgrounds

- Use the same `Inter Tight` scale on colored sections; color does not justify changing type style.
- Use near-black text on pink, violet, aqua and yellow when contrast supports the required size.
- Use white text on blue or dark imagery when it delivers stronger contrast.
- Do not combine multi-color text fills with full-color backgrounds; make either the surface or the typographic accent lead.

## 4. Layout And Spacing

### Spacing Scale

| Token | Value | Typical role |
| --- | --- | --- |
| `space-1` | `4px` | Optical adjustment |
| `space-2` | `8px` | Icon/tag gap |
| `space-3` | `12px` | Closely grouped controls |
| `space-4` | `16px` | Standard compact padding |
| `space-6` | `24px` | Grid gap |
| `space-8` | `32px` | Card padding / internal rhythm |
| `space-10` | `40px` | Heading separation |
| `space-12` | `48px` | Large horizontal control padding |
| `space-14` | `56px` | Section subdivision |
| `space-16` | `64px` | Generous content gap |
| `space-18` | `72px` | Desktop gutter |
| `space-20` | `80px` | Large sectional air |

### Spacing Token Compliance

Every `margin`, `padding`, and `gap` value must resolve to one of the tokens above. This is a hard rule, not a guideline.

- Never hand-write an arbitrary pixel value for spacing (`7px`, `9px`, `13px`, `14px`, `17px`, `18px`, `22px`, `23px`, `26px`, `29px`, `31px`, `38px`, `44px`, `82px`, etc.). If a value does not match a token, round to the nearest one rather than inventing a new number.
- Component *sizes* (button `min-height`, icon dimensions, grid column widths) are not spacing and are not bound to this scale — only the space *between* and *inside* elements is.
- When a real CSS implementation exists (not just this document), define `--space-*` custom properties once (see Section 11) and reference them (`padding: var(--space-6)`) instead of repeating literals. This makes drift from the scale visible in code review instead of silently accumulating.
- A page whose rhythm was "eyeballed" instead of built from these tokens is a spacing bug even if no single gap looks wrong in isolation — the tell is that nothing lines up with anything else at the same visual weight.

### Container And Grid

| Viewport | Container | Gutter |
| --- | --- | --- |
| Large desktop | Fluid, max width `1440px` | `72px` |
| Tablet `<=991px` | Reduced layout | `40px` |
| Mobile `<=767px` | Full-width stacked content | `20px` |

At `1280px`, the observed desktop content region is `1136px`. A three-column feature grid uses `24px` gaps; product/post grids use `32px` gaps.

### Color Block Composition

- A section may alternate from a white text-led region into a single-color brand block.
- Use colored fields at meaningful structural moments: product capability, case study, metric highlight, visual demo, or CTA backdrop.
- Colored illustration backgrounds can occupy a card, media well, half-width panel or full-width band.
- Preserve whitespace discipline around colored blocks; saturation should increase focus, not increase clutter.

## 5. Components

This section catalogs the marketing-page components observed in production (buttons, header, hero, cards, tabs, forms). For the full interactive UI vocabulary — dialogs, dropdowns, tables, comboboxes, toasts, calendars, and everything else an application screen needs — see [`COMPONENTS.md`](./COMPONENTS.md). Check it before building any interactive element from scratch; a matching shadcn/ui primitive almost always exists and should be installed and reskinned with the tokens in Section 11 rather than hand-built.

### Buttons

All primary controls use pill geometry and centered content.

| Variant | Colors | Padding / observed height | Use |
| --- | --- | --- | --- |
| Primary large | `neutral-100` fill, white label | `24px 48px`, `79px` | Main conversion CTA |
| Outline large | Transparent, `neutral-100` border/text | `24px 48px`, `79px` | Alternate high-emphasis action |
| Primary regular | `neutral-100` fill, white label | `16px 20px`, `58px` | Standard action |
| Outline regular | Transparent, `neutral-100` border/text | `16px 20px`, `58px` | Secondary action |
| Outline small | Transparent, `neutral-100` border/text | `12px 20px`, `50px` | Header action |
| Icon-only small | Transparent outline | `12px 24px`, approx. `70px x 50px` | Menu control |

```css
.button {
  border: 1px solid #030712;
  border-radius: 100px;
  padding: 16px 20px;
  font: 600 16px/24px "Inter Tight", sans-serif;
  letter-spacing: 0.32px;
  transition: opacity 0.2s;
}
.button:hover { opacity: 0.6; }
```

On an accent-colored background, black pill controls are preferred where readable; use white/inverse controls when necessary for contrast or image overlap.

### Header

- White canvas, left-aligned GxG wordmark and right-aligned utility/action controls.
- Preserve the exact five-color underline within the logo.
- Desktop header includes the outlined CTA and menu pill.
- Mobile header suppresses the text CTA and keeps compact utility/menu controls.
- The header background is fully opaque `#FFFFFF`, always — including when it is `position: sticky` or `fixed`. Never give the header a translucent fill (e.g. `rgba(255,255,255,.97)`) or a `backdrop-filter: blur(...)`. On scroll, a translucent+blurred sticky header lets the heading and body copy scrolling underneath bleed through as a visible ghost, which reads as a rendering bug, not a glass effect. A single 1px `--color-border` bottom rule is enough separation from content.
- This opacity rule applies to any persistent chrome that stays on screen while the user scrolls past content (header, sticky sidebar rail). It does not apply to transient overlays that sit on top of a single piece of graphical content they annotate (e.g. a legend on a diagram/map), where a floating, blurred panel is an acceptable "Floating utility" surface per Section 6.

### Hero

| Element | Treatment |
| --- | --- |
| Eyebrow | Large body copy in primary ink |
| Headline | Oversized, tightly tracked display heading |
| Headline accent | Select phrase in `#B6BCC6` on the standard white hero |
| CTA | Large near-black pill, often isolated in whitespace |
| Support copy | `22px` text in `#374151` |
| Base background | White in the observed homepage; a future branded campaign hero may use one verified accent surface |

### Cards

The standard production feature card is quiet and border-led:

```css
.feature-card {
  padding: 32px;
  border: 1px solid #E5E7EB;
  border-radius: 20px;
  background: transparent;
  box-shadow: none;
}
```

Colored feature-card or illustration variants may set the background to any one accent color. For these variants, remove unnecessary soft-gray contrast devices and ensure text/icon contrast on the saturated field.

### Tabs And Tags

| Component | Treatment |
| --- | --- |
| Tabs | Rounded pills, `18px / 27px`, approximately `8px 20px` padding |
| Tab group | Horizontal with `12px` desktop gap |
| Neutral selected tab | `#F9FAFB` fill and quiet outline |
| Brand-selected tab | An accent fill is allowed when it anchors a colored content panel and maintains contrast |
| Metadata tags | Compact `14px` labels with `8px` inline spacing |

### Forms

| Element | Style |
| --- | --- |
| Standard input | Underline only, `1px solid #D1D5DB` |
| Typography | `16px / 24px`, `0.02em` tracking |
| Padding | `0 16px 16px` |
| Placeholder | `#6B7280` |
| Focus | Underline changes to `#030712` |
| Form on color | Use contrast-verified underline/text; prefer near-black on bright fields and white on blue/dark media |

### Illustrations And Media Frames

- Illustration backgrounds may use any one of `accent-pink`, `accent-violet`, `accent-blue`, `accent-aqua` or `accent-yellow`.
- They do not need to form a gradient or appear in logo order.
- Keep illustrations graphic, high-contrast and clean enough to match the typographic severity of the layout.
- Multiple adjacent colored panels are permitted when the component is intentionally presenting a family, spectrum, or categorical system.

## 6. Depth And Elevation

| Level | Treatment | Use |
| --- | --- | --- |
| Base | No shadow | Standard page and colored blocks |
| Bordered card | `1px solid #E5E7EB`, `20px` radius | Neutral feature cards |
| Floating utility | `0 2px 16px rgba(16,24,40,0.08), 0 4px 6px rgba(16,24,40,0.03)`, `8px` radius | Select overlays or sample cards |

Color blocks should remain flat and confident. Avoid compensating for saturated backgrounds with heavy shadows or glass effects.

## 7. Motion And Interaction

| Pattern | Observed value | Usage |
| --- | --- | --- |
| Button feedback | Opacity transition `0.2s`; hover opacity `0.6` | Buttons and action links |
| Continuous stream | Marquee direction `left`, duration `60s`, gap `40px` | Supporting logos/content only |
| Color panels | Not specified in source | Prefer simple reveal/slide transitions if motion is added |

Respect `prefers-reduced-motion`: eliminate continuous marquee movement and reduce large visual transitions to immediate or opacity-only changes.

## 8. Responsive Behavior

### Breakpoints

| Breakpoint | Behavior |
| --- | --- |
| `<=991px` | Containers switch to `40px` gutters; wide compositions begin stacking |
| `<=767px` | Containers switch to `20px` gutters; sections stack; important CTAs can span content width |
| `<=479px` | Small-screen refinements |
| `>=768px` | Desktop/tablet compositions |

### Transformation Rules

| Component | Desktop | Mobile at `390px` |
| --- | --- | --- |
| H1 | `104px / 104px` | `60px / 60px` |
| Observed H4 | `56px / 56px` | `36px / 36px` |
| Gutter | `72px` | `20px` |
| Header CTA | Visible small text pill | Removed from header row |
| Hero CTA | Contained large pill | Full content width (`350px`) |
| Three-column grid | Three cards | Stacked cards |
| Colored split block | Side-by-side content and media allowed | Stacked, with color field preserving visual impact |

## 9. Page Composition Patterns

### Standard Marketing Page

1. Minimal white navigation with logo spectrum visible.
2. White hero driven by oversized typographic message and black pill CTA.
3. Benefit/problem area in clean neutral bordered cards.
4. Product or capability area introducing one or more intentional accent-colored blocks or illustration backgrounds.
5. Tabbed/product grid content with restrained labels and strong hierarchy.
6. Conversion area using either a dark inverse surface or a single selected brand accent.
7. Sparse footer preserving typographic and pill-control language.

### Color-Led Feature Section

1. Choose one accent color for the section, card, or illustration frame.
2. Pair it with high-contrast text and simplified controls.
3. Keep adjacent copy/content areas neutral when the color block is the focal element.
4. If using more than one accent, make the multi-color logic explicit, such as category cards or a brand spectrum display.

### Article / Knowledge Base Detail Layout

A long-form entry (documentation entity, blog post, spec) paired with a persistent sidebar of metadata. Used by `kb.agents.gxg-labs.com/entity/*` and any similar single-record detail view.

1. Two-column grid: content column `minmax(470px, 760px)`, sidebar column fixed at `300px`, gap `space-18` (`72px`, clamped down on narrower desktops) — center the pair rather than stretching the content column to fill remaining space.
2. Sidebar (`aside`) is `position: sticky` with `top` offset of the header height plus `space-6` (`24px`), so it never touches the fully-opaque header from the rule above.
3. Sidebar contents are a stack of bordered "side cards" (reuse the neutral bordered `.feature-card` treatment from Section 5, but with `space-6` (`24px`) internal padding rather than `32px` since sidebar cards hold denser metadata) separated by `space-4` (`16px`) vertical gaps.
4. Inside a side card: card title uses `space-4` (`16px`) margin below it; a list of related-entry rows or table rows each gets `space-3` (`12px`) vertical padding and a `1px` `--color-border` divider between rows, no divider after the last row.
5. Tag pills inside a side card (taxonomy, topics) use the same pill treatment as list-page tags: `4px 12px` padding, `space-2` (`8px`) gap between pills.
6. Content column heading rhythm: `h1` gets `space-4` (`16px`) margin below; the summary/lede paragraph gets `space-6` (`24px`) margin below; in-body `h2`/`h3` get `space-10` (`40px`)/`space-8` (`32px`) above and `space-4` (`16px`)/`space-3` (`12px`) below.
7. Code blocks inside body content use `space-6` (`24px`) padding, `--radius-floating`-scale rounding, near-black background, and the standard monospace stack — never less than `space-4` (`16px`) padding even in dense technical entries. Every rendered markdown block (`p`, `pre`, `ul`, `ol`, `blockquote`) needs its own explicit bottom margin (`space-4` for paragraphs/lists, `space-6` after a code block) — a CSS reset that zeroes default element margins (Tailwind preflight or similar) will otherwise leave consecutive paragraphs, list items, and code blocks flush against each other with no visible gap at all. List items also need `list-style` and `padding-left` restored explicitly for the same reason.
8. On narrower viewports the sidebar drops out of the sticky column and stacks below the content at full width; the grid collapses to a single `minmax(0, 760px)` column.

### Showcasy-Derived Blog Post Detail

Use this pattern for editorial blog pages. It is measured from the Showcasy reference post and is deliberately different from the metadata-sidebar pattern above.

| Element | Typography | Vertical rhythm |
| --- | --- | --- |
| Hero section | N/A | `space-18` (`72px`) top; no bottom padding on desktop. Use `56px` at `<=991px`, then `40px` at `<=767px`. |
| Hero title (`h3`) | `64px / 64px`, `600`, `-0.02em` | Wrap with `space-6` (`24px`) below before the lede. |
| Hero lede (`.text-xl`) | `22px / 28.6px`, `400`, `0.02em` | Wrap with `space-8` (`32px`) below before metadata. |
| Post content section | N/A | `space-18` (`72px`) top and bottom on desktop; same `56px` / `40px` responsive steps. |
| Lead image | N/A | `20px` radius; `space-8` (`32px`) below. |
| `h2`, `h3`, `h5` in rich text | Native scale: `72px`, `64px`, `40px`; `600`, `-0.02em`, `100%` line height | No added top padding; `space-8` (`32px`) below. |
| `h6` in rich text | `32px / 32px`, `600`, `-0.02em` | No added top padding; `space-4` (`16px`) below. |
| Paragraph | `18px / 27px`, `400`, `0.02em`, `neutral-70` | `space-4` (`16px`) below. |
| Lists | `18px / 32px`, `neutral-70` | `space-4` (`16px`) below. |
| Figure / caption | Image radius `20px`; caption uses body-small treatment | Figure: `space-8` (`32px`) above and below; caption: `space-2` (`8px`) above. |
| Blockquote (GxG exception) | `28px / 42px`, `400`, `0.14px`, `neutral-50`; 3px near-black left rule | `space-10` (`40px`) above and below; `space-8` (`32px`) inset padding. |

Do not add top padding to rich-text headings to simulate separation. The preceding element's bottom rhythm supplies the space; adding both creates a visible double gap. The GxG blockquote is the one intentional typographic exception: preserve its large display treatment and `40px` external margins.

## 10. Do's And Don'ts

### Do

- Use `Inter Tight` throughout, with bold compressed display type.
- Use white, near-black and cool grays as the structural foundation.
- Maintain the exact five-color order in the logo underline.
- Use any individual logo accent as a background for a block or illustration when it supports the composition.
- Keep CTAs pill-shaped and generously sized.
- Preserve large whitespace and wide content alignment.
- Validate foreground contrast on every saturated surface.

### Don't

- Do not force the logo-order rule onto independent colored blocks.
- Do not make every small component colorful; reserve saturation for meaningful surfaces or illustration areas.
- Do not use color to weaken typography hierarchy or readability.
- Do not replace the production soft neutral `#B6BCC6` with the older template value.
- Do not introduce generic gradients, deep shadows or glass effects unrelated to the GxG brand language.
- Do not give a persistent sticky/fixed surface a translucent background or `backdrop-filter`; keep it fully opaque.
- Do not hand-write a spacing value that isn't one of the `space-*` tokens in Section 4.

## 11. Implementation Token Starter

```css
:root {
  --color-bg: #FFFFFF;
  --color-surface-subtle: #F9FAFB;
  --color-border: #E5E7EB;
  --color-border-input: #D1D5DB;
  --color-display-muted: #B6BCC6;
  --color-text-muted: #6B7280;
  --color-text-secondary: #374151;
  --color-ink: #030712;
  --color-error: #EF4444;

  --color-accent-pink: #FF14B1;
  --color-accent-violet: #C04DFF;
  --color-accent-blue: #0062FF;
  --color-accent-aqua: #24E0FF;
  --color-accent-yellow: #E2E603;

  --font-sans: "Inter Tight", sans-serif;

  --radius-card: 20px;
  --radius-floating: 8px;
  --radius-pill: 100px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-14: 56px;
  --space-16: 64px;
  --space-18: 72px;
  --space-20: 80px;

  --container-max: 1440px;
  --container-gutter-desktop: 72px;
  --container-gutter-tablet: 40px;
  --container-gutter-mobile: 20px;

  --shadow-floating: 0 2px 16px rgba(16, 24, 40, 0.08),
    0 4px 6px rgba(16, 24, 40, 0.03);
  --transition-control: opacity 0.2s;

  /* Ordered signature only for the wordmark underline or explicit spectrum motif. */
  --logo-spectrum: linear-gradient(
    90deg,
    var(--color-accent-pink) 0%,
    var(--color-accent-violet) 25%,
    var(--color-accent-blue) 50%,
    var(--color-accent-aqua) 75%,
    var(--color-accent-yellow) 100%
  );
}
```

## 12. Agent Prompt Guide

Generate a spacious GxG / Showcasy-derived B2B marketing interface with `Inter Tight`, oversized near-black compressed headlines, cool gray supporting copy, wide white layouts, fine outlined cards and pill-shaped black CTAs. Preserve the GxG logo underline as an ordered five-color spectrum: pink, violet, blue, aqua and yellow. Separately, allow any single brand accent to become a bold background for a section, feature block, card, media frame or illustration; accent surfaces are independent and do not have to follow spectrum order. Keep saturated fields intentional and verify foreground contrast.

### Quick Lookup

| Need | Use |
| --- | --- |
| Canvas | `#FFFFFF` |
| Primary ink / CTA | `#030712` |
| Paragraph copy | `#374151` |
| Muted display phrase | `#B6BCC6` |
| Neutral card line | `#E5E7EB` |
| Ordered logo underline | `#FF14B1` -> `#C04DFF` -> `#0062FF` -> `#24E0FF` -> `#E2E603` |
| Independent accent surfaces | Any one of `#FF14B1`, `#C04DFF`, `#0062FF`, `#24E0FF`, `#E2E603` |
| Hero desktop / mobile | `104px / 104px` and `60px / 60px` |
| Desktop / mobile gutter | `72px` and `20px` |
