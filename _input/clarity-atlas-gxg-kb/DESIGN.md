# Clarity Atlas x GxG Knowledge Base

- `design-name`: `clarity-atlas-gxg-kb`
- `artifact`: `index.html`
- `status`: interface variant
- `language`: Russian
- `scenario`: read-only browser for Hermes-collected GxG knowledge entities

## Applied Direction

This variant applies the visual system in `../../../GxG_style/DESIGN.md` to the
entity model described by the published GxG KB object specification.

- GxG expression: `Inter Tight`, white canvas, near-black text, fine bordered
  cards, pill controls, broad spacing, and the ordered five-color signature.
- The external KB instruction supplies the data model only; its dark visual
  reference is intentionally not applied.
- Read-only entity flow: dynamic schema filters, entity list, Markdown detail,
  source metadata, taxonomy, relations, similar entries, and version history.
- Types, taxonomy axes and taxonomy terms are loaded from REST endpoints rather
  than encoded as navigation categories.

## Included States

- Entity catalog with search, type/status/taxonomy/date/confidence filters and
  URL-persisted filter state.
- Entity detail at `#entity/ID`, rendering sanitized Markdown body content.
- Metadata, source URL, confidence, structured data, graph relations, related
  entries, and version-history dialog.
- Loading, empty, filtered-empty, access denied, rate-limit and network-error
  states.
- Responsive layout with a mobile filter drawer.

## Data Connection

The standalone HTML reads Supabase REST public views. Provide a browser-safe
anonymous key before the application script, or set an equivalent proxy base:

```html
<script>
  window.GXG_KB_CONFIG = {
    anonKey: "SUPABASE_ANON_KEY",
    apiBase: "https://yojcyedwlgbperliefkd.supabase.co/rest/v1/"
  };
</script>
```

Do not use a service-role key in the browser.
