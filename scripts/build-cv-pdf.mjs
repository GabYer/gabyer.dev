// Generates public/cv/cv-{ru,kz,en}.pdf from the /cv page (print CSS).
// The phone number is never stored in the repo or on the web pages:
// pass it via env CV_PHONE and it is injected into the PDFs only.
//
//   python3 -m http.server 8765 -d public &
//   npm i --no-save puppeteer
//   CV_PHONE="+7 ..." node scripts/build-cv-pdf.mjs
import puppeteer from 'puppeteer';

const BASE = process.env.CV_BASE || 'http://127.0.0.1:8765';
const PHONE = (process.env.CV_PHONE || '').trim();
const LABEL = { ru: 'Телефон', kz: 'Телефон', en: 'Phone' };

const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
try {
  for (const lang of ['ru', 'kz', 'en']) {
    const page = await browser.newPage();
    await page.goto(`${BASE}/cv/?lang=${lang}`, { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 800));
    if (PHONE) {
      await page.evaluate((phone, label) => {
        const shown = phone.replace(/ /g, ' '), tel = 'tel:' + phone.replace(/[^\d+]/g, '');
        document.querySelectorAll('.js-ph').forEach(e => { e.innerHTML = ` · <a href="${tel}">${shown}</a>`; });
        const dl = document.querySelector('.contacts');
        if (dl) {
          const d = document.createElement('div');
          d.innerHTML = `<dt>${label}</dt><dd><a href="${tel}">${shown}</a></dd>`;
          dl.insertBefore(d, dl.children[1]);
        }
      }, PHONE, LABEL[lang]);
    } else console.warn(`[${lang}] CV_PHONE is not set: the PDF will have no phone`);
    const out = `public/cv/cv-${lang}.pdf`;
    await page.pdf({ path: out, format: 'A4', printBackground: true });
    console.log('written', out);
    await page.close();
  }
} finally {
  await browser.close();
}
