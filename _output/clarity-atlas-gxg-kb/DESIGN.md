# Clarity Atlas GxG KB Design System

## Source And Authority

- `design-name`: `clarity-atlas-gxg-kb`
- `artifact`: `index.html`
- `status`: interface variant
- `language`: Russian
- `base system`: `GxG_style/DESIGN.md`
- `product scenario`: read-only knowledge browser for Hermes-collected GxG entities

This design system adapts the GxG / Showcasy visual language to a product-like knowledge base. `GxG_style/DESIGN.md` is the visual authority for color, typography, spacing, radius, buttons, cards and overall atmosphere. The KB object model is the data authority only: it defines entity types, taxonomy, relations, versions and Supabase views, but does not define the visual theme.

### Product Read

Read this interface as a focused B2B knowledge product for operators, researchers and agents who need to scan, filter and open structured GxG knowledge quickly. It should feel like GxG: spacious, typographic, white, precise, border-led and occasionally energized by the five-color brand spectrum. It should not feel like an admin console, a dark database UI or a generic documentation theme.

### Non-Negotiables

- Keep the application read-only. No create, edit, delete, publish or admin actions.
- Do not ship a dark theme. Dark surfaces are local emphasis tools only.
- Do not hardcode taxonomy axes, terms or entity type navigation; load them from schema endpoints.
- Do not place a Supabase service-role key in browser code.
- Preserve the exact GxG logo underline order: pink, violet, blue, aqua, yellow.
- Use Russian interface copy consistently.

## 1. Visual Theme And Atmosphere

The KB inherits GxG's spacious white editorial base, but applies it to dense information retrieval. The interface is calm, scannable and strongly structured: large compressed headings create orientation, fine borders separate object groups, and pill controls make filtering feel tactile without becoming decorative.

The five-color spectrum is a signature, not confetti. Use it for the wordmark underline, focus moments, taxonomy accenting, confidence bars or selected system indicators. The default reading surface remains white with near-black text and cool-gray metadata.

### Design Principles

1. Lead with information hierarchy, not ornament.
2. Keep list scanning fast: title, summary, badges, taxonomy and update date must be visible without opening a record.
3. Preserve a clear master-detail mental model: catalog on the left/center, selected entity detail as a focused reading surface.
4. Make filters feel structural and trustworthy; avoid decorative colored filter chrome.
5. Use accent color to encode meaningful taxonomy, status or system emphasis only.
6. Treat loading, empty, error and permission states as first-class screens.

## 2. Color Palette And Roles

### Neutral Foundation

| Token | Hex | Role | Usage |
| --- | --- | --- | --- |
| `color-bg` | `#FFFFFF` | Page canvas | Body, default sections, cards |
| `color-surface-subtle` | `#F9FAFB` | Quiet surface | Badges, selected controls, skeleton fields |
| `color-border` | `#E5E7EB` | Structural line | Cards, panel borders, dividers |
| `color-border-input` | `#D1D5DB` | Input line | Date inputs, selects, form fields |
| `color-display-muted` | `#B6BCC6` | Soft display accent | Muted phrase inside large headline |
| `color-text-muted` | `#6B7280` | Tertiary text | Metadata, placeholders, helper text |
| `color-text-secondary` | `#374151` | Secondary ink | Summaries, body support copy |
| `color-ink` | `#030712` | Primary ink | Headlines, primary buttons, strong labels |

### GxG Brand Accent Spectrum

| Token | Hex | Usage in KB |
| --- | --- | --- |
| `accent-pink` | `#FF14B1` | Spectrum underline, rare high-energy category surface |
| `accent-violet` | `#C04DFF` | Taxonomy pillar accents, version/history emphasis |
| `accent-blue` | `#0062FF` | Focus ring, links, confidence bars, technical taxonomy |
| `accent-aqua` | `#24E0FF` | System/automation taxonomy accents |
| `accent-yellow` | `#E2E603` | Attention field, selected highlight, callout metric |

### Functional Colors

| Token | Hex | Usage |
| --- | --- | --- |
| `status-success` | `#087443` | Published/available status text |
| `status-success-bg` | `#EAF8EE` | Published status badge fill |
| `status-danger` | `#B42318` | Archived/error text |
| `status-danger-bg` | `#FFF2F0` | Archived/error badge fill |
| `error` | `#EF4444` | Validation/destructive state if introduced |

### Color Rules

- The body and most content cards stay white.
- Use `color-ink` for primary buttons and strong command surfaces.
- Use blue only where it has a system meaning: focus, confidence, technical taxonomy or link affordance.
- Taxonomy chips may use pale accent tints, but entity cards themselves remain quiet bordered surfaces.
- Do not use generic purple-blue gradients. The only ordered gradient is the GxG spectrum underline or an explicit spectrum motif.
- Verify contrast on every saturated accent surface.

## 3. Typography

### Font Family

Use `Inter Tight` for display, body and UI. This is inherited from GxG and should remain consistent throughout the standalone HTML.

```css
font-family: "Inter Tight", Arial, sans-serif;
```

### Type Scale

| Role | Desktop | Mobile | Weight | Tracking | Usage |
| --- | --- | --- | --- | --- | --- |
| Catalog hero H1 | `60-92px / .97` | `48-60px / 1` | `700` | `-0.055em` | Opening product statement |
| Detail H1 | `45-62px / 1` | `39-48px / 1` | `700` | `-0.055em` | Entity title |
| Section H2 | `31-40px / 1` | `34px / 1` | `600` | `-0.045em` | Results and panel sections |
| Card title | `27px / 1.13` | `24px / 1.13` | `600` | `-0.03em` | Entity card title |
| Support copy | `20-21px / 1.36-1.43` | `18-19px / 1.43` | `400` | `0` | Hero and detail summaries |
| Body | `16px / 1.5-1.67` | `16px / 1.55` | `400` | `0.01em` | Lists and Markdown |
| Metadata | `12-14px / 20-22px` | same | `500-600` | `0.07-0.1em` for labels | Badges, facts, relation types |

### Typography Rules

- Display headings are compressed and near-black.
- Use `#B6BCC6` for muted headline phrases on white only.
- Body copy must remain readable and uncompressed; do not apply display tracking to long paragraphs.
- Do not introduce a second type family or decorative serif.
- Russian labels should be short, direct and operational.

## 4. Information Architecture

The interface has two primary views.

### Catalog View

- Sticky header with GxG wordmark, product label and read-only status.
- Hero with product statement, search and live loading/result status.
- Filter panel generated from schema endpoints.
- Entity result list with pagination.
- Mobile filter drawer using the same generated controls.

### Detail View

- Back link to catalog.
- Entity header with type/status badges, title, summary and detail actions.
- Sanitized Markdown body.
- Sticky side rail with facts, taxonomy, graph relations, similar entries and structured fields.
- Version history modal for versioned entity types.

### URL State

- Search and filters persist in query parameters.
- Detail routing uses `#entity/:id`.
- Returning to the list preserves current filters and pagination.

## 5. Data Contract

The standalone HTML reads browser-safe Supabase REST views. The public anonymous key may be injected before the application script.

```html
<script>
  window.GXG_KB_CONFIG = {
    anonKey: "SUPABASE_ANON_KEY",
    apiBase: "https://yojcyedwlgbperliefkd.supabase.co/rest/v1/"
  };
</script>
```

### Required Endpoints

| Endpoint | Purpose |
| --- | --- |
| `kb_entity_types` | Active entity type list for filters and badges |
| `kb_taxonomy_axes` | Active taxonomy axes for generated filter groups |
| `kb_taxonomy_terms` | Active taxonomy terms under each axis |
| `kb_entities` | Catalog rows and detail records |
| `kb_entity_taxonomy` | Entity-term mapping for cards and detail |
| `kb_entity_relations` | Incoming/outgoing graph links |
| `kb_entity_versions` | Version history for versioned entity types |

### Security Rules

- Use anonymous browser key or a proxy that enforces read-only access.
- Never expose service-role credentials.
- Sanitize rendered Markdown with DOMPurify after parsing.
- Validate external URLs before rendering source links.

## 6. Components

### Header

White sticky header, `72px` desktop height and `62px` mobile height. The left side carries the GxG mark with the exact spectrum underline. The product label sits behind a thin divider. Header actions are outlined pills; mobile removes secondary text to keep the bar clean.

### Search

Search is a large pill input on desktop and a compact stacked field on mobile. It uses a black pill submit button and a visible live status line. Placeholder text is muted; the actual label is visually hidden but available to screen readers.

### Filter Panel

Filters are schema-driven. The desktop panel is sticky and should read like a precise control surface: section labels in small uppercase text, radio rows with counts if available, date fields and confidence slider. The mobile drawer reuses the same markup.

### Entity Card

Entity cards are flat bordered cards:

- `1px solid #E5E7EB`
- `20px` radius
- `25-28px` padding desktop, `20-21px` mobile
- no shadow
- hover border changes to `#030712`

The card order is badges, title, optional summary, taxonomy chips and update metadata. Archived cards reduce opacity and strike the title.

### Badges And Taxonomy Chips

Badges communicate type/status. Taxonomy chips are action buttons that apply a term filter. Chips may use pale accent tints by axis, but should remain small and readable. Do not turn every chip into a saturated brand color.

### Detail Side Rail

Side cards use the same border-led style as entity cards, with compact `dt/dd` facts. The confidence bar uses GxG blue by default and must remain visually subordinate to the entity title.

### Markdown Content

Markdown renders inside a reading column. Headings use the same compressed Inter Tight style; code blocks use dark near-black surfaces; inline code uses subtle neutral background. Tables should be full-width with bottom borders, not boxed grid-heavy tables.

### Dialogs And Drawer

Dialogs use `20px` radius, white surface and floating utility shadow. The filter drawer anchors to the right on mobile and removes unnecessary rounded corners at the viewport edge. Close controls must have accessible labels.

## 7. States

| State | Required behavior |
| --- | --- |
| Loading schema | Search status says structure is loading; result area shows card-shaped skeletons |
| Loading list | Existing content is replaced with skeleton cards sized like final cards |
| Empty database | Neutral empty state: "База знаний пуста" |
| Filtered empty | State explains no match and offers reset |
| Access denied | Specific title for `401`/`403`; suggests checking public key or permissions |
| Rate limited | Specific `429` copy with retry guidance |
| Network/API error | Neutral error with retry action |
| Detail not found | Focused state in detail view |
| Versions unavailable | Inline message inside version dialog |

State blocks use bordered white cards, not full-screen error banners.

## 8. Layout And Spacing

### Containers

| Viewport | Gutter | Max width |
| --- | --- | --- |
| Desktop | `clamp(20px, 5vw, 72px)` | `1440px` |
| Tablet | `40px` | `1440px` |
| Mobile | `20px` | fluid |

### Catalog Layout

- Desktop catalog grid: `276px minmax(0, 1fr)`.
- Gap: `30-54px`.
- Results list gap: `14px`.
- Catalog top border separates product intro from working surface.

### Detail Layout

- Desktop detail grid: reading column up to `760px` plus `300px` side rail.
- Gap: `38-72px`.
- At `<=1080px`, side rail stacks below content.

### Radius Scale

| Token | Value | Usage |
| --- | --- | --- |
| `radius-card` | `20px` | Entity cards, side cards, dialogs |
| `radius-field` | `10px` | Select/date inputs |
| `radius-code` | `15px` | Markdown code blocks |
| `radius-pill` | `999px` | Buttons, chips, badges |

## 9. Responsive Rules

- At `<=1080px`, hero and detail layouts stack.
- At `<=860px`, the desktop filter panel is hidden and a filter drawer trigger appears.
- At `<=767px`, header height compresses, secondary header text hides, hero type maxes at `60px`, search stacks into a two-row control and cards reduce padding.
- Buttons must keep text on one line unless they intentionally span the full mobile width.
- Dialogs must fit within `calc(100% - 28px)`.
- No text should overlap card, chip or button bounds at `375px` width.

## 10. Motion And Interaction

- Buttons and chips use `opacity .2s` hover feedback.
- Entity cards use border-color transition on hover.
- Skeletons use a subtle shimmer; disable it under `prefers-reduced-motion: reduce`.
- Avoid decorative scroll effects. This is a working browser, not a marketing page.
- Focus uses a visible blue outline with `3px` offset.

## 11. Implementation Notes

### CSS Token Starter

```css
:root {
  --white: #ffffff;
  --quiet: #f9fafb;
  --line: #e5e7eb;
  --line-strong: #d1d5db;
  --soft: #b6bcc6;
  --muted: #6b7280;
  --copy: #374151;
  --ink: #030712;
  --pink: #ff14b1;
  --violet: #c04dff;
  --blue: #0062ff;
  --aqua: #24e0ff;
  --yellow: #e2e603;
  --font: "Inter Tight", Arial, sans-serif;
  --radius: 20px;
  --pill: 999px;
  --header: 72px;
  --gutter: clamp(20px, 5vw, 72px);
  --max: 1440px;
}
```

### Generation Prompt

Generate a Russian read-only GxG knowledge-base interface using `Inter Tight`, a white canvas, near-black compressed headings, cool-gray metadata, thin bordered cards, pill controls and the exact GxG five-color spectrum only for the wordmark underline or meaningful system accents. Build catalog, schema-driven filters, entity cards, detail reading view, taxonomy chips, relations, versions dialog and all loading/empty/error states. Keep it product-like, not decorative; do not hardcode taxonomy; do not add admin actions; do not expose service-role keys.

