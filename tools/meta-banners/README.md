# Генератор баннеров Meta

Один JSON → HTML в памяти → headless Chromium → PNG и JPEG каждого размера из `sizes.json`. Без ИИ, сервера, редактора и загрузки в Meta. Фон предоставляет пользователь. Требуется Node.js 22+.

## Установка и запуск

Из корня репозитория:

```sh
cd tools/meta-banners
npm install
npm test
cd ../..
node tools/meta-banners/generate.js tools/meta-banners/samples/config.json
```

`npm install` устанавливает единственную прямую зависимость — Playwright — и Chromium через postinstall. На Linux при отсутствии системных библиотек выполните `npx playwright install --with-deps chromium` из папки инструмента. Для воспроизводимой установки можно использовать `npm ci`.

Результат: `_output/meta-banners/studio-<sizeId>.png` и `.jpg`, всего 10 файлов. Выходная папка отсчитывается от текущей рабочей директории; запускайте команду из корня, как выше. JPEG quality = 95, deviceScaleFactor = 1. HTML не сохраняется как лишний выходной файл; его возвращает `buildHtml` в `generator.js`.

Повторный запуск заменяет только файлы с тем же `name` и `sizeId`, посторонние файлы остаются. Ошибка JSON, текста, фона или переполнение макета завершают команду с ненулевым кодом до записи результата. Ошибка диска во время записи может оставить часть файлов.

## Composing an ad: message first

The eight text blocks plus `brand` are an **optional catalogue**, not a template
to fill or a layout to reproduce. `samples/config.json` is a complete input
reference; it is not a recommended ad composition.

Before choosing blocks, write **one main message** and **one secondary message**
in plain language. The main message is what a viewer should remember at a glance;
the secondary supplies one proof, useful detail or reason to believe it. Then
choose only blocks that serve those messages and drop the rest. Omit unused
keys from the composed JSON. Do not add new fields for this reasoning: put the
two messages and the keep/drop decisions in the accompanying design note.

Default to **at most 4 visible elements**, counting `brand` as an element.
Three is often enough. `header` carries the main message; choose one of
`highlight`, `subheader`, `body` or `caption` for the secondary. Add brand or
CTA only when it earns its place. Never fill badge, caption, body or disclaimer
just because the catalogue offers them. Preserve genuinely required legal
conditions; if they exceed the budget, revisit the composition instead of
shrinking or hiding them.

The headline must be **at least 3 times the next text size** in the final
render, preferably more. Use a few clear sizes, refined type pairing, generous
whitespace and a single focal point. Do not compensate for too much copy with
decorative containers or near-equal font sizes. Inspect every output at 25%
for the main message, and at 100% for secondary copy, spacing and clipping.
For Stories/Reels keep every text and brand box inside **14% top, 35% bottom,
6% sides** of the canvas (1080×1920: x 64.8–1015.2, y 268.8–1248).

Example decision: main = “I can make something beautiful myself”; secondary =
“My first ceramic object takes two hours”. Keep header, body and CTA,
plus the studio brand; omit the five other text blocks. The JSON below shows
that selection using the existing input format.

The current shared-grid implementation is not the required design. Compare
the [five method-driven versions](explore/README.md) and their
[version-to-skill map](explore/versions.json). The final layout will be fixed
in the generator **after the owner picks a version**. Until then, the unchanged
production renderer draws supplied blocks literally; it does not choose the
message, subtract blocks or enforce this composition guidance for the agent.
In particular, check the 3:1 ratio in landscape: the current all-block grid
can put a secondary block too close to the headline size.

## Конфиг

```json
{
  "name": "launch",
  "background": "#192b28",
  "brand": "FORMA / STUDIO",
  "colors": { "text": "#f4efdf", "accent": "#d8ef9b", "header": "#ffffff" },
  "fonts": { "text": "Arial, sans-serif", "header": "Georgia, serif" },
  "text": {
    "header": "Красота своими руками.",
    "body": "Первая керамика за 2 часа",
    "cta-text": "Выбрать занятие →"
  }
}
```

`background` обязателен: CSS-цвет (`#ff0000`, `rgb(255, 0, 0)`, `navy`) или локальный файл PNG/JPEG/WebP/GIF/AVIF. Относительный путь считается от JSON, абсолютный тоже допустим. Изображение масштабируется по центру с `cover`: без полос, с обрезкой краёв. Битый или отсутствующий файл вызывает ошибку. URL и SVG не поддерживаются; для предсказуемого результата используйте статичное изображение. Прозрачность компонуется на белом фоне.

`text` — обязательный объект, в том числе пустой. Все значения — строки, HTML показывается буквально. Блоки необязательны и появляются только при наличии ключа. `name` по умолчанию — имя JSON без расширения; допустимы буквы, цифры, дефис и подчёркивание. `brand` — необязательная строка над блоками, не отдельный `data-block`.

`colors.text` задаёт общий цвет, `colors.accent` — цвет `highlight`; ключи восьми блоков задают индивидуальный цвет. `fonts.text` — общее семейство; ключи блоков переопределяют его. По умолчанию белый текст и Arial/sans-serif. Шрифты должны быть установлены на машине: загрузки из сети нет, при отсутствии семейства Chromium использует fallback. Подбирайте контраст цвета текста и своего фона.

## Current renderer implementation

`generator.js` exports the current `tokens` object (`unit`, `spacing`, `type`,
`grid`) and `buildHtml`/`renderPage`. Those implementation details are useful
for debugging the existing CLI, not instructions to keep every row, rail,
badge or CTA container. The exploratory layouts are separate modules and use
the same config validation and format registry. No input keys or production
layout code change during the owner-pick phase.

## Имена текстовых блоков

Имена взяты из разделов «Стили внутри креатива» и 04 локального `meta-ad-style-playbook.html`. Принимается только точное написание lowercase-kebab; `Header` и `Header / Display` отклоняются. Каждый блок имеет `data-block="имя"`.

| Ключ | Назначение внутри изображения |
| --- | --- |
| `header` | Главный крупный заголовок |
| `subheader` | Подзаголовок, пояснение пользы |
| `body` | Основной текст и детали |
| `highlight` | Цена, выгода или заметный акцент |
| `badge` | Короткая метка |
| `cta-text` | Нарисованный призыв к действию |
| `caption` | Подпись или субтитры |
| `disclaimer` | Условия и ограничения |

`Primary Text`, `Headline`, `Description`, `CTA Button` — поля рекламного кабинета Meta. Они не рисуются и отклоняются с ошибкой как внутри `text`, так и на верхнем уровне. `Headline` ≠ `header`; `CTA Button` кликабельна в интерфейсе Meta, а `cta-text` — только текст изображения.

## Размеры и официальные источники

Проверено **2 декабря 2026 года**. Единственный источник размеров для кода — `sizes.json`. Пять экспортов ниже сохранены по техническому заданию; они не объявляются исчерпывающим списком форматов или актуальными рекомендуемыми разрешениями всех плейсментов Meta.

| ID | Экспорт, px | Ratio | Основание и актуальное отличие |
| --- | --- | --- | --- |
| `feed-square` | 1080 × 1080 | 1:1 | [Ads Guide: Feed placements][feed-range] допускает 1:1, сейчас рекомендует 1440 × 1440 |
| `feed-portrait` | 1080 × 1350 | 4:5 | [Ads Guide: Facebook Feed][feed] сейчас рекомендует 1440 × 1800, минимум 600 × 750 |
| `stories-reels` | 1080 × 1920 | 9:16 | [Stories][stories] и [Reels][reels] сейчас рекомендуют 1440 × 2560, минимальная ширина 500 |
| `landscape-wide` | 1200 × 628 | ≈1.91:1 | [Ads Guide: диапазон 1.91:1–4:5][feed-range]; точное разрешение — совместимый пресет ТЗ, не новая рекомендация Meta |
| `landscape` | 1080 × 566 | ≈1.91:1 | Тот же [официальный диапазон][feed-range]; округлённый пресет ТЗ, не рекомендация для всех плейсментов |

Общий каталог: [Meta Ads Guide](https://www.facebook.com/business/ads-guide). Не переносите технические требования одного плейсмента на другой; перед рекламной кампанией проверьте превью целевого плейсмента в Ads Manager.

### Safe zone

В доступных официальных [Instagram Stories][stories] и [Instagram Reels][reels] страницах указаны отступы для ключевого контента: **14% сверху, 35% снизу, 6% с каждой стороны**. Поэтому исходные 20% снизу заменены на 35% в `sizes.json`; это более строгая зона, которая также соблюдает исходный тестовый предел 20%. Для 1080 × 1920 текст лежит между y=268.8 и y=1248, x=64.8 и x=1015.2. Фон заполняет весь холст.

Дополнительный первичный источник: [Meta Business Help — About text overlays and safe zones](https://www.facebook.com/business/help/980593475366490?id=1240182842783684), на который ссылается Ads Guide Reels. **Ограничение проверки ссылок:** Help Center и часть общих www.facebook.com URL при автоматическом открытии возвращали login/temporary block; их содержимое не удалось независимо прочитать. Числа выше проверены по открывшимся официальным страницам Ads Guide на поддомене business-auth.facebook.com, а не по сторонним пересказам. Для проверки Help Center может понадобиться вход в Meta.

У остальных форматов технический отступ 5.5% меньшей стороны — решение этого генератора, не официальная safe zone Meta. Для длинного текста размер шрифта и интервалы уменьшаются вместе через `--u` (шаг ×0.95, минимум 3 px), сохраняя пропорции токенов; слова переносятся, текст не обрезается. Поля холста и safe zone при этом не уменьшаются. Если текст всё равно не помещается, команда требует его сократить до записи любых файлов. Длинные дисклеймеры могут стать мелкими: проверяйте читаемость готового PNG; минимум 18 px гарантирован тестом для исходного sample config, а не для произвольно длинного текста.

## Проверка и образцы

`npm test` проверяет AC-1–AC-13, AC-15 и AC-16: реальные запуски CLI, PNG/JPEG-заголовки, пиксели, DOM, computed styles, длинный текст, safe zone и сохранность посторонних файлов. Тесты работают в отдельном временном каталоге, не меняют пользовательский `_output`. AC-14 проверяется чтением этого README и открытием источников; ограничение доступа описано выше.

В `samples/` лежит один PNG на каждый размер и единый `config.json`, использованный для всех пяти. Генерация без ИИ, на сплошном фоне. Установленные шрифты могут менять переносы между ОС.

The redesign tests in `test/redesign.test.js` cover its AC-4–AC-14: both documented configs through the CLI, shared tokens, computed type/spacing/grid edges, hierarchy, CTA, composition coverage, all blocks including brand, long copy, safe bounds and atomic rejection of excessive text. The original tests retain their original criterion IDs; only their vertical-stack assertion becomes pairwise non-intersection to allow two columns.

To refresh the committed samples and comparison, run from the repository root:

```sh
node tools/meta-banners/generate.js tools/meta-banners/samples/config.json
cp _output/meta-banners/studio-*.png tools/meta-banners/samples/
node tools/meta-banners/build-compare.js
```

`samples/compare.png` shows all five formats at native resolution, old (`ab71182`) on the left and new on the right, labelled by size id. The comparison script uses the existing Playwright dependency and requires that Git revision locally. Inspect it at 25% zoom for headline/action hierarchy, rail alignment, and the composition of each ratio; visual preference remains a human review.

[feed]: https://business-auth.facebook.com/business/ads-guide/update/image/facebook-feed
[feed-range]: https://business-auth.facebook.com/business/ads-guide/update/image/facebook-video-feeds/outcome-engagement/pixel
[stories]: https://business-auth.facebook.com/business/ads-guide/update/image/instagram-story/outcome-awareness
[reels]: https://business-auth.facebook.com/business/ads-guide/update/image/instagram-reels
