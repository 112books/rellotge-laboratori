
import { chromium } from 'playwright';
import { join } from 'node:path';

const ARREL = process.cwd();
const DESTI = join(ARREL, 'docs', 'captures');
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

await p.goto('file://' + join(ARREL, 'dist', 'rellotge-laboratori.html'));
await p.waitForTimeout(300);
await p.screenshot({ path: join(DESTI, '01-rellotge-laboratori.png') });

// Captura amb el panell de control horari
await p.evaluate(() => document.getElementById('titol-control').scrollIntoView({ block: 'start' }));
await p.waitForTimeout(200);
await p.screenshot({ path: join(DESTI, '02-control-horari.png') });

// Captura dels ajustos (llum, quimica i donacions)
await p.evaluate(() => window.scrollTo(0, 0));
await p.click('#boto-ajustos');
await p.waitForTimeout(250);
await p.screenshot({ path: join(DESTI, '03-ajustos.png') });
await p.evaluate(() => { document.getElementById('ajustos-quimica').scrollIntoView({ block: 'center' }); });
await p.waitForTimeout(200);
await p.screenshot({ path: join(DESTI, '04-ajustos-quimica-donacions.png') });

// Captura del rellotge en marxa, en un mobil petit
const p2 = await ctx.newPage();
await p2.setViewportSize({ width: 375, height: 667 });
await p2.goto('file://' + join(ARREL, 'dist', 'rellotge-laboratori.html'));
await p2.click('[data-preset="revelat-rc"]');
await p2.click('#boto-inici');
await p2.waitForTimeout(1200);
await p2.screenshot({ path: join(DESTI, '05-en-marxa.png') });

await b.close();
console.log('captures fetes');
