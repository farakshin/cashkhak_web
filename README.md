# Сайт Кэшхака

Статический сайт приложения «Кэшхак», собранный на Astro по той же схеме, что и LinguaWeb:

- `src/pages/` — маршруты сайта;
- `src/components/` — общие шапка, подвал, мокап приложения и FAQ;
- `src/data/` — редактируемый контент на русском и английском;
- `src/styles/global.css` — единая адаптивная визуальная система;
- `public/` — статические файлы.

## Локальный запуск

```bash
cd web
npm install
npm run dev
```

Продакшен-сборка:

```bash
npm run build
npm run preview
```

Русская версия — корень сайта (`/`), английская — `/en/`. Доступны страницы `/faq.html`, `/support.html` и `/privacy.html` и их английские версии.

Для GitHub Pages проектный путь задаётся переменной `BASE_PATH`, например:

```bash
BASE_PATH=/cashkhak_web npm run build
```

Адрес сайта задаётся через `SITE_URL`. Адрес поддержки: `support@cashhack.ru`.

## GitHub Pages

После push в `main` workflow `.github/workflows/deploy.yml` собирает сайт и публикует результат в ветку `gh-pages`.
В настройках репозитория откройте **Settings → Pages** и выберите источник **Deploy from a branch**, ветку `gh-pages` и папку `/(root)`.
Основной сайт работает на https://cashhack.ru/. Для прежних ссылок сохраняется копия по адресу `https://farakshin.github.io/cashkhak_web/`.

## cashhack.ru

Один push в main собирает сайт дважды. Для cashhack.ru используется SITE_URL=https://cashhack.ru и пустой BASE_PATH. Ветка cashhack-dist содержит только готовую статику. Сервер самостоятельно получает обновления через HTTPS. Для GitHub Pages сохранены префикс /cashkhak_web и ссылки .html. Обе ветки публикации генерируются автоматически, изменения вносят в main.

На основном сайте Nginx сопоставляет /support, /faq, /privacy, /terms и их английские варианты с соответствующими файлами .html. Ссылки с .html также поддерживаются.
