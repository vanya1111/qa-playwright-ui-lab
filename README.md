# qa-playwright-ui-lab — складні сценарії UI (лабораторна № 7)

Тести Playwright для навчального стенду The Internet
(https://the-internet.herokuapp.com): форми, таблиці, діалоги, файли,
вкладки, фрейми, динамічний вміст.

## Запуск

```bash
npm install
npx playwright install chromium
npm test                 # усі тести
npm run report           # HTML-звіт
```

Якщо доступ до стенду обмежено, адресу локального стенду можна передати
змінною `BASE_URL`.

## Структура

```
playwright.config.ts          # Chromium, тайм-аути, trace, screenshot
tests/forms.spec.ts           # випадний список, прапорці, повзунок
tests/tables.spec.ts          # читання таблиці, сортування, сума
tests/dialogs.spec.ts         # alert, confirm, prompt
tests/files.spec.ts           # вивантаження та завантаження файлу
tests/windows-frames.spec.ts  # нова вкладка, фрейм-редактор
tests/dynamic.spec.ts         # динамічне завантаження без пауз
tests/nested-frames.spec.ts   # варіант 10: вкладені фрейми
tests/files/upload-sample.txt # файл для вивантаження
```

## Варіант 10

Сторінка `/nested_frames`: верхня секція містить три вкладені фрейми
(`frame-left`, `frame-middle`, `frame-right`), нижня – `frame-bottom`. Два тести:

1. тексти у вкладених фреймах верхньої секції: LEFT, MIDDLE, RIGHT;
2. текст нижнього фрейму (BOTTOM) і кількість фреймів верхньої секції (3).
