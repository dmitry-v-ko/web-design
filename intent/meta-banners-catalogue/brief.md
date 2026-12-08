# Brief: Meta banner design exploration (template as a catalogue)

## Goal

One draft pull request, not merged, on branch `design/meta-banners-catalogue` that holds a design-skills document naming 5 different design-thinking methods, 5 ad versions (one per method) rendered as PNGs for 3 Russian sample ads in 4 formats, one comparison sheet per format, a version-to-skill map, and a separate commit that rewrites the generator's instructions so the composing agent treats the 8 text blocks plus `brand` as an optional catalogue and builds a clear hierarchy.

## Why

Owner feedback on the design merged as PR #3 (`0827d93`): no clear main and secondary message, too many elements, font sizes too close together. Root cause: the composing model treats the sample config (all 8 blocks plus brand) as the design instead of as a catalogue of elements that may appear. Quality bar: premium, high-class, minimalist, excellent typography, few elements, generous whitespace.

## Out of scope

- Merging anything, and choosing the winning version (the owner picks).
- Fixing a chosen version into `generator.js` layout code (happens only after the owner picks).
- Any change to the input format: config JSON schema, the 8 block names, `brand`, `sizes.json`.
- Uploading to Meta, network font loading, secrets.

## Critical parts

None. No auth, money, personal data, deletion or exposure.

## Defaults chosen

| Default | Why |
| --- | --- |
| 3 sample ads, Russian copy, 3 different products or services; the ceramics sample may be one of them | Request says 2-3; 3 tests hierarchy on more than one kind of message. |
| Each sample config fills at least 6 of the 8 blocks plus `brand` | Each version must show that it chooses and drops elements, not that the input was already short. |
| Landscape format for the comparison = `landscape-wide` 1200x628; rendering `landscape` 1080x566 too is allowed but optional | Team lead's default; comparison needs exactly the four named formats. |
| Element limit: at most 4 visible elements per rendered ad, counting each of the 8 blocks and `brand` | Request: "default at most 3-4 elements". |
| Type-scale contrast: the largest text (headline) has a font size at least 3x the next-largest visible text | Request: "headline much larger than the rest"; 3x makes "much" checkable. |
| Stories safe zone: every visible element box inside 14% top, 35% bottom, 6% sides of 1080x1920 (x 64.8–1015.2, y 268.8–1248) | Values from the request and `sizes.json`. |
| Other formats: every visible element box inside the canvas | Existing generator rule; the exploration must not regress it. |
| One comparison sheet per format (4 PNGs): 5 version columns x 3 ad rows, each column labelled with version id and skill name | "All 5 versions side by side per format". |
| Generator "instructions" = the agent-facing guide `tools/meta-banners/README.md` (and any instruction file it links to) | The README is where the composing agent reads how to use the tool; no other instruction file exists today. |
| `generator.js`, `generate.js`, `sizes.json`, `samples/config.json` stay byte-identical to `main` in this PR | Input format must not change, and layout is fixed into the generator only after the owner picks. |
| Concrete artifact paths are set by the design doc in `docs/design/`; criteria refer to them as "the skills document", "the version map", "the comparison sheets" | Another worker owns the design; the analyst does not fix file layout. |
| If a skill source (e.g. prompts library, a home repo) cannot be read, the skills document says so by name instead of skipping it silently | Inventory must be complete or honestly partial. |
