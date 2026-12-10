# gabyer.dev

Персональный сайт-портфолио GabYer. Пока статика без сборки: всё, что отдаётся, лежит в `public/`.

- Локально: `python3 -m http.server 8000 -d public` → http://localhost:8000
- Деплой: Cloudflare Workers (static assets), Workers Builds из ветки `main`, команда `npx wrangler deploy`, конфиг `wrangler.jsonc`.
