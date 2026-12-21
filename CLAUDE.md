# CLAUDE.md — Rellotge de laboratori

Guia per a sessions de Claude Code en aquest repositori. Llegeix-la sencera
abans de tocar res.

## Què és

Aplicació web (HTML + CSS + JavaScript, sense cap dependència ni bastida)
que fa de **rellotge de cambra fosca**: pantalla gran, llum vermella de
seguretat, botons grossos, alarmes i temps preestablerts per al revelat de
paper fotogràfic RC i fibra. Funciona **sense internet** i està pensada per
obeir també en iPads i iPhones vells.

- Repositori: `112books/rellotge-laboratori`
- Demo: https://112books.github.io/rellotge-laboratori/
- Pàgina del projecte: https://linuxbcn.com/ca/projectes/rellotge-laboratori/ (en preparació)
- Llicència: MIT

## Regles que no es poden trencar

1. **Nomes negre i vermell.** Tot el que es veu a la interfície ha de ser
   vermell sobre negre (llum de seguretat). Res de blanc, blau, verd, ni
   imatges a tot color.
2. **JavaScript ES5.** Res de `const`/`let`, fletxes, plantilles de text,
   classes, `padStart`, `Array.from`, `NodeList.forEach`. Ha de funcionar a
   Safari 9 (iOS 9). Els fitxers `sons.js` i `rellotge.js` són un `(function(){...})()`
   amb `var` i funcions.
3. **CSS sense variables, sense `display:grid`, sense `gap` en flex.**
   Maquetació amb flexbox i marges. Els colors són hexadecimals escrits
   directament (vegeu la capçalera d'`estil.css`).
4. **Cap dependència externa en temps d'execució.** Ni CDN, ni tipografies
   remotes, ni analítica. L'aplicació ha de poder obrir-se des d'un fitxer
   local o un USB.
5. **Àrees tàctils de 44 px com a mínim** i contrast suficient (les xifres
   principals fan uns 5,9:1 sobre negre).
6. Els textos de la interfície són en **català**.

## Estructura

```
index.html                 aplicació (punt d'entrada)
estil.css                  estil de cambra fosca (vermell sobre negre)
rellotge.js                lògica: rellotge, cicles, registre, ajustos
sons.js                    motor de so (Web Audio + WAV incrustat de reserva)
sw.js                      service worker: memòria cau fora de línia
manifest.json              manifest PWA (instal·lar a la pantalla d'inici)
icones/                    icones PNG generades (180, 192, 512, maskable)
dist/rellotge-laboratori.html   versió d'un sol fitxer, tot en línia
eines/                     scripts de suport (servidor local, icones, dist, proves)
docs/pagina-projecte-linuxbcn.md   esborrany de la pagina del projecte a linuxbcn.com
ICONES i documents: INSTAL-LACIO.md, INSTALL.en.md, README.md, README.en.md,
SPONSOR.md, CHANGELOG.md, LICENCIA
```

## Executar en local

```bash
python3 eines/servidor-local.py          # http://localhost:8080
python3 eines/servidor-local.py --xarxa  # també des de l'iPad a la mateixa wifi
```

Cal `http://` (no `file://`) perquè es registri el service worker. El
fitxer de `dist/` sí que funciona obrint-lo directament.

## Construir i provar

```bash
python3 eines/fes-dist.py       # regenera dist/rellotge-laboratori.html
python3 eines/fes-icones.py     # regenera les icones (requereix Pillow)
npm install && npx playwright install chromium
node eines/prova-navegador.mjs  # proves de navegador (9 blocs, tot ha de dir ok)
```

Les proves fan servir el rellotge simulat de Playwright (`page.clock`), per
això un compte enrere de 60 s es comprova a l'instant. Si ja tens un
Chromium instal·lat, passa'n la ruta amb `PW_EXECUTABLE=/ruta/al/chromium`.

**Sempre que es toqui `estil.css`, `sons.js`, `rellotge.js` o `index.html`,
cal regenerar `dist/` abans de fer el commit.**

## Com funciona

- `estat` (a `rellotge.js`) desa la durada, el que queda, l'instant d'acabament
  (`fiA`), si corre, si sona l'alarma, el preset o el cicle actiu i el pas.
- El compte enrere no compta `setInterval`: **calcula el que queda a partir de
  l'hora** (`fiA - Date.now()`). Per això no es desvia i es recupera sol quan
  el navegador torna del segon pla.
- `acaba()` registra el bany acabat, passa sol al pas següent si hi ha cicle
  i, si era l'últim, engega l'alarma repetitiva fins que es toca el botó.
- `So` (a `sons.js`) genera tons amb Web Audio i, si no n'hi ha, reprodueix
  un WAV en base64. L'àudio es desbloqueja al primer toc de la pantalla
  (ho exigeix iOS).
- Els ajustos (llum, volum, tic) i el control horari es guarden a
  `localStorage` amb les claus `rellotge-laboratori-ajustos` i
  `rellotge-laboratori-control`. No surt cap dada de l'aparell.

## Dades

- `PRESETS` i `CICLES` (a `rellotge.js`): temps preestablerts. Per afegir-ne
  un, amplia la llista i, si esgota química, enllaça'l a `quimicaDelPreset()`.
- `QUIMICA`: límits orientatius per a 1 litre de dissolució de treball
  (revelador 20 usos / 90 min, atur 40 / 120, fixador 30 / 120).
- El registre desa un màxim de 200 entrades (`MAX_REGISTRE`).

## Full de ruta (fase 2)

- Traducció de la interfície a l'anglès (ara els textos són dins de
  `index.html` i `rellotge.js`, caldrà extreure'ls a un diccionari).
- Límit de química editable des del panell d'ajustos.
- Pàgina del projecte a linuxbcn.com i enllaç des de la fitxa del projecte.
- Cerca de patrocinadors: vegeu `SPONSOR.md`.
- Compartir el registre entre dispositius (ara és local al navegador).
- Mode "sessió de revelat" amb comptador de còpies.

## Estil de treball

- Missatges de commit curts i en català, en imperatiu
  (`afegeix el comptador de fixador`, `arregla el desbordament a 320 px`).
- Prova sempre amb `node eines/prova-navegador.mjs` abans de pujar.
- Si afegeixes un botó, fes-lo de 44 px o més i dona-li `aria-label` si només
  hi ha icona.
