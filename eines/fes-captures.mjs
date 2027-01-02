
import { chromium } from 'playwright';
import { join } from 'node:path';

const ARREL = process.cwd();
const DESTI = join(ARREL, 'docs', 'captures');
const APP = 'file://' + join(ARREL, 'dist', 'rellotge-laboratori.html');
const b = await chromium.launch({ executablePath: process.env.PW_EXECUTABLE });
const ctx = await b.newContext({ viewport: { width: 430, height: 900 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();

// Estat de mostra: una mica de registre i de consum de quimica
await p.addInitScript(() => {
  const ara = Date.now();
  localStorage.setItem('rellotge-laboratori-ajustos', JSON.stringify({ llum: 80, volum: 60, tic: 'finals' }));
  localStorage.setItem('rellotge-laboratori-control', JSON.stringify({
    quimica: {
      revelador: { usos: 12, segons: 720, des: ara - 3 * 86400000, limit: 100 },
      atur: { usos: 12, segons: 360, des: ara - 3 * 86400000, limit: 60 },
      fixador: { usos: 9, segons: 2700, des: ara - 3 * 86400000, limit: 40 }
    },
    registre: [
      { t: ara - 3600000, nom: 'Rentat RC', segons: 300, quimica: null },
      { t: ara - 3900000, nom: 'Fixat', segons: 300, quimica: 'fixador' },
      { t: ara - 4000000, nom: 'Bany d\u2019atur', segons: 30, quimica: 'atur' },
      { t: ara - 4100000, nom: 'Revelat RC', segons: 60, quimica: 'revelador' }
    ]
  }));
});

await p.goto(APP);
await p.waitForTimeout(300);
await p.screenshot({ path: join(DESTI, '01-rellotge-laboratori.png') });

// Captura amb el panell de control horari
await p.evaluate(() => document.getElementById('titol-control').scrollIntoView({ block: 'start' }));
await p.waitForTimeout(200);
await p.screenshot({ path: join(DESTI, '02-control-horari.png') });

// Captura dels ajustos (llum i quimica). El bloc de donacions s'amaga
// perque el numero de Bizum no surti a cap captura publicada.
await p.evaluate(() => window.scrollTo(0, 0));
await p.click('#boto-ajustos');
await p.waitForTimeout(250);
await p.screenshot({ path: join(DESTI, '03-ajustos.png') });
await p.evaluate(() => {
  const d = document.getElementById('bloc-donacions');
  if (d) { d.style.display = 'none'; }
  document.getElementById('ajustos-quimica').scrollIntoView({ block: 'center' });
});
await p.waitForTimeout(200);
await p.screenshot({ path: join(DESTI, '04-ajustos-quimica.png') });

// Captura del rellotge en marxa, en un mobil petit
const p2 = await ctx.newPage();
await p2.setViewportSize({ width: 375, height: 667 });
await p2.goto(APP);
await p2.click('[data-preset="revelat-rc"]');
await p2.click('#boto-inici');
await p2.waitForTimeout(1200);
await p2.screenshot({ path: join(DESTI, '05-en-marxa.png') });

// Portada: vista de tauleta apaisada (4:3) amb una vora generica, sense
// marca ni botons. 1024x768 a 1,5x dins d'un marc de 36 px = 1644x1260.
const ctxT = await b.newContext({ viewport: { width: 1024, height: 768 }, deviceScaleFactor: 1.5 });
const pt = await ctxT.newPage();
await pt.goto(APP);
await pt.waitForTimeout(400);
const pantalla = await pt.screenshot();

const ctxM = await b.newContext({ viewport: { width: 1096, height: 840 }, deviceScaleFactor: 1.5 });
const pm = await ctxM.newPage();
await pm.setContent(
  '<!doctype html><html><head><style>' +
  'html,body{margin:0;padding:0;background:transparent;}' +
  '.marc{width:1096px;height:840px;box-sizing:border-box;padding:36px;' +
  'background:#161616;border-radius:26px;}' +
  '.pantalla{display:block;width:1024px;height:768px;border-radius:8px;}' +
  '</style></head><body><div class="marc">' +
  '<img class="pantalla" src="data:image/png;base64,' + pantalla.toString('base64') + '">' +
  '</div></body></html>'
);
await pm.waitForTimeout(200);
await pm.screenshot({ path: join(DESTI, '01-rellotge-laboratori-tableta.png'), omitBackground: true });

await b.close();
console.log('captures fetes');
