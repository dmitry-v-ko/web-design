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

## Конфиг

```json
{
  "name": "launch",
  "background": "#192b28",
  "brand": "FORMA / STUDIO",
  "colors": { "text": "#f4efdf", "accent": "#d8ef9b", "header": "#ffffff" },
  "fonts": { "text": "Arial, sans-serif", "header": "Georgia, serif" },
  "text": {
    "header": "Время создавать.",
    "subheader": "Ваша первая чашка из глины.",
    "body": "Материалы и обжиг включены.",
    "highlight": "Суббота · 18:00",
    "badge": "МАСТЕР-КЛАСС",
    "cta-text": "Выберите свой вечер →",
    "caption": "Можно без опыта.",
    "disclaimer": "Учебный пример. Нужна предварительная запись."
  }
}
```

`background` обязателен: CSS-цвет (`#ff0000`, `rgb(255, 0, 0)`, `navy`) или локальный файл PNG/JPEG/WebP/GIF/AVIF. Относительный путь считается от JSON, абсолютный тоже допустим. Изображение масштабируется по центру с `cover`: без полос, с обрезкой краёв. Битый или отсутствующий файл вызывает ошибку. URL и SVG не поддерживаются; для предсказуемого результата используйте статичное изображение. Прозрачность компонуется на белом фоне.

`text` — обязательный объект, в том числе пустой. Все значения — строки, HTML показывается буквально. Блоки необязательны и появляются только при наличии ключа. `name` по умолчанию — имя JSON без расширения; допустимы буквы, цифры, дефис и подчёркивание. `brand` — необязательная строка над блоками, не отдельный `data-block`.

`colors.text` задаёт общий цвет, `colors.accent` — цвет `highlight`; ключи восьми блоков задают индивидуальный цвет. `fonts.text` — общее семейство; ключи блоков переопределяют его. По умолчанию белый текст и Arial/sans-serif. Шрифты должны быть установлены на машине: загрузки из сети нет, при отсутствии семейства Chromium использует fallback. Подбирайте контраст цвета текста и своего фона.

## Layout tokens and composition

`generator.js` exports one `tokens` object for every format: `unit = 1/80`, `spacing = [1, 2, 4, 8]`, `type = [1.5, 2, 3, 8, 12]`, `grid = { columns: 6, gutter: 2 }`. The initial unit is `u = max(12, min(width, height) / 80)` px, exposed as `--u` on `#content`. Six equal columns span the usable area; gutters and row gaps are `2u`, CTA padding is `1u`. Type sizes are `1.5u` for brand, badge, caption and disclaimer; `2u` for body and CTA; `3u` for subheader and highlight; `12u` for square/vertical headlines and `8u` for landscape headlines. Headline leading is 1.02 and tracking −0.045em. At the sample sizes, `u` is 13.5 px in square/vertical formats and 12 px in landscape: headlines are 162/96 px and disclaimers 20.25/18 px.

Brand and badge share the top rail; the disclaimer anchors the bottom. Square and safe-zone stories use a full-width headline and paired support/action rows. Portrait gives the supporting copy its own full-width rows. Landscape puts the headline and highlight in the left three columns, with supporting copy and the outlined CTA pill in the right three. Flexible headline rows carry the negative space; grid cells stretch to their row boundaries, so box bounds include that deliberate space. All text stays left-aligned except the right-aligned badge and centered CTA. The pill uses the configured text colour for its outline, preserving colour overrides on any user background.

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
