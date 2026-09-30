# GxG Component Vocabulary

## Why This File Exists

`DESIGN.md` documents the GxG visual language (color, type, spacing, radius) and only a handful of concrete components: buttons, header, hero, cards, tabs/tags, forms. That is a marketing-page vocabulary. It does not cover interactive application UI: modals, dropdowns, tables, comboboxes, toasts, popovers, calendars, etc.

Without this file, an agent asked to build a real screen (settings panel, data table, filter bar, date picker, notification) has nothing to reach for except `<button>` and `<p>`, and either invents ad-hoc div-based modals/dropdowns or flattens everything into stacked buttons and text. Both produce inconsistent, buggy, or visually thin UI.

**Rule: never hand-roll a component that already exists as a shadcn primitive.** Install it, then skin it with GxG tokens from `DESIGN.md` Section 11.

## Canonical Component Source

[shadcn/ui](https://ui.shadcn.com) — Radix-based, unstyled-by-default component source. Not an npm dependency: components are installed as source files into the repo via CLI, so they are fully editable to match GxG tokens.

| Resource | URL | Use for |
| --- | --- | --- |
| Component docs / browser | https://ui.shadcn.com/docs/components | Look up a component's API, anatomy, and usage before building |
| Blocks (full page/section compositions) | https://ui.shadcn.com/blocks | Reference layout structure for dashboards, auth pages, settings, pricing — **structure only, restyle with GxG tokens, do not ship default shadcn zinc/new-york visuals** |
| CLI / registry install docs | https://ui.shadcn.com/docs/registry | `npx shadcn@latest add <component>` |
| Theming docs | https://ui.shadcn.com/docs/theming | How CSS variables map to components, for wiring GxG tokens in |

## Agent Workflow

1. Identify the concrete UI need ("user must pick a date", "user must confirm a destructive action", "show tabular data").
2. Check the table below for the matching primitive.
3. Install it: `npx shadcn@latest add <name>`.
4. Restyle using GxG tokens (`--color-*`, `--space-*`, `--radius-*` from `DESIGN.md` Section 11) — replace the default shadcn theme, don't keep it.
5. Only build a custom component from scratch if nothing below genuinely covers the need — and note why in a comment.

## Component Table

### Overlays & Navigation

| Need | shadcn component | GxG skinning notes |
| --- | --- | --- |
| Confirm/cancel dialog, destructive-action confirm | `dialog`, `alert-dialog` | Opaque white surface, `--radius-floating` (8px), `--shadow-floating`; never blur/translucent per DESIGN.md Section 6 |
| Side panel (filters, cart, detail view) | `sheet`, `drawer` | Same opaque-surface rule as dialog; `--space-8` internal padding |
| Small anchored menu/action list | `dropdown-menu`, `context-menu`, `menubar` | `--radius-floating`, `1px solid var(--color-border)`, item padding `--space-3`/`--space-4` |
| Anchored rich content (preview card, form) | `popover`, `hover-card` | Same floating-surface treatment as dialog |
| Top-level site/app navigation | `navigation-menu` | Pill-shaped active state per Buttons; underline uses `--color-ink` |
| Fuzzy search / command palette | `command` | Reserve for power-user or admin surfaces, not marketing pages |
| Hint on hover | `tooltip` | `--color-ink` bg, white text, `--radius-floating`, no shadow needed at this size |
| Path trail | `breadcrumb` | `14px` type, `--color-text-muted` separators |
| Page navigation | `pagination` | Reuse pill control language from Buttons/Tabs |

### Data Display

| Need | shadcn component | GxG skinning notes |
| --- | --- | --- |
| Tabular data (any real list of records) | `table`, `data-table` | Never lay out tabular data as stacked divs; `1px solid var(--color-border)` row dividers, no vertical grid lines |
| Content container | `card` | Already covered by `.feature-card` in DESIGN.md Section 5 — reuse that spec |
| Status/label chip | `badge` | Pill radius, `--space-2`/`4px 12px` padding per existing tag spec |
| User/entity image | `avatar` | Circular, fallback initials in `--color-surface-subtle` |
| Expand/collapse groups (FAQ, nested settings) | `accordion`, `collapsible` | Border-led like `.feature-card`, no shadow |
| Media rotation | `carousel` | Use for testimonials/logo sets instead of a hand-rolled slider |
| Charts/metrics visualization | `chart` | Use GxG accent spectrum for series color, never default chart-library palette |
| Loading placeholder | `skeleton` | `--color-surface-subtle` shimmer, matches final element's radius |
| Structural rule | `separator` | `1px solid var(--color-border)` |
| Fixed-ratio media frame | `aspect-ratio` | Pairs with Illustrations/Media Frames guidance |
| Empty state | `empty` | Centered icon + `--color-text-muted` copy + one pill CTA |
| Generic list row primitive | `item` | For any icon+label+meta row (notification, search result, file row) |
| Keyboard shortcut hint | `kbd` | Monospace, `--color-surface-subtle` well |

### Forms & Inputs

| Need | shadcn component | GxG skinning notes |
| --- | --- | --- |
| Free text | `input`, `textarea` | Underline-only style, exactly as DESIGN.md Section 5 Forms |
| Choose one from a short list | `select`, `native-select`, `radio-group` | Popover list uses floating-surface treatment; trigger uses input underline style |
| Choose one from a long/searchable list | `combobox` | Command-style filtered list inside a popover |
| Boolean toggle | `checkbox`, `switch` | `--color-ink` when checked/on, `1px solid var(--color-border-input)` when off |
| Numeric range | `slider` | Track `--color-border-input`, filled portion `--color-ink` |
| One-time code entry | `input-otp` | Each cell uses input underline style |
| Input with prefix/suffix (icon, unit, button) | `input-group`, `field` | Compose from the base input, don't rebuild input chrome |
| Field label/description/error wrapper | `label`, `field` | `14px` label above input, `--color-error` for validation text |
| Segmented single/multi choice | `toggle`, `toggle-group`, `button-group` | Pill group, selected segment gets `--color-ink` fill |
| Date selection | `calendar`, `date-picker` | Calendar grid in a floating-surface popover; trigger uses input underline style |

### Feedback

| Need | shadcn component | GxG skinning notes |
| --- | --- | --- |
| Inline warning/info/error banner | `alert` | Left-border accent in `--color-error` or `--color-ink`, no full-saturation fill unless it's a deliberate accent block |
| Transient notification | `sonner` (toast) | Floating-surface treatment, bottom or top-right, opaque |
| Determinate progress | `progress` | `--color-ink` fill on `--color-surface-subtle` track |
| Indeterminate loading | `spinner` | `--color-ink`, small, inline with text where possible |

### Layout Utilities

| Need | shadcn component | GxG skinning notes |
| --- | --- | --- |
| User-resizable split panes | `resizable` | Admin/dashboard surfaces only |
| Scrollable region with custom scrollbar | `scroll-area` | Use inside sidebars/side cards per Section 9 Article layout |
| App shell navigation rail | `sidebar` | Reuse `.feature-card` bordered-card language for any nested panels |
| Grouped horizontal switching | `tabs` | Already covered by Tabs And Tags in DESIGN.md Section 5 — reuse that spec |
| Long-form text rendering | `typography` | Apply the Heading/Body scale from DESIGN.md Section 3 |

## Don't

- Don't build a modal, dropdown, or popover as a hand-rolled `position: fixed`/`position: absolute` div with custom open/close JS — use `dialog`/`sheet`/`popover`/`dropdown-menu`.
- Don't lay out tabular data as stacked flex rows of divs — use `table`/`data-table`.
- Don't build a custom multi-select or searchable-select widget — use `combobox`.
- Don't ship a screen where every interactive element is a `<button>` and every piece of content is a `<p>` — if the need matches a row in the tables above, use that primitive.
- Don't keep shadcn's default zinc/new-york theme — every installed component must be restyled with GxG tokens (colors, radius, spacing, `Inter Tight`) before it ships.
- Don't copy a `ui.shadcn.com/blocks` composition's visuals verbatim — copy its structure/interaction pattern, restyle fully.
