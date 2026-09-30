# Playbook: UI Kit для Claude

> Что должен содержать UI kit, чтобы Claude мог эффективно строить по нему сайты и лендинги.

---

## Зачем нужен Claude-ориентированный UI kit

Figma-UI kit — это визуальные компоненты для дизайнера.  
Claude-UI kit — это **текстовый design spec**, который Claude читает как инструкцию.

Claude не видит картинок. Он читает токены, правила и паттерны, и генерирует HTML/CSS точно и консистентно — но только если spec написан без двусмысленности.

**Три принципа хорошего Claude UI kit:**
1. **Точность** — конкретные hex, px, em. Никакого "примерно синего".
2. **Контекст** — когда и где использовать каждый элемент.
3. **Запреты** — что явно нельзя, не менее важно, чем что можно.

---

## 7 слоёв UI kit

### Слой 1: Идентичность (Identity)

Первый и самый важный слой. Это "character brief" — один абзац, который объясняет Claude характер бренда.

**Что должно быть:**
- Визуальная философия (1–3 предложения)
- Атмосфера и настроение (прилагательные: spacious / dense / editorial / playful)
- Целевая аудитория и тон
- Визуальные ориентиры (на что похоже: "как Stripe, но теплее")
- Принципы дизайна (numbered list, 4–6 пунктов)

**Пример хорошего Identity-блока:**
```
Spacious, high-contrast B2B marketing system. White canvas, near-black
oversized headings, cool gray supporting copy, thin borders, pill controls.
Communicates clarity and scale through compressed typography and whitespace
rather than ornamental complexity. Color appears in deliberate sectional
blocks — intentional, not scattered.
```

**Что не надо:**
- Не включай историю компании
- Не включай миссию/ценности (это для маркетинга, не для UI)
- Не пиши абстракций ("мы стремимся к красоте")

---

### Слой 2: Токены (Design Tokens)

Атомарные переменные системы. Claude использует их как CSS переменные и как правила принятия решений.

#### 2.1 Цвета

Минимально необходимые группы:

| Группа | Назначение |
|--------|-----------|
| Нейтральная шкала | Фоны, тексты, бордеры (не менее 6 ступеней) |
| Акценты / Бренд | 1–5 цветов с чёткими ролями |
| Функциональные | error, success, warning, focus |
| Surface pairings | Какой текст на каком фоне |

**Требования к описанию цвета:**
```
| Токен | Hex | Роль | Когда использовать |
```

Каждый цвет должен иметь **роль** (не просто "серый") и **правило применения**.

**Обязательные правила:**
- Какой цвет для основного CTA
- Какой цвет для body copy
- Как работают акценты (можно ли миксовать? в каком порядке?)
- Что делать с текстом на цветных фонах (проверка контраста)

#### 2.2 Типографика

```
| Стиль | Desktop | Mobile | Вес | Tracking | Когда |
```

**Что должно быть в каждой записи:**
- Font family (с fallback)
- Размер и line-height (px/px или px/ratio)
- Font weight
- Letter-spacing (em или px)
- Назначение (hero H1, section H2, body copy, caption...)
- Мобильные значения

**Дополнительно:**
- Правила для типографики на цветных фонах
- Что не менять (не вводить второй шрифт)
- OpenType features если используются

#### 2.3 Отступы (Spacing Scale)

Минимум 8–10 ступеней на основе 4px или 8px grid.

```
| Токен | Значение | Типичное применение |
```

Обязательно указать:
- Внутренние отступы карточек (padding)
- Расстояние между секциями страницы
- Размер колонок и gutters

#### 2.4 Скругления (Border Radius)

| Токен | Значение | Применение |
|-------|---------|-----------|
| radius-sm | 4–8px | Inputs, compact elements |
| radius-card | 12–24px | Cards, panels |
| radius-pill | 100–9999px | Buttons, tags |

Должно быть явно написано: что бывает pill, что бывает card-radius, что остаётся острым.

#### 2.5 Тени (Shadows / Elevation)

Минимум 3 уровня:
- Flat (нет тени) — для статичных блоков
- Border (1px solid) — карточки
- Floating (box-shadow) — оверлеи, модалки

Для каждого: точный CSS value.

#### 2.6 Движение (Motion)

| Паттерн | Значение | Применение |
|---------|---------|-----------|
| Button hover | opacity 0.6, 0.2s | Все интерактивные контролы |
| Card hover | border-color, 0.15s | Карточки |
| Scroll reveal | не применяется | — |

Обязательно: `prefers-reduced-motion` правило.

---

### Слой 3: Компоненты (Components)

#### Атомы (нельзя разобрать на части)

**Кнопка (Button)**

Для каждого варианта:
```
Вариант | Фон | Текст | Бордер | Padding | Высота | Применение
```

Обязательные варианты:
- Primary (главное действие)
- Secondary / Outline (второстепенное)
- Ghost / Text (минимальный вес)
- Disabled state
- Small / Regular / Large размеры

CSS-сниппет обязателен — Claude генерирует с него.

**Input**

```
Element | Style
Idle | border value, radius, padding, typography
Focus | border/outline change
Error | color change, error message style
Placeholder | color
```

**Badge / Tag**

Размер, цвет, radius, typography.  
Варианты: статусные (success/error), категориальные, информационные.

**Иконка**

Какая библиотека, какой размер, цвет (всегда currentColor?).

#### Молекулы (состоят из атомов)

**Card**

```css
/* Обязательный CSS-сниппет */
.card {
  padding: Xpx;
  border: 1px solid VAR;
  border-radius: VAR;
  background: VAR;
  box-shadow: VAR or none;
}
/* Hover state */
/* Accent variant */
```

Варианты: default, hover, accent-colored, featured.

**Navigation / Header**

- Desktop layout (логотип + nav links + CTA)
- Mobile layout (что скрывается, что остаётся)
- Sticky behavior
- Высота (desktop/mobile)

**Form**

Как компонуются label + input + helper text + error.  
Ширина полей. Расстояние между полями.

**Tab / Filter**

Idle, selected, hover states.  
Геометрия, spacing между табами.

---

### Слой 4: Секции страницы (Page Sections)

Это "recipes" — готовые паттерны крупных блоков.

**Hero Section**
```
Структура: eyebrow | headline | subline | CTA(s) | media?
Фон: white / accent / dark?
Headline: какой heading level, какой цвет
Muted phrase: есть или нет, какой цвет
CTA: размер, вариант
Support copy: размер, цвет
Max-width для текстового контента
```

**Feature Grid**
```
Колонки: 3 desktop / 2 tablet / 1 mobile
Card style: border-only / shadow / accent
Иконки: да/нет
Accent variants: можно ли делать цветные карточки
```

**Testimonial / Social Proof**
```
Layout: single / carousel / grid
Avatar: size, shape
Quote style
Attribution: name + role + company
```

**Pricing**
```
Columns: сколько тарифов
Highlighted tier: как выделяется
Feature list: стиль чекмарков
CTA per card
```

**Metrics / Stats**
```
Layout: горизонтальный ряд / grid
Число: размер, вес
Label: размер, цвет
Accent: можно ли цветной фон
```

**CTA Section (Conversion)**
```
Background: dark / accent / white
Headline size
Subline
Button variant
Centered или asymmetric
```

**Logo Bar / Trust Strip**
```
Grayscale или brand colors?
Layout: marquee / static grid
Dividers: есть/нет
```

**Footer**
```
Columns: sitemap structure
Legal line
Logo: position
Social links: да/нет
Background: dark / white / subtle
```

---

### Слой 5: Паттерны страниц (Page Patterns)

Claude должен знать, в каком порядке компонуются секции.

**Landing Page (SaaS)**
```
1. Header — sticky, логотип + nav + CTA
2. Hero — белый, oversized headline, 2 CTA
3. Logo Bar — серые логотипы клиентов
4. Features — 3 колонки, border cards
5. How It Works — numbered steps / tabbed
6. Testimonials — 2–3 цитаты
7. Pricing — 3 тарифа
8. CTA Band — dark/accent, call to action
9. Footer
```

**Product Marketing Page**
```
1. Header
2. Hero (product screenshot в fold)
3. Feature Callouts (3–4 блока text+visual)
4. Deep Feature Sections (alternating left/right)
5. Social Proof
6. CTA
7. Footer
```

**Documentation / KB**
```
1. Header (compact, search prominent)
2. Sidebar — nav tree
3. Content — reading column
4. Right rail — TOC
5. Footer (minimal)
```

Для каждого паттерна: порядок секций + правила цветовой пульсации (когда используется цветной фон).

---

### Слой 6: Правила (Rules)

Самый важный слой для консистентности. Разбит на Do / Don't.

**Формат:**
```
❌ Не делай X — потому что Y
✅ Вместо этого делай Z
```

**Обязательные Do's:**
- Какой шрифт использовать (только один или несколько)
- Как работать с акцентными цветами
- Как сохранять whitespace
- Контраст текста на цветных фонах

**Обязательные Don'ts:**
- Что нельзя вводить (градиенты? тени? второй шрифт?)
- Как не переиспользовать акценты бездумно
- Что нельзя делать на мобильном

---

### Слой 7: Быстрый справочник (Quick Reference)

**CSS Token Starter** — готовый блок переменных:

```css
:root {
  /* Colors */
  --color-bg: #FFFFFF;
  --color-ink: #030712;
  /* ... все токены ... */
  
  /* Typography */
  --font-sans: "Inter Tight", sans-serif;
  
  /* Spacing */
  --space-4: 16px;
  /* ... */
  
  /* Radius */
  --radius-card: 20px;
  --radius-pill: 100px;
}
```

**Quick Lookup Table:**

```
| Нужно | Используй |
| Canvas | #FFFFFF |
| Primary CTA | #030712 fill, white text |
| Body copy color | #374151 |
| ...  | ... |
```

**Agent Prompt** — один абзац, который можно вставить в начало промпта:

```
Generate a [Brand] interface using [font], [visual atmosphere].
Use [color] as canvas, [color] as primary ink, [color] for body copy.
Keep controls [shape], [size]. Use accent colors [rule].
```

---

## Требования к формату

### Структура файла

```markdown
# [Brand] Design System

## Source And Authority
(откуда взято, что является каноническим)

## 1. Visual Theme And Atmosphere
## 2. Color Palette And Roles
## 3. Typography Rules  
## 4. Layout And Spacing
## 5. Components
## 6. Depth And Elevation
## 7. Motion And Interaction
## 8. Responsive Behavior
## 9. Page Composition Patterns
## 10. Do's And Don'ts
## 11. Implementation Token Starter
## 12. Agent Prompt Guide
```

### Правила написания

1. **Таблицы вместо prose** — Claude лучше читает таблицы, чем абзацы для технических значений.
2. **CSS-сниппеты** — для каждого компонента обязателен готовый CSS.
3. **Отсутствие ambiguity** — "тёмный" — это `#030712`, не "почти чёрный".
4. **Явные исключения** — если правило имеет исключение, написать его рядом.
5. **Responsive values** — для каждого типографического значения должны быть desktop и mobile.
6. **Surface pairings** — явно указать, какой фон + какой текст.
7. **Negative rules** — запреты не менее важны, чем разрешения.

### Длина и детализация

- **Identity** — 200–400 слов
- **Color** — полная таблица (все токены), правила, surface pairings
- **Typography** — полная шкала (heading + body), mobile values, специальные правила
- **Components** — CSS для каждого компонента + все варианты
- **Patterns** — numbered list секций + color rules
- **Agent Prompt** — 1–3 абзаца, плотно упакованных

### Чего избегать

- Не пиши "примерно" или "около" — только точные значения
- Не используй слова "minimal", "clean", "modern" без конкретизации — это ничего не значит для Claude
- Не оставляй токены без объяснения их роли
- Не описывай компоненты без CSS-примера
- Не пропускай mobile breakpoints

---

## Чеклист готового UI kit

### Токены
- [ ] Нейтральная шкала (6+ ступеней)
- [ ] Акцентные цвета с ролями
- [ ] Функциональные цвета (error, success)
- [ ] Surface pairings (фон → текст)
- [ ] Типографическая шкала (desktop + mobile)
- [ ] Spacing scale (8+ ступеней)
- [ ] Border radius scale
- [ ] Shadow / elevation levels
- [ ] Motion tokens

### Компоненты
- [ ] Button (primary, secondary, ghost, disabled)
- [ ] Input (idle, focus, error)
- [ ] Card (default, hover, accent)
- [ ] Badge / Tag
- [ ] Navigation header (desktop + mobile)
- [ ] Form (label + input + error)

### Секции
- [ ] Hero
- [ ] Feature grid (2–3 cols)
- [ ] CTA band
- [ ] Footer

### Паттерны
- [ ] Landing page order
- [ ] Color rhythm (когда цветные секции)

### Правила
- [ ] Do's (минимум 5)
- [ ] Don'ts (минимум 5)

### Быстрый справочник
- [ ] CSS :root tokens
- [ ] Quick lookup table
- [ ] Agent prompt (1 абзац)

---

## Пример: эталонная структура одного компонента

```markdown
### Button

All primary controls use pill geometry and centered content.

| Variant | Fill | Text | Border | Padding | Height | Use |
|---------|------|------|--------|---------|--------|-----|
| Primary large | #030712 | #FFFFFF | none | 24px 48px | 79px | Main conversion CTA |
| Outline large | transparent | #030712 | 1px solid #030712 | 24px 48px | 79px | Alternate CTA |
| Primary regular | #030712 | #FFFFFF | none | 16px 20px | 58px | Standard action |
| Outline small | transparent | #030712 | 1px solid #030712 | 12px 20px | 50px | Header action |

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 100px;
  font: 600 16px/24px "Inter Tight", sans-serif;
  letter-spacing: 0.02em;
  transition: opacity 0.2s;
  cursor: pointer;
  white-space: nowrap;
}
.btn-primary {
  background: #030712;
  color: #FFFFFF;
  border: none;
  padding: 16px 20px;
}
.btn-outline {
  background: transparent;
  color: #030712;
  border: 1px solid #030712;
  padding: 16px 20px;
}
.btn:hover { opacity: 0.6; }
.btn:disabled { opacity: 0.3; pointer-events: none; }
```

**Rules:**
- Always pill-shaped (`border-radius: 100px`)
- On accent-colored backgrounds: use black pill where readable, white/inverse when needed
- Never use rounded-rectangle buttons — this breaks brand identity
```

---

*Этот playbook — живой документ. Обновляй по мере того, как Claude генерирует и ты видишь, чего не хватает.*
