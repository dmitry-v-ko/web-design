# Five method-driven Meta ad versions

Owner-pick exploration; no winning layout is installed in the production generator.
The briefs are in [the design skills document](../../../docs/design/meta-banner-design-skills.md).
The authoritative version-to-skill mapping is [versions.json](versions.json); the
message and subtraction decisions are in [decisions.md](decisions.md).

From `tools/meta-banners`, after `npm ci`:

```sh
node explore/render.js
node explore/sheets.js
npm test
```

`render.js` renders the three `samples/*.json` inputs through five `layouts/`
modules and four formats from the unchanged `sizes.json`. It reuses the unchanged
`prepareConfig`, escapes copy as literal HTML, waits for installed fonts, fits
every element inside its usable area, and rejects overlap or scroll overflow.
All 60 screenshots are prepared before any output is written. A disk error during
the write phase can still leave partial output, as with the original generator.

One input / one method, useful for checking rejection:

```sh
node explore/render.js explore/samples/ceramics.json /tmp/meta-explore M1
```

The optional arguments are `input.json output-directory version-id`. With no
arguments, output is `explore/out/`, independent of the working directory.
The selectors use only existing block names. These exploration palettes and
fonts are deliberately owned by each layout, overriding input styling without
adding any input fields. Header copy is never truncated or rewritten in code.

`out/M<1–5>-<ceramics|lighting|retreat>-<format>.png` are full-size PNGs.
`out/compare-<format>.png` are four sheets with five labelled columns and three
product rows, built from those exact PNG bytes. Tiles are 540 pixels wide;
column labels use the full skill names from `versions.json`. Each sheet must
stay below 6 MB. View the sheets at 25%, then open an individual PNG at 100%
for the secondary copy and glyph spacing.

The new `test/explore.test.js` is picked up by the existing test glob. Its AC
numbers refer to `intent/meta-banners-catalogue/criteria.md`, not earlier tasks.
It covers sample validation, all 60 DOM geometries, font ratios, safe zones,
PNG inventory/dimensions, sheet content/labels, literal text, named overflow
failure, unchanged production files and the separate instruction commit.
AC-20 is a separate `gitleaks git --log-opts='origin/main..HEAD' .` scan from the
repo root. Git checks use root-relative paths from the repository root and
`origin/main`, the PR's GitHub base. Refresh it with `git fetch origin main`
before verification: the local `main` in the primary worktree may be stale
and must not be moved behind that worktree's back. AC-21 is a read-only GitHub
check after opening the draft PR.

Defaults: solid colour only; installed Georgia + Arial (M1/M3), Arial alone
(M2/M4/M5); no images, network fonts, packages or config fields added. The
exploration fit floor is 75% to preserve readable text; longer copy fails with
its block name rather than becoming arbitrarily small. Geometry tests work
with font fallbacks, but exact glyphs and wraps depend on local fonts. Committed
PNGs were rendered on macOS with Georgia and Arial installed.

Human review remains AC-3, AC-13, AC-14 and AC-17. The owner still chooses a
version; no merge or production layout change is part of this exploration.
