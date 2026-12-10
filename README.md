# gabyer.dev

Personal site and CV of Gabdulla Yermekbayev (GabYer): https://gabyer.dev

Pure static HTML/CSS/JS, no framework and no build step. Everything that is served lives in `public/`.

## Pages

| URL | What it is |
| --- | --- |
| `/` | Home: hero with the blue bit, projects, about, the BIT philosophy, contacts |
| `/cv/` | CV: header with photo, snake timeline with a year odometer (education → career), side projects, skills with tech icons, contacts, PDF download |
| `/cv/sql/` | The same CV as a SQL client: object tree, editor, result grid and a tiny read-only SQL engine. Data is parsed live from `/cv/`, so the CV is edited in one place |
| `/cv/cv-{ru,kz,en}.pdf` | Generated PDF versions of the CV |

## Features

- **Languages RU / KZ / EN.** Pages are written in Russian. `public/lang.js` holds a dictionary `"RU text": ["EN", "KZ"]` and replaces text nodes and a few attributes before the page scripts run. The choice is kept in `localStorage` and in `?lang=`. A new or changed Russian string stays Russian until it is added to the dictionary.
- **Background** (`public/bg.js`): faint PCB traces with light pulses that leave a fading trail and branch like nerve impulses. Paused in background tabs, off with `prefers-reduced-motion`.
- **Animations:** two-way reveal on scroll, a random accent letter in headings, a flickering 8×6 bit grid, a pixel-mosaic photo on `/cv` (sharp on hover and in print).
- **SQL CV** (`/cv/sql/`): `SELECT … FROM … WHERE … ORDER BY … LIMIT`, `= ANY(array)`, `ILIKE`, `IS NULL`, `count(*)`, `\dt`, `\d table`, `EXPLAIN`. Themes are named after DBeaver, DataGrip, pgAdmin 4 and Oracle SQL Developer (inspired by them, not affiliated, no logos); open one directly with `?theme=light|dark|blue|classic`.
- **Easter egg** on the home page. Hint: it is not just a bit.
- **Privacy:** the email is assembled by JS at runtime. The phone number is never in the repo or on the web pages, only inside the generated PDFs.

## Structure

```
public/
  index.html        home page (inline CSS/JS)
  lang.js           i18n dictionary + language switcher
  bg.js             animated background
  icon.svg
  egg/              easter-egg frames (m1..m5.webp, optional hmm.mp3)
  cv/
    index.html      CV page
    sql/index.html  CV as a SQL client
    photo.webp, tg-qr.webp
    cv-ru.pdf, cv-kz.pdf, cv-en.pdf
scripts/
  build-cv-pdf.mjs  regenerates the CV PDFs
wrangler.jsonc      Cloudflare Workers static-assets config
```

## Run locally

```bash
python3 -m http.server 8000 -d public
# open http://localhost:8000
```

Use a local server, not `file://`: `/lang.js` and `/bg.js` are absolute paths, and `/cv/sql/` fetches `/cv/`.

## Regenerate the CV PDFs

After any change to the CV text:

```bash
python3 -m http.server 8765 -d public &
npm i --no-save puppeteer
CV_PHONE="+7 XXX XXX XX XX" node scripts/build-cv-pdf.mjs
```

The phone comes only from `CV_PHONE` and is written only into the PDFs. Commit the three PDFs.

## Deploy

Cloudflare Workers static assets (project `gabyer-dev`), Workers Builds from branch `main`, deploy command `npx wrangler deploy`, config in `wrangler.jsonc`. A push to `main` is live in about a minute. `www.gabyer.dev` redirects 301 to the apex domain.
