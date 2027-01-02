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
- Pàgina del projecte: https://linuxbcn.com/ca/projectes/rellotge-laboratori/
  (al web de linuxbcn: `content/projectes/rellotge-laboratori/`, en català i anglès)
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
   **I cap enllaç a GitHub dins de l'aplicació**: les adreces externes que hi
   surten són la pàgina del projecte a linuxbcn.com (al peu i al panell
   d'ajustos) i, només si n'hi ha, el patrocinador principal (`patrocinador.js`,
   nivell Gold: el seu web i els seus productes). Les instruccions i les
   descàrregues viuen en aquella pàgina. Els enllaços són `<a href>` normals:
   no es demana res a la xarxa fins que algú els toca.
5. **Àrees tàctils de 44 px com a mínim** i contrast suficient (les xifres
   principals fan uns 5,9:1 sobre negre).
6. Els textos de la interfície són en **català**.
7. **El telèfon no es publica mai en text pla.** Ni a l'aplicació, ni als
   documents, ni a les captures de pantalla. Qui vulgui donar escriu des de
   la pàgina de contacte de linuxbcn.com i allà s'ho expliquem. Per això a
   `eines/fes-captures.mjs` el bloc de donacions s'amaga abans de fer la
   captura de la química.

## Estructura

```
index.html                 aplicació (punt d'entrada)
estil.css                  estil de cambra fosca (vermell sobre negre)
rellotge.js                lògica: rellotge, cicles, registre, ajustos
sons.js                    motor de so (Web Audio + WAV incrustat de reserva)
donacions.js               configuració de les vies de donació (nomes surten les que tenen url)
patrocinador.js            patrocinador principal (Gold): nom, enllac i productes (buit = no surt res)
vigilancia.js              pantalla encesa: Screen Wake Lock + video en bucle de reserva
sw.js                      service worker: memòria cau fora de línia
manifest.json              manifest PWA (instal·lar a la pantalla d'inici)
icones/                    icones PNG generades (180, 192, 512, maskable)
dist/rellotge-laboratori.html   versió d'un sol fitxer, tot en línia
eines/                     scripts de suport (servidor local, icones, dist, proves)
docs/captures/             captures de pantalla per a la pagina del projecte
docs/pagina-projecte-linuxbcn/   copia de la pagina del projecte (index.ca.md, index.en.md i index.es.md)
icones/logo.svg            logo: rellotge d'arena amb forma de matras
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
node eines/prova-en-linia.mjs   # comprova la web publicada a GitHub Pages
node eines/fes-captures.mjs     # refa les captures de pantalla del projecte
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
- `Vigilancia` (a `vigilancia.js`) intenta que la pantalla no s'apagui: fa
  servir el Screen Wake Lock si existeix i, en iOS vell (que no en té), un
  video negre d'1,6 kB en bucle, que és el truc que funciona allà.
- Els ajustos (llum, volum, tic, avís de mode avió) i el control horari es
  guarden a `localStorage` amb les claus `rellotge-laboratori-ajustos` i
  `rellotge-laboratori-control`. No surt cap dada de l'aparell.
- **Avís de mode avió** (`obreAvis()`): una aplicació web no pot silenciar les
  notificacions ni les trucades del telèfon. Per això, abans del primer compte
  enrere de cada sessió, surt un avís que recorda de posar el dispositiu en
  mode avió o No molestar (un cop per sessió, i es pot desactivar des del
  panell d'ajustos amb `ajustos.avis = 'mai'`).
- **Patrocinador principal**: `pintaPatrocinador()` llegeix `PATROCINADOR`
  (`patrocinador.js`). Si `nom` és buit no pinta res; si hi és, posa una línia
  "Amb el suport de …" al peu i un bloc amb el seu enllaç i els seus productes
  al panell d'ajustos.

## Dades

- `PRESETS` i `CICLES` (a `rellotge.js`): temps preestablerts. Per afegir-ne
  un, amplia la llista i, si esgota química, enllaça'l a `quimicaDelPreset()`.
- `QUIMICA`: valors per defecte recomanats pel fabricant, per a 1 litre de
  dissolució de treball i còpies de 20x25 cm (fonts: fitxes d'ILFORD):
  revelador 100 (MULTIGRADE 1+9), atur 60 (ILFOSTOP 1+19), fixador 40
  (RAPID FIXER 1+4). Es guarden a `control.quimica[id].limit` i es poden
  canviar des del panell d'ajustos (o amb el botó de restaurar).
- Les donacions es configuren a `donacions.js` (`DONACIONS.metode`): les que
  tenen la `url` buida no surten enlloc. La que surt per defecte és la de la
  pàgina de contacte: el número de Bizum no hi és i no s'hi ha de posar.
- El patrocinador principal es configura a `patrocinador.js` (`nom`, `url`,
  `text`, `productes`). El nivell Gold del patrocini és l'únic que surt dins
  l'aplicació; els nivells i els preus són a `SPONSOR.md`.
- El registre desa un màxim de 200 entrades (`MAX_REGISTRE`).

## Publicar els canvis

1. `node eines/prova-navegador.mjs` ha de dir "tot correcte".
2. `git push origin main`: GitHub Pages publica sol (branca `main`, arrel).
3. Si canvia el text de la pàgina del projecte, cal copiar
   `docs/pagina-projecte-linuxbcn/` i `docs/captures/` al web de linuxbcn.

## Full de ruta (fase 2)

- Traducció de la interfície a l'anglès (ara els textos són dins de
  `index.html` i `rellotge.js`, caldrà extreure'ls a un diccionari).
- Contactar les marques col·laboradores: els correus, l'index i el seguiment
  són al repositori privat `linuxbcn-2026/privat/projectes/rellotge-laboratori/`
  (mai en aquest repo públic).
- Compartir el registre entre dispositius (ara és local al navegador).
- Mode "sessió de revelat" amb comptador de còpies.
- Botons per editar el límit de química també des de la targeta mateixa.

## Estil de treball

- Missatges de commit curts i en català, en imperatiu
  (`afegeix el comptador de fixador`, `arregla el desbordament a 320 px`).
- Prova sempre amb `node eines/prova-navegador.mjs` abans de pujar.
- Si afegeixes un botó, fes-lo de 44 px o més i dona-li `aria-label` si només
  hi ha icona.
