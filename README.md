# Product designer portfolio

Первая версия основы личного портфолио продуктового дизайнера: главная страница, адаптивное меню, три демонстрационных проекта, контактный CTA и лёгкие GSAP-анимации.

## Запуск

```bash
npm install
npm run dev
```

Проверки:

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

Инструкция по замене текстов, контактов, проектов, цветов и шрифтов находится в [`content/README.md`](content/README.md).

## Деплой в Cloudflare Workers

Проект собирается Vinext в Cloudflare Worker и статические ассеты; отдельный сервер, база данных и переменные окружения не требуются.

```bash
npm run deploy
```

Команда собирает проект и запускает `wrangler deploy`. При первом запуске выполните `npx wrangler login` и подтвердите доступ к нужному Cloudflare account. Wrangler опубликует Worker `ntrglcrn-portfolio` и выведет публичный URL `*.workers.dev`.
