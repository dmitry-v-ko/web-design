# Acceptance criteria: meta-banners-catalogue

Notation: "version" = one of the 5 design versions; "ad" = one of the 3 sample ads; "format" = feed-square 1080x1080, feed-portrait 1080x1350, stories-reels 1080x1920, landscape-wide 1200x628. "Element" = a visible rendered `data-block` or `brand`. Paths are those named in the design doc under `docs/design/`.

## Step 1: design skills document

- AC-1 [test]: Given the branch, when the skills document is read, then it contains an inventory section naming every source: the two landing design skill sets, the knowledge base, GxG Skills Repo, Mastra ai/skills, the home repos and the prompts library, and for each one either the design skills found or an explicit "not accessible" note.
- AC-2 [test]: Given the skills document, when its chosen-skills section is parsed, then it lists exactly 5 distinct skills, each with its source location and a rationale of at most 80 words.
- AC-3 [manual]: Given the 5 chosen skills, when a reviewer reads them, then each is a design-thinking method or approach (not a visual style such as "Swiss" or "brutalist"), no two are the same method under different names, and each rationale ties the method to the owner's bar (premium, minimalist, strong typography, clear hierarchy).

## Step 2: versions, samples, renders

- AC-4 [test]: Given the branch, when the sample configs for the exploration are loaded, then there are exactly 3, each passes the unchanged generator's config validation, each has Russian `text` values, they advertise 3 different products or services, and each fills at least 6 of the 8 blocks plus `brand`.
- AC-5 [test]: Given the branch, when the rendered PNGs are listed, then for every combination of 5 versions x 3 ads x 4 formats exactly one PNG exists (60 files) whose name identifies version, ad and format, and whose pixel size equals the format size.
- AC-6 [test]: Given the version map, when it is parsed, then it maps each of the 5 version ids to exactly one of the 5 chosen skills from AC-2, one to one, and the PR description shows the same mapping.
- AC-7 [test]: Given any version, ad and format, when that ad is rendered in a browser and the elements are counted, then at most 4 elements are visible and at least 1 of the provided blocks is dropped.
- AC-8 [test]: Given any version, ad and format, when computed font sizes of the visible elements are compared, then the largest is at least 3 times the second largest.
- AC-9 [test]: Given any version and ad in stories-reels 1080x1920, when every visible element's bounding box is measured, then all boxes lie within x 64.8–1015.2 and y 268.8–1248.
- AC-10 [test]: Given any version, ad and format, when visible elements are measured, then every box lies inside the canvas, no two element boxes intersect, and no element's text is clipped (scroll size not larger than client size).
- AC-11 [test]: Given an exploration sample whose text cannot fit a version's layout, when that version is rendered, then the render fails with a non-zero exit and names the block, and no PNG for that ad is written.
- AC-12 [test]: Given the branch, when the comparison sheets are listed, then there is one PNG per format (4 files), each containing the 5 versions side by side for all 3 ads, labelled with version id and skill name.
- AC-13 [manual]: Given each comparison sheet at 25% zoom, when the owner looks at each ad, then the one main message is identifiable at a glance in every version, the secondary message is clearly subordinate, and labels are legible.
- AC-14 [manual]: Given the comparison sheets, when the owner judges each version, then it reads as premium minimalist design with generous whitespace and refined type pairing; versions look meaningfully different from each other, not 5 variants of one layout; the owner names a preferred version or asks for changes.

## Step 3: generator instructions

- AC-15 [test]: Given the git history of the branch, when commits are inspected, then exactly one commit changes the generator's agent-facing instructions, and that commit touches only instruction documents (no PNG, no code, no sample config).
- AC-16 [test]: Given the updated instructions in `tools/meta-banners/README.md`, when they are read, then they state that the 8 blocks plus `brand` are an optional catalogue, not a template; require choosing one main message and one secondary before choosing blocks; set a default of at most 4 elements; require the headline at least 3 times the next text size; and restate the stories safe zone 14% top, 35% bottom, 6% sides.
- AC-17 [manual]: Given only the updated instructions and one of the sample configs, when a fresh agent is asked to compose an ad, then it picks a main message, drops blocks and produces at most 4 elements without being told so in the prompt.

## Limits and delivery

- AC-18 [test]: Given the branch compared with `main`, when `git diff main -- tools/meta-banners/generator.js tools/meta-banners/generate.js tools/meta-banners/sizes.json tools/meta-banners/samples/config.json` runs, then the output is empty.
- AC-19 [test]: Given the branch, when `npm test` runs in `tools/meta-banners`, then all existing tests pass.
- AC-20 [scan]: Given the branch diff against `main`, when a secret scanner runs, then it finds no secrets.
- AC-21 [test]: Given the pull request, when `gh pr view <n> --json state,isDraft,mergedAt,headRefName` runs, then state is OPEN, isDraft is true, mergedAt is null and headRefName is `design/meta-banners-catalogue`.
