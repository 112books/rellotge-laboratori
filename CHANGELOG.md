# Canvis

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
