# Canvis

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
  configurable a `donacions.js`: Bizum (+34 687 836 757, el número es munta
  per trossos perquè no el caçin els cercadors de telèfons) i GitHub Sponsors.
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
