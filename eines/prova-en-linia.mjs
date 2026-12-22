
import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.PW_EXECUTABLE });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
const errors = [];
const externes = [];
p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
p.on('pageerror', (e) => errors.push(String(e)));
p.on('request', (r) => { const u = r.url(); if (!u.startsWith('https://112books.github.io/')) externes.push(u); });
await p.goto('https://112books.github.io/rellotge-laboratori/', { waitUntil: 'load' });
await p.waitForTimeout(1500);
const info = await p.evaluate(() => ({
  titol: document.title,
  pantalla: document.getElementById('pantalla-temps').textContent,
  presets: document.querySelectorAll('.fitxa').length,
  quimica: document.querySelectorAll('.quimica').length,
  enllacos: Array.from(document.querySelectorAll('#aplicacio a')).map((a) => a.getAttribute('href')),
  ample: document.body.scrollWidth + '/' + window.innerWidth,
  sw: !!(navigator.serviceWorker && navigator.serviceWorker.controller)
}));
// el service worker ha de servir la pagina sense xarxa
await ctx.setOffline(true);
await p.reload({ waitUntil: 'load' });
const offline = await p.textContent('#pantalla-temps');
console.log(JSON.stringify({ info, errors, externes, offline }, null, 1));
await b.close();
