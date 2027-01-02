<img src="icones/logo.svg" width="72" height="72" alt="Logo: un rellotge d'arena amb forma de matràs">

# Rellotge de laboratori

**Rellotge de cambra fosca amb llum vermella per al revelat de paper fotogràfic.**
Funciona sense internet, no envia cap dada i obeeix en iPads i iPhones vells.

[![Llicència: MIT](https://img.shields.io/badge/llic%C3%A8ncia-MIT-ff3b30)](LICENCIA)
[![Sense dependències](https://img.shields.io/badge/depend%C3%A8ncies-cap-ff3b30)]()
[![Sense internet](https://img.shields.io/badge/internet-no%20cal-ff3b30)]()

> [Read this in English](README.en.md)

---

## Per què

A la cambra fosca la pantalla del mòbil és un problema: la llum blanca vetlla
el paper. Aquest rellotge fa servir **només negre i vermell**, com la llum de
seguretat, i deixa regular la lluminositat fins a un 15 % perquè no es noti
gens. Els botons són grossos per encertar-los amb les mans humides, i tot
funciona sense connexió: un cop carregat, el pots fer servir en un soterrani
sense cobertura.

## Què fa

- **Comptador gran** amb xifres de fins a 200 px, barra de progrés i botons
  grans d'engegar/aturar i reiniciar.
- **Temps preestablerts** per al paper RC, el paper fibra, el bany d'atur, el
  fixat i els rentats.
- **Cicles complets**: un toc i el rellotge encadena revelat → atur → fixat →
  rentat, amb un senyal sonor a cada canvi de bany.
- **Temps a mida** en minuts i segons (reguladors de ±1 min, ±5 s i ±1 s).
- **Alarma** que sona de manera repetida fins que la paris, amb un tic
  moderat cada segon (configurable: sempre / últims 15 s / mai).
- **Control horari**: registre de tots els banys amb data i durada, exportable
  a CSV, i **comptadors de consum** de revelador, atur i fixador amb avís
  quan la dissolució està esgotada.
- **Ajustos**: lluminositat (15–100 %), volum de l'alarma, tic per segon i
  límits de química. Tot es desa al navegador.
- **Pantalla encesa**: mentre el rellotge corre intenta que l'aparell no es
  posi en repòs (Screen Wake Lock o, en iOS vell, un vídeo en bucle).
- **Avís de mode avió**: cap aplicació web no pot silenciar les notificacions
  ni les trucades; el rellotge recorda de posar el mòbil en mode avió abans
  d'engegar (es pot desactivar als ajustos).
- **Funciona sense internet**: service worker, PWA instal·lable i una versió
  d'un sol fitxer HTML per portar en un USB.
- **Compatible amb iOS 9** i amb pantalles de 320 px.

## Prova'l

- **En línia:** https://112books.github.io/rellotge-laboratori/
- **Descarrega el projecte sencer:** [ZIP](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip)
- **Un sol fitxer, sense instal·lar res:**
  [`dist/rellotge-laboratori.html`](dist/rellotge-laboratori.html)
  (obre'l amb el navegador i llestos, també sense internet)

## Engegar-ho en local (localhost)

```bash
git clone https://github.com/112books/rellotge-laboratori.git
cd rellotge-laboratori
python3 eines/servidor-local.py            # http://localhost:8080
python3 eines/servidor-local.py --xarxa    # també des de l'iPad, a la mateixa wifi
```

Cal obrir-ho per `http://` i no amb `file://` perquè el navegador registri el
service worker (la feina fora de línia). Si obres el fitxer de `dist/`
directament també funciona, sense servei fora de línia.

## Instal·lar-ho a l'iPad o l'iPhone

1. Obre la web al Safari.
2. Toca **Compartir → Afegeix a la pantalla d'inici**.
3. Obre-la des de la icona: s'obre a pantalla completa i ja funciona sense
   internet.

Detalls i solució de problemes: [INSTAL-LACIO.md](INSTAL-LACIO.md) ·
[INSTALL.en.md](INSTALL.en.md).

## Temps preestablerts

| Bany | Temps | Nota |
|---|---|---|
| Revelat RC | 1:00 | 20 °C |
| Revelat fibra | 3:00 | 20 °C |
| Bany d'atur | 0:30 | àcid acètic |
| Fixat | 5:00 | — |
| Rentat RC | 5:00 | aigua corrent |
| Rentat fibra | 30:00 | aigua corrent |

Els cicles són **Cicle paper RC** (1:00 + 0:30 + 5:00 + 5:00 = 11:30) i
**Cicle paper fibra** (3:00 + 0:30 + 5:00 + 30:00 = 38:30).

Els temps són orientatius; el que val sempre és la fitxa tècnica del paper i
del revelador que facis servir. Per canviar-los, edita `PRESETS` a
`rellotge.js` (o fes-ho amb el "Temps a mida").

## Consum de química

Quan un bany s'acaba, el rellotge l'apunta al registre i suma una còpia al
comptador que li correspon. Els límits de partida són els que recomana el
fabricant per a 1 litre de dissolució de treball i còpies de 20×25 cm
(fitxes d'ILFORD):

| Química | Recomanació | Còpies per litre |
|---|---|---|
| Revelador | ILFORD MULTIGRADE 1+9 | 100 |
| Atur | ILFORD ILFOSTOP 1+19 | 60 (paper RC) |
| Fixador | ILFORD RAPID FIXER 1+4 | 40 |

Quan un comptador arriba al límit la fitxa es posa vermella i avisa
*d'Esgotada, cal renovar*. El botó **Renova** posa el comptador a zero i
apunta la renovació al registre. Els límits **es poden canviar** des del
panell d'ajustos (o amb el botó de restaurar els valors recomanats).

## Privacitat

Tot es queda a l'aparell: els ajustos i el registre són a `localStorage`.
No hi ha servidor, ni analítica, ni cap petició a internet.

## Replicar-ho / publicar-ho tu

1. Fes-ne una **fork** (o *Use this template*) des de GitHub.
2. Vés a **Settings → Pages → Source: Deploy from a branch** i tria
   `main` / `/`. En un minut tindràs la teva adreça
   `https://EL-TEU-USUARI.github.io/rellotge-laboratori/`.
3. Canvia els enllaços de `index.html` (peu i panell d'ajustos) i les adreces
   d'aquest fitxer per les teves.
4. Si el vols en un servidor propi: copia els fitxers a qualsevol carpeta
   pública (Nginx, Apache, Caddy) o serveix-lo amb
   `python3 eines/servidor-local.py`.
5. Si vols que funcioni des d'un USB o sense servidor: fes servir
   `dist/rellotge-laboratori.html`.

## Estructura

```
index.html                      aplicació
estil.css                       estil vermell sobre negre
rellotge.js                     rellotge, cicles, registre i ajustos
sons.js                         motor de so (Web Audio + WAV de reserva)
sw.js                           service worker (fora de línia)
manifest.json                   manifest PWA
icones/                         icones 180, 192, 512 i maskable
dist/rellotge-laboratori.html   versió d'un sol fitxer
eines/servidor-local.py         servidor local (localhost)
eines/fes-icones.py             genera les icones (Pillow)
eines/fes-dist.py               genera la versió d'un sol fitxer
eines/prova-navegador.mjs       proves automàtiques (Playwright)
docs/pagina-projecte-linuxbcn.md   esborrany de la pagina del projecte
CLAUDE.md                       guia del projecte per a Claude Code
SPONSOR.md                      dossier de patrocini
```

## Desenvolupament

```bash
python3 eines/fes-dist.py       # després de tocar CSS, JS o HTML
python3 eines/fes-icones.py     # si cal refer les icones
npm install && npx playwright install chromium
node eines/prova-navegador.mjs  # 34 comprovacions, totes han de dir "ok"
```

Regles del projecte: JavaScript ES5 (Safari 9), CSS sense variables ni grid,
cap dependència externa i només negre i vermell. Són a [CLAUDE.md](CLAUDE.md).

## Limitacions conegudes

- Si tanques la pestanya o l'aparell s'adorm, el navegador atura el compte
  enrere (a iOS passa quan l'aplicació queda en segon pla). En tornar, el
  rellotge es recalcula amb l'hora i és exacte, però l'alarma pot sonar tard.
  Per això, mentre el rellotge corre es demana el bloqueig de pantalla quan
  el navegador ho permet.
- El so només comença després del primer toc a la pantalla: és una regla
  d'iOS, no un error.
- Els comptadors de química són orientatius: no substitueixen el control
  visual de la solució.

## Donacions i patrocini

- **Donacions**: "convida'm a un chupito de Rodinal". Des del panell
  d'ajustos de l'aplicació s'escriu a la
  [pàgina de contacte](https://linuxbcn.com/ca/contacte/) i s'explica com
  fer-ho: el número de Bizum no es publica en text pla enlloc. Les vies
  actives es configuren a `donacions.js`.
- **Marques i botigues**: [SPONSOR.md](SPONSOR.md) explica com col·laborar-hi,
  amb una aportació econòmica o **donant material a [Llumàtics](https://llumatics.com/)**
  per als seus tallers.

## Llicència

[MIT](LICENCIA). Fes-ne el que vulguis; si et serveix, digues-ho.

---

Projecte de [LinuxBCN.com](https://linuxbcn.com/ca/projectes/rellotge-laboratori/) ·
codi a [GitHub](https://github.com/112books/rellotge-laboratori)
