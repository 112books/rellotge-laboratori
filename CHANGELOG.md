# Canvis

## 1.2.1

- **Donacions sense el número a la vista**: el panell d'ajustos ja no ensenya
  el número de Bizum ni un enllaç a GitHub Sponsors que donava 404. La via que
  surt és la pàgina de contacte de linuxbcn.com, igual que a la pàgina del
  projecte. El número tampoc no surt als documents del repositori ni a les
  captures de pantalla.

## 1.2.0

- **Avís de mode avió**: cap aplicació web no pot silenciar les notificacions
  ni les trucades del telèfon. Abans del primer compte enrere de cada sessió
  surt un avís (vermell sobre negre, com la resta) que recorda de posar el
  dispositiu en mode avió o No molestar, amb un botó per no tornar-ho a
  demanar. Es pot desactivar des del panell d'ajustos ("Avisos i trucades").
- **Patrocinador principal (Gold)**: nou `patrocinador.js` (buit per defecte).
  Si hi ha patrocinador, surt una línia "Amb el suport de …" al peu i un bloc
  amb el seu enllaç i la recomanació dels seus productes al panell d'ajustos.
  Si el fitxer és buit no canvia res.
- **`SPONSOR.md` amb tres nivells** de col·laboració (Gold 500 €/any o
  50 €/mes, Silver 150 €/any o 15 €/mes, Suport amb material per a les
  classes), en català, castellà i anglès, i extensibles al Positivador.
- **Pàgina del projecte**: apartat de patrocini nou en català i anglès (amb
  Llumàtics, l'escola de fotografia química de Barcelona, com a soci), i text
  en castellà a punt a `docs/pagina-projecte-linuxbcn/index.es.md`.
- Proves de navegador ampliades: avís de mode avió i patrocinador principal
  (blocs 3b i 7c).

## 1.1.0

- **Logo propi**: un rellotge d'arena amb forma de matràs de laboratori
  (`icones/logo.svg`), a la capçalera, a les icones de l'aplicació i a la
  pàgina del projecte.
- **Pantalla encesa**: `vigilancia.js` fa servir el Screen Wake Lock quan hi
  és i, en iOS vell, un vídeo negre en bucle (el truc que hi funciona).
- **Límits de química editables** des del panell d'ajustos, amb els valors
  recomanats pel fabricant per defecte (ILFORD MULTIGRADE 1+9: 100 còpies;
  ILFOSTOP 1+19: 60; RAPID FIXER 1+4: 40) i botó per restaurar-los.
- **Donacions**: bloc "Convida'm a un xupito de Rodinal" al panell d'ajustos,
  configurable a `donacions.js`.
- L'aplicació ja **no enllaça a GitHub ni al ZIP**: només a la pàgina del
  projecte a linuxbcn.com, on són les instruccions i les descàrregues.
- Pàgina del projecte a LinuxBCN.com, en català i anglès, amb captures de
  pantalla i l'apartat de col·laboració per a fabricants.
- **Dreceres** de la icona instal·lada (mantenir premut): Revelat RC, Bany
  d'atur i Cicle RC (`index.html#atur` i semblants).
- Proves de navegador ampliades (43 comprovacions).

## 1.0.0 (fase 1)

- Rellotge de cambra fosca amb pantalla gran (`26vmin`), barra de progrés i
  botons grossos d'inici/atura i reinici.
- Temps preestablerts: revelat RC (1:00), revelat fibra (3:00), bany d'atur
  (0:30), fixat (5:00), rentat RC (5:00) i rentat fibra (30:00).
- Cicles complets RC i fibra amb pas automàtic i senyal sonor a cada canvi.
- Temps a mida amb reguladors de ±1 min, ±5 s i ±1 s.
- Alarma repetitiva, tic per segon configurable (sempre / últims 15 s / mai)
  i volum regulable.
- Interfície només vermella sobre negre amb regulador de lluminositat
  (15–100 %) fet amb una vela negra per sobre.
- Control horari: registre de banys amb data i durada, exportació a CSV i
  comptadors de consum de revelador, atur i fixador amb avís d'esgotament i
  botó de renovació.
- Ajustos i registre desats a `localStorage` (no surt cap dada de l'aparell).
- Service worker i manifest PWA: funciona sense internet i s'instal·la a la
  pantalla d'inici.
- Versió d'un sol fitxer (`dist/rellotge-laboratori.html`) per portar en un
  USB o obrir sense servidor.
- Servidor local (`eines/servidor-local.py`) amb opció `--xarxa` per obrir-lo
  des de l'iPad a la mateixa wifi.
- Compatible amb iOS 9 (JavaScript ES5, CSS sense variables ni grid) i amb
  pantalles de 320 px.
- Proves automàtiques de navegador (`node eines/prova-navegador.mjs`).

## Fase 2 (previst)

- Traducció de la interfície a l'anglès i al castellà.
- Límits de química editables des del panell d'ajustos.
- Pàgina del projecte a linuxbcn.com.
- Cerca de patrocinadors (vegeu `SPONSOR.md`).
- Mode de sessió de revelat amb comptador de còpies.
