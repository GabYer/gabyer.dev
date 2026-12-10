# gabyer.dev

Персональный сайт-портфолио GabYer. Статика без сборки: `index.html` + `icon.svg`.

Локально: `python3 -m http.server 8000` → http://localhost:8000

## Деплой

GitHub Pages из ветки `main`, корень репо. Кастомный домен задан в `CNAME`, DNS в Cloudflare (DNS only):
- `A @` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `AAAA @` → 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
- `CNAME www` → gabyer.github.io
