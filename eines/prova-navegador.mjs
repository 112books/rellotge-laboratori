/* Prova automatica del Rellotge de laboratori (Playwright).
   Comprova: carrega sense errors, no desborda horitzontalment, els botons
   son prou grans, el compte enrere funciona, l'alarma es dispara, el
   registre i els comptadors de quimica s'omplen i la pagina funciona
   sense internet.

   Us:
     npx playwright@1.60.0 install chromium
     node eines/prova-navegador.mjs
*/

import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ARREL = dirname(dirname(fileURLToPath(import.meta.url)));
const TIPUS = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.png': 'image/png', '.md': 'text/plain' };

const servidor = createServer(async (req, res) => {
  const cami = req.url.split('?')[0];
  const fitxer = join(ARREL, cami === '/' ? 'index.html' : cami);
  try {
    const dades = await readFile(fitxer);
    res.writeHead(200, { 'content-type': TIPUS[extname(fitxer)] || 'application/octet-stream' });
    res.end(dades);
  } catch {
    res.writeHead(404); res.end('no trobat');
  }
});
await new Promise((r) => servidor.listen(0, '127.0.0.1', r));
const port = servidor.address().port;
const URL_BASE = `http://127.0.0.1:${port}/`;

const errors = [];
const problemes = [];
const comprova = (condicio, text) => {
  if (!condicio) { problemes.push(text); console.log('  FALLA: ' + text); }
  else { console.log('  ok: ' + text); }
};

/* Amb PW_EXECUTABLE es pot fer servir un Chromium ja instal·lat al sistema
   (util en entorns sense acces a la xarxa per baixar-lo). */
const opcions = process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {};
const navegador = await chromium.launch(opcions);
const context = await navegador.newContext({ viewport: { width: 375, height: 667 } });
const pagina = await context.newPage();
pagina.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
pagina.on('pageerror', (e) => errors.push(String(e)));

const peticions = [];
pagina.on('request', (r) => peticions.push(r.url()));

await pagina.clock.install();
await pagina.goto(URL_BASE, { waitUntil: 'load' });

console.log('1. Carrega');
comprova(errors.length === 0, 'sense errors de consola: ' + JSON.stringify(errors));
comprova((await pagina.textContent('#pantalla-temps')) === '01:00', 'arrenca amb el preset Revelat RC (01:00)');

console.log('2. Disposicio');
const ample = await pagina.evaluate(() => ({ scroll: document.body.scrollWidth, finestra: window.innerWidth }));
comprova(ample.scroll <= ample.finestra + 1, 'cap desbordament horitzontal (' + JSON.stringify(ample) + ')');
const botons = await pagina.evaluate(() => Array.from(document.querySelectorAll('button'))
  .filter((b) => b.offsetParent !== null)   /* nomes els visibles: els panells tancats no compten */
  .map((b) => {
  const r = b.getBoundingClientRect();
  return { text: (b.textContent || '').trim().slice(0, 18), w: Math.round(r.width), h: Math.round(r.height) };
}));
const petits = botons.filter((b) => b.w < 44 || b.h < 44);
comprova(petits.length === 0, 'tots els botons fan 44 px o mes: ' + JSON.stringify(petits.slice(0, 4)));
const inici = await pagina.locator('#boto-inici').boundingBox();
comprova(inici.y + inici.height < 667, 'el boto Inici es visible sense fer scroll');

console.log('3. Presets i temps a mida');
await pagina.click('[data-preset="fixat"]');
comprova((await pagina.textContent('#pantalla-temps')) === '05:00', 'preset Fixat = 05:00');
comprova((await pagina.textContent('#etiqueta-bany')) === 'Fixat', 'etiqueta del bany');
await pagina.click('#menys-minuts');
await pagina.click('#mes-segons');
comprova((await pagina.textContent('#pantalla-temps')) === '00:05', 'temps a mida = 00:05');

console.log('3b. Avís de mode avió');
await pagina.click('#boto-inici');
comprova(await pagina.isVisible('#avis-avio'), 'el recordatori de mode avió surt abans d\'engegar');
comprova((await pagina.textContent('#pantalla-temps')) === '00:05', 'el rellotge no compta fins que es tanca l\'avís');
await pagina.click('#boto-avis-engega');
comprova(!(await pagina.isVisible('#avis-avio')), 'el recordatori es tanca en acceptar-lo');

console.log('4. Compte enrere i alarma');
await pagina.clock.fastForward(2000);
const mig = await pagina.textContent('#pantalla-temps');
comprova(mig === '00:03' || mig === '00:04', 'el compte enrere baixa (' + mig + ')');
comprova((await pagina.textContent('#boto-inici')).toLowerCase().includes('atura'), 'el boto passa a Atura');
await pagina.clock.fastForward(4000);
comprova(await pagina.evaluate(() => document.body.className.includes('acabat')), 'alarma engegada en acabar');
const missatge = await pagina.textContent('#missatge-estat');
comprova(missatge === 'Temps acabat', 'missatge de final: ' + missatge);
comprova((await pagina.textContent('#pantalla-temps')) === '00:00', 'pantalla a 00:00');
await pagina.click('#boto-inici');
comprova(!(await pagina.evaluate(() => document.body.className.includes('acabat'))), 'el boto atura l\'alarma');
comprova((await pagina.textContent('#pantalla-temps')) === '00:05', 'torna a la durada inicial');

console.log('5. Registre i quimica');
await pagina.click('[data-preset="revelat-rc"]');
await pagina.click('#boto-inici');
await pagina.clock.fastForward(61000);
const quimica = await pagina.evaluate(() => {
  const t = document.querySelector('[data-quimica="revelador"] .quimica-usos');
  return t ? t.textContent : null;
});
comprova(quimica && quimica.indexOf('1 / 100') === 0, 'el comptador de revelador suma un us (límit de fabricant): ' + quimica);
const resum = await pagina.evaluate(() => {
  document.getElementById('boto-desplega-registre').click();
  return document.getElementById('resum-registre').textContent;
});
comprova(resum.includes('2'), 'el registre té les dues entrades: ' + resum);
const files = await pagina.evaluate(() => document.querySelectorAll('#llista-registre li').length);
comprova(files === 2, 'llista del registre amb 2 files (' + files + ')');
await pagina.click('#boto-inici');

console.log('6. Cicle complet');
await pagina.click('[data-cicle="cicle-rc"]');
comprova((await pagina.textContent('#etiqueta-bany')).includes('1/4'), 'cicle RC comenca al pas 1/4');
await pagina.click('#boto-inici');
await pagina.clock.fastForward(61000);
comprova((await pagina.textContent('#etiqueta-bany')).includes('2/4'), 'passa sol al bany seguent (2/4)');
const quimica2 = await pagina.evaluate(() => document.querySelector('[data-quimica="revelador"] .quimica-usos').textContent);
comprova(quimica2.indexOf('2 /') === 0, 'el revelador acumula el segon us: ' + quimica2);
await pagina.click('#boto-inici');
await pagina.click('#boto-reinicia');
comprova((await pagina.textContent('#etiqueta-bany')).includes('1/4'), 'Reinicia torna al primer pas');

console.log('7. Ajustos');
await pagina.click('#boto-ajustos');
comprova(await pagina.isVisible('#panell-ajustos'), 'panell d\'ajustos obert');
const abans = await pagina.evaluate(() => document.getElementById('vel').style.opacity);
await pagina.locator('#lliscador-llum').fill('20');
const despres = await pagina.evaluate(() => document.getElementById('vel').style.opacity);
comprova(Number(despres) > Number(abans), 'mes lluminositat = menys vela negra (' + abans + ' -> ' + despres + ')');
await pagina.click('#boto-tanca-ajustos');

console.log('7b. Límits de química i donacions');
await pagina.click('#boto-ajustos');
const camp = pagina.locator('#limit-revelador');
comprova(await camp.count() === 1, 'hi ha el camp per canviar el límit del revelador');
await camp.fill('25');
await camp.dispatchEvent('change');
const quimicaAmbLimit = await pagina.evaluate(() => document.querySelector('[data-quimica="revelador"] .quimica-usos').textContent);
comprova(quimicaAmbLimit.indexOf('/ 25') !== -1, 'el límit es pot editar (ara / 25): ' + quimicaAmbLimit);
await pagina.click('#boto-restaura-quimica');
const quimicaRestaurada = await pagina.evaluate(() => document.querySelector('[data-quimica="revelador"] .quimica-usos').textContent);
comprova(quimicaRestaurada.indexOf('/ 100') !== -1, 'Restaura torna al valor de fabricant: ' + quimicaRestaurada);
const donacions = await pagina.evaluate(() => document.querySelectorAll('#bloc-donacions .boto-donacio').length);
const avisBtn = await pagina.evaluate(() => document.querySelectorAll('[data-avis]').length);
comprova(avisBtn === 2, 'hi ha els dos botons de l\'avís de mode avió (' + avisBtn + ')');
await pagina.click('[data-avis="mai"]');
const avisActiu = await pagina.evaluate(() => {
  const b = document.querySelector('[data-avis="mai"]');
  return b ? b.className.indexOf('boto-opcio-actiu') !== -1 : false;
});
comprova(avisActiu, 'el botó de l\'avís queda marcat en triar-lo');
await pagina.click('[data-avis="sempre"]');
comprova(donacions >= 1, 'el bloc de donacions surt amb ' + donacions + ' via(es)');
const donacionsBloc = await pagina.evaluate(() => {
  const b = document.getElementById('bloc-donacions');
  const enllacos = Array.from(b.querySelectorAll('a')).map((a) => a.getAttribute('href'));
  return { text: b.textContent, enllacos: enllacos };
});
comprova(donacionsBloc.text.indexOf('687') === -1 && donacionsBloc.text.indexOf('836') === -1,
  'el telefon de Bizum no surt enlloc de l\'aplicacio');
comprova(donacionsBloc.enllacos.some((h) => h.indexOf('contacte') !== -1),
  'la donacio es demana per la pagina de contacte: ' + JSON.stringify(donacionsBloc.enllacos));
const enllacosExterns = await pagina.evaluate(() => Array.from(document.querySelectorAll('#aplicacio a')).map((a) => a.getAttribute('href')));
comprova(enllacosExterns.every((h) => h.indexOf('github.com') === -1),
  'cap enllaç a GitHub dins de l\'aplicació: ' + JSON.stringify(enllacosExterns));
await pagina.click('#boto-tanca-ajustos');

console.log('7c. Patrocinador principal (Gold)');
const patrocioBuit = await pagina.evaluate(() => ({
  bloc: document.getElementById('bloc-patrocinador').children.length,
  peu: document.getElementById('peu-patrocinador').className
}));
comprova(patrocioBuit.bloc === 0 && patrocioBuit.peu.indexOf('amagat') !== -1,
  'sense patrocinador no surt res: ' + JSON.stringify(patrocioBuit));
/* Amb el service worker pel mig, page.route no veu la peticio: per aixo
   aquesta prova va en un context propi amb els service workers bloquats. */
const context4 = await navegador.newContext({ viewport: { width: 375, height: 667 }, serviceWorkers: 'block' });
const p4 = await context4.newPage();
const errors4 = [];
p4.on('pageerror', (e) => errors4.push(String(e)));
await p4.route('**/patrocinador.js', (ruta) => ruta.fulfill({
  contentType: 'text/javascript',
  body: 'var PATROCINADOR = {' +
    'nom: "ADOX Fotowerke",' +
    'url: "https://www.adox.de/",' +
    'text: "Quimica i paper de cambra fosca.",' +
    'productes: [{ nom: "ADOX Adonal", nota: "revelador 1+50", url: "https://www.adox.de/adonal" }]' +
    '};'
}));
await p4.goto(URL_BASE, { waitUntil: 'load' });
const peuPatro = await p4.evaluate(() => {
  const p = document.getElementById('peu-patrocinador');
  const a = p.querySelector('a');
  return { text: p.textContent, href: a ? a.getAttribute('href') : null, amagat: p.className.indexOf('amagat') !== -1 };
});
comprova(peuPatro.text.indexOf('Amb el suport de') === 0 && peuPatro.href === 'https://www.adox.de/' && !peuPatro.amagat,
  'la linia del peu surt amb el seu enllac: ' + JSON.stringify(peuPatro));
await p4.click('#boto-ajustos');
const panellPatro = await p4.evaluate(() => Array.from(document.querySelectorAll('#bloc-patrocinador .boto-patrocinador'))
  .map((b) => ({ href: b.getAttribute('href'), text: b.textContent, h: Math.round(b.getBoundingClientRect().height) })));
comprova(panellPatro.length === 2 && panellPatro[1].href === 'https://www.adox.de/adonal',
  'el panell mostra el patrocinador i la recomanacio de producte: ' + JSON.stringify(panellPatro));
comprova(panellPatro.every((b) => b.h >= 44), 'els enllacos del patrocinador fan 44 px o mes');
comprova(errors4.length === 0, 'sense errors amb patrocinador: ' + JSON.stringify(errors4));
await context4.close();

console.log('8. Sense internet');
const externes = peticions.filter((u) => !u.startsWith(URL_BASE) && !u.startsWith('data:') && !u.startsWith('blob:'));
comprova(externes.length === 0, 'cap peticio a internet: ' + JSON.stringify(externes));
await context.setOffline(true);
try {
  await pagina.reload({ waitUntil: 'load' });
  const text = await pagina.textContent('#pantalla-temps');
  comprova(/^\d\d:\d\d$/.test(text), 'recarrega sense internet (' + text + ')');
} catch (e) {
  problemes.push('no ha pogut recarregar sense internet: ' + e.message);
  console.log('  FALLA: recarrega sense internet');
}
await context.setOffline(false);

console.log('8b. Dreceres (#atur)');
const p3 = await context.newPage();
await p3.goto(URL_BASE + 'index.html#atur', { waitUntil: 'load' });
const ambDrecera = await p3.textContent('#pantalla-temps');
comprova(ambDrecera === '00:30', 'la drecera #atur arrenca amb 00:30 (' + ambDrecera + ')');
comprova((await p3.textContent('#etiqueta-bany')).indexOf('atur') !== -1, 'la drecera posa el nom del bany');
await p3.close();

await context.close();

console.log('9. Versio d\'un sol fitxer');
const context2 = await navegador.newContext({ viewport: { width: 320, height: 568 } });
const p2 = await context2.newPage();
const peticions2 = [];
p2.on('pageerror', (e) => errors.push('dist: ' + String(e)));
p2.on('request', (r) => peticions2.push(r.url()));
await p2.goto('file://' + join(ARREL, 'dist', 'rellotge-laboratori.html'), { waitUntil: 'load' });
comprova((await p2.textContent('#pantalla-temps')) === '01:00', 'la versio d\'un fitxer arrenca');
comprova(peticions2.filter((u) => !u.startsWith('file:') && !u.startsWith('data:')).length === 0,
  'la versio d\'un fitxer no demana res a la xarxa');
const ampla2 = await p2.evaluate(() => ({ s: document.body.scrollWidth, f: window.innerWidth }));
comprova(ampla2.s <= ampla2.f + 1, 'cap desbordament a 320 px (' + JSON.stringify(ampla2) + ')');
await context2.close();

await navegador.close();
servidor.close();

console.log('');
comprova(errors.length === 0, 'cap error de JavaScript en tota la sessio: ' + JSON.stringify(errors.slice(0, 5)));
if (problemes.length) {
  console.log('RESULTAT: ' + problemes.length + ' problema(es)');
  process.exit(1);
}
console.log('RESULTAT: tot correcte');
