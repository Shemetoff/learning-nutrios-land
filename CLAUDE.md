# NutriOS — лендинг
Главный файл для агентов по текущему проекту.

Одностраничный адаптивный лендинг NutriOS (Personal Nutrition OS) — wellness-помощника для планирования
меню, ориентировочного учёта калорий/КБЖУ и списка покупок. Продукт на этапе раннего доступа.
Весь интерфейс — на русском. Источник требований: `nutrios-landing-spec.md` (читать перед изменениями).

## Стек
- Vite 8 + React 19, чистый JavaScript (JSX), ES-модули.
- Обычный CSS с токенами в custom properties; без UI-библиотек и CSS-фреймворков.
- Шрифт Onest, self-hosted через `@fontsource-variable/onest`.
- ESLint 10 (flat config): `@eslint/js`, `react-hooks`, `react-refresh`.

## Команды
- `npm install` — установка зависимостей.
- `npm run dev` — dev-сервер (http://localhost:5173).
- `npm run build` — production-сборка в `dist/`.
- `npm run preview` — просмотр сборки.
- `npm run lint` — ESLint. Тестов в проекте нет; проверка = `lint` + `build` + ручной просмотр в браузере
  (desktop и 320 px).

## Структура
```text
src/
  main.jsx, App.jsx        точка входа и порядок 12 секций
  config/siteConfig.js     чтение VITE_* переменных, primaryCtaHref
  data/landingContent.js   все тексты, якоря (sectionIds), навигация
  data/demoData.js         данные демо: weekMenu, shoppingList, sumMacros/getDayTotals
  components/layout/       Header, Footer, Container, Section
  components/ui/           Button, Card, Badge, Accordion, Icon (inline SVG)
  components/landing/      секции *Section.jsx и превью (WeeklyMenu, NutritionDiary, ShoppingList, MacroSummaryCard)
  styles/                  tokens.css → global.css → landing.css
public/                    favicon.svg
```

## Конфигурация
Все переменные необязательны, шаблон — `.env.example`: `VITE_APP_URL`, `VITE_WAITLIST_ENDPOINT`,
`VITE_WAITLIST_URL`, `VITE_CONTACT_EMAIL`, `VITE_PRIVACY_URL`, `VITE_TERMS_URL`.
Без endpoint форма не показывается (fallback: внешняя ссылка → mailto → текст «скоро откроется»).
`.env` не коммитить.

## Правила кода
- Тексты и данные — только в `src/data/`, не в JSX. Повторяющиеся блоки рендерить из массивов.
- Цвета, отступы, радиусы, шрифты — через токены из `tokens.css`; новых «магических» значений избегать.
- CSS: BEM-подобные классы (`block__elem`, модификатор `block--mod`, состояние `is-open`/`is-active`).
- Компоненты — функции с default export, файлы `.jsx`, импорты с явным расширением.
- Стиль: 2 пробела, одинарные кавычки, точки с запятой, trailing commas.
- Комментарии — только для неочевидных ограничений.
- Доступность (WCAG 2.2 AA): семантические теги, одна `h1`, видимый focus, `aria-*` у вкладок/аккордеона/меню,
  ошибки формы через `aria-describedby`, статус — `aria-live`, учитывать `prefers-reduced-motion`.
- Русская типографика: «ёлочки», длинное тире, неразрывный пробел (`\u00a0`) после коротких предлогов.
- После изменений: `npm run lint && npm run build`, проверить 320 px без горизонтального скролла.

## Чего не делать
- Не выдумывать логотип, отзывы, метрики, интеграции и функции продукта; неподтверждённое — «планируется».
- Не писать медицинские обещания: «контролирует диабет», «снижает сахар», «лечит», «гарантированно похудеть»,
  «точно рассчитывает КБЖУ». КБЖУ — всегда «ориентировочно». Safety-текст не удалять и не противоречить ему.
- Не показывать фиктивный успех формы; успех — только при ответе 2xx. Не собирать данные о здоровье.
- Не подавать демо как персональные рекомендации; метка «Демонстрация интерфейса» обязательна.
- Не добавлять аналитику, трекеры, pop-up, autoplay, таймеры дефицита.
- Не использовать кликабельные `div`, медицинскую символику, фото «до/после».
- Не коммитить `.env`, `dist/`, `node_modules/`, секреты и реальные endpoint-ключи.
