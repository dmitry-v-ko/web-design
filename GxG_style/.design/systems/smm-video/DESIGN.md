# GxG / SMM Video

Mobile-first social content system for short video covers, motion titles, carousels and campaign stills. It extends the parent GxG system in `../../../DESIGN.md`; the original palette, logo and `Inter Tight` remain canonical.

## Principle

Design for the phone-sized preview, not for the 1080 px editor canvas.

Each frame has two text modes only:

1. **Signal** — one key statement, immediately readable on a phone.
2. **Texture** — tiny metadata that may become unreadable after scaling and works as rhythm, density and authorship.

Avoid the middle. A frame filled with several equally readable text blocks has no hierarchy.

## Formats

| Format | Native size | Primary use | Working safe zone |
| --- | ---: | --- | --- |
| Vertical | `1080 × 1920` | Reels, Shorts, Stories | `96px` sides, `250px` top, `340px` bottom |
| Portrait | `1080 × 1350` | Feed portrait, carousel | `96px` sides, `96px` top, `120px` bottom |
| Square | `1080 × 1080` | Feed square, cover | `96px` all sides |
| Landscape | `1920 × 1080` | YouTube, LinkedIn, presentation video | `128px` sides, `96px` top/bottom |

Safe zones are conservative production defaults. Re-check them against the final platform UI when controls, captions or paid-placement labels are added.

## Typography

Use `Inter Tight` from the parent system. Uppercase is preferred for the main signal because its rectangular silhouette holds up in compressed previews.

| Role | Vertical / portrait / square | Landscape | Rule |
| --- | ---: | ---: | --- |
| Impact | `160–228px / 0.82–0.9` | `150–190px / 0.84–0.9` | 2–5 words, weight `700` |
| Support | `54–80px / 0.95` | `48–72px / 0.95` | One short clause only |
| Utility | `28–36px / 1.05` | `26–34px / 1.05` | CTA or episode label |
| Micro | `14–22px / 1.15` | `14–20px / 1.15` | Decorative metadata; may be illegible in-feed |

### Contrast rule

- Aim for at least an `8:1` size ratio between Impact and Micro.
- Never use more than two Impact sizes in one frame.
- Break lines by meaning, not by available width.
- Keep key text away from active video detail; if overlap is required, place it on a solid color field.
- Micro text may repeat, rotate or form rails. It must not carry required meaning.

## Composition

### Signal block

- Occupies `45–72%` of the usable frame.
- Left alignment is the default; centered type is reserved for a single word or number.
- Tight tracking: `-0.055em` to `-0.035em`.
- Use hard line breaks and visible cropping to create pressure.

### Video window

- Treat footage as one decisive geometric field: circle, rounded rectangle or edge crop.
- Use one accent around or behind the footage, not a multi-color gradient.
- Keep faces, products and proof points inside the safe zone.

### Micro rails

- Use one or two edges for timecode, campaign ID, topic, location or repeated brand language.
- `0.16–0.24em` tracking, uppercase, medium weight.
- Texture can intentionally disappear at thumbnail scale.

### CTA

- Optional; one action only.
- Use a black or white pill with `28–36px` type and at least `72px` height.
- Keep it separate from the signal block.

## Color

Base frames are `#030712` or `#FFFFFF`. Use one dominant accent per frame:

- Pink `#FF14B1` — provocation, culture, creator energy.
- Violet `#C04DFF` — imagination, transition, AI.
- Blue `#0062FF` — systems, product, technology.
- Aqua `#24E0FF` — speed, freshness, automation.
- Yellow `#E2E603` — metrics, proof, alerts.

The five-color spectrum is reserved for the GxG logo underline. Do not turn it into a generic gradient background.

## Motion

- Build every scene around one readable state before adding animation.
- Signal enters in 8–14 frames with a masked rise or hard cut.
- Micro rails may drift slowly; they never compete with the headline.
- Video windows can scale between `0.96` and `1.00`; avoid constant zooming.
- Use opacity and transforms only. Respect reduced-motion delivery where applicable.
- Hold the final readable state for at least one second.

## Adaptation Order

Do not scale one composition mechanically into every ratio.

1. Preserve the exact message and hierarchy.
2. Re-break the Impact lines for the new width.
3. Reposition the video field.
4. Rebuild the micro rails.
5. Verify the frame at `25%` size or on a phone.

## Acceptance Check

- The main phrase is understood in under one second at phone width.
- No required text uses the Micro role.
- The native canvas matches one of the four approved sizes exactly.
- Key content stays inside its format safe zone.
- One dominant accent leads the composition.
- The GxG logo is unchanged.
- The frame still works as a static poster with motion removed.

