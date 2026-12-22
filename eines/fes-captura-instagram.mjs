
import { chromium } from 'playwright';
import { join } from 'node:path';

const ARREL = process.cwd();
const b = await chromium.launch({ executablePath: process.env.PW_EXECUTABLE });
const ctx = await b.newContext({ viewport: { width: 1080, height: 1200 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
await p.addInitScript(() => {
  const ara = Date.now();
  localStorage.setItem('rellotge-laboratori-ajustos', JSON.stringify({ llum: 92, volum: 60, tic: 'finals' }));
  localStorage.setItem('rellotge-laboratori-control', JSON.stringify({
    quimica: {
      revelador: { usos: 12, segons: 720, des: ara - 3 * 86400000, limit: 100 },
      atur: { usos: 12, segons: 360, des: ara - 3 * 86400000, limit: 60 },
      fixador: { usos: 9, segons: 2700, des: ara - 3 * 86400000, limit: 40 }
    },
    registre: []
  }));
});
await p.goto('file://' + join(ARREL, 'dist', 'rellotge-laboratori.html'));
await p.waitForTimeout(400);
await p.screenshot({ path: '/tmp/insta-app.png' });
await b.close();
console.log('captura feta');
