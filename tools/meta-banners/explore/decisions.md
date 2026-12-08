# Message and composition decisions

All sample products, brands, timings and claims are fictional demonstration
copy. The sample disclaimer is provenance, not a legal condition attached to
a real offer; it can be dropped from these design-only images. No price, health
claim or regulated offer is advertised. For a real campaign, required legal
copy takes priority over the element budget and requires a new composition.

The same input is used for every method. Each module selects existing blocks
deterministically; the unselected copy remains in the input. No per-version
text field, hidden image text, decorative label or extra UI element is added.
Main headlines are identical across methods to make structure comparable;
the support message, visible element set, alignment, scale and position differ.

## M1 — belief before and after

| Ad | Before belief, in the reader's voice | After belief / header | Shift device and secondary proof |
|---|---|---|---|
| ceramics | «Красивую керамику я могу только купить». | «Красота своими руками». | Counterexample: «Первая керамика за 2 часа». Making is accessible, not reserved for experts. |
| retreat | «Чтобы побыть в тишине, мне нужен долгий отпуск». | «Тишина совсем рядом». | Reframing distance: «Лесной дом в 60 минутах от города». A weekend is enough. |
| lighting | «Чтобы дом ощущался по-новому, мне нужен ремонт». | «Дом в новом свете». | Counterexample: «Один светильник. Три настроения». Change the light, not the whole room. |

All after-beliefs have at most six words. The proof answers the first
objection (time, distance, scale of change). The CTA provides the next step,
without turning the after-belief into an instruction. Header + highlight + CTA
is the entire kept set; brand and the other six blocks disappear. Centered
Georgia, a single dominant message, a quiet proof line and an isolated action.
Headline-to-proof ratio is 5.8:1 vertically and 4.67:1 horizontally before
uniform fit; it always remains at least 4:1.

## M2 — all nine catalogue decisions

Only **header, caption and brand** survive. These are awareness ads: the job is
to make the product and its promise memorable. The ad destination owns the
booking or shopping action and detailed offer terms. There is no implied
clickable control in this image. No merge is necessary: repeating the same
claim under another label would undo subtraction.

| Block | Ceramics input | Lighting input | Retreat input | Decision |
|---|---|---|---|---|
| brand | ФОРМА / КЕРАМИКА | ЛУЧ / СВЕТ ДЛЯ ДОМА | ТИШЬ / ЛЕСНОЙ ДОМ | **Keep** — who and what |
| header | Красота своими руками. | Дом в новом свете. | Тишина совсем рядом. | **Keep** — main promise |
| subheader | Ваша первая чашка из глины | Один светильник меняет настроение | Выходные в доме среди сосен | Remove — repeats the promise/category |
| body | Керамика. Материалы и обжиг включены. | Светильники. Тёплый свет каждый вечер. | Лесной дом. Только вы и сосны. | Disclose — destination detail |
| highlight | Первая керамика за 2 часа | Один светильник. Три настроения. | Лесной дом в 60 минутах от города | Disclose — destination proof |
| badge | Мастерская керамики | Светильники для дома | Загородный отдых | Remove — brand already identifies category |
| cta-text | Выбрать занятие → | Найти свой свет → | Выбрать выходные → | Disclose — destination action |
| caption | Керамика для тех, кто никогда не пробовал. | Светильник, с которым хочется остаться дома. | Лесной дом в часе от вашего города. | **Keep** — one subordinate idea |
| disclaimer | Учебный пример. Запись на занятие заранее. | Учебный пример. Цвет может отличаться на экране. | Учебный пример. Даты по предварительному бронированию. | Disclose — demonstration provenance and destination details |

Two sizes only: 142/24 px (108/24 wide), uniformly scaled if needed. A quiet
brand in the top corner, a low left-anchored promise and a small caption.
The combined element boxes occupy less than half the canvas in every render,
so at least half is genuinely unoccupied even before subtracting glyph space.

## M3 — Design Read and dials

- Reading this as: Meta awareness ad for design-conscious first-time makers,
  with a calm, tactile language, leaning toward editorial typography.
- Reading this as: Meta awareness ad for home design buyers, with a considered,
  intimate language, leaning toward editorial typography.
- Reading this as: Meta awareness ad for city residents seeking a quiet weekend,
  with a calm, unhurried language, leaning toward editorial typography.

For all three: **DENSITY 2, VARIANCE 6, MOTION 1**. Three elements: header,
subheader, brand. No CTA because the read is awareness. The support is the
concrete product scene, not a second claim. Georgia italic anchors to the
right edge; Arial brand anchors to the opposite top corner. The large empty
left area is intentional. This differs from M1's symmetrical belief/proof
composition and M2's bottom-left subtraction.

## M4 — AIDA path

Attention = header; Interest + Desire = highlight; Action = CTA. Brand is
small and outside the three-step path. Every input's highlight combines a
concrete product with one reason to care. Vertical formats read top to bottom;
landscape uses three separated left-to-right columns. The CTA alone is rust
red. No border, button container, badge or other attention competitor.

The brief's approximate 1 : 0.35 : 0.25 is tightened to 1 : 0.28 : 0.20
vertically (150/42/30 px) and 1 : 0.304 : 0.239 wide (92/28/22 px), because
the hard 3:1 headline criterion takes precedence over the approximate 0.35.

## M5 — grid and scale

Six columns, six major rows, one outer module on each axis (canvas divided by
eight), expanded to the safe zone wherever that is stricter. All three
elements share the first column edge; headline occupies the lower grid region,
brand and body occupy the first two rows. Supporting line heights follow a
12 px baseline unit (36 px); display leading is 180 px, or 120 px wide.

One family, Arial: bold headline and brand, normal body. The perfect-fifth
type sequence is 24, 36, 54, 81, 121.5, 182.25 px. Only 24 and 182.25 are
used vertically (24 and 121.5 wide). Fit scales all sizes and leading together.
Warm stone and near-black keep the grid and scale visible without a decorative
accent. It is a structural method, not a claim that a local Swiss skill exists.
