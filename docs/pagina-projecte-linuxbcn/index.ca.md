---
title: "Rellotge de laboratori"
seo_title: "Rellotge de laboratori: rellotge de cambra fosca amb llum vermella | LinuxBCN"
slug: "rellotge-laboratori"
weight: 4
year: 2026
date: 2026-01-10
client: "projecte propi"
sector: "fotografia"
description: "Rellotge de cambra fosca amb llum vermella per al revelat de paper fotogràfic. Funciona sense internet i també en iPads vells. Programari lliure."
lastmod: "2026-01-10"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
web: "https://112books.github.io/rellotge-laboratori/"
image: "01-rellotge-laboratori.png"
---

## Un rellotge que no enlluerna

A la cambra fosca, la pantalla del mòbil és un problema: la llum blanca vetlla el paper. El Rellotge de laboratori fa servir **només negre i vermell**, com la llum de seguretat, i permet baixar la lluminositat fins al 15 % perquè gairebé no es noti.

Les xifres són grosses (fins a 200 px), els botons també —per encertar-los amb les mans humides— i tot es pot fer amb una mà i sense mirar gaire.

{{< gallery "01-rellotge-laboratori.png" "05-en-marxa.png" >}}

---

## Temps de revelat, cicles i alarma

Surt amb els temps típics a 20 °C ja posats: **revelat de paper RC (1 min)**, **revelat de fibra (3 min)**, **bany d'atur (30 s)**, **fixat (5 min)**, **rentat RC (5 min)** i **rentat de fibra (30 min)**. Els temps es poden canviar en un segon amb els reguladors de minuts i segons.

Amb un toc també es pot engegar un **cicle complet** —revelat, atur, fixat i rentat— i el rellotge encadena els banys tot sol, amb un senyal sonor a cada canvi, sense haver de tocar res amb les mans dins de la cubeta.

Quan s'acaba el temps, l'**alarma** sona fins que la pares. Durant el compte enrere hi ha un **tic moderat cada segon** (es pot triar: sempre, els últims 15 segons o mai).

---

## Control horari i consum de química

Cada bany acabat queda apuntat en un **registre** amb la data i la durada, que es pot exportar en CSV. I el que és més útil: el rellotge porta el **compte de les còpies** que han passat per cada bany i avisa quan la dissolució de treball està esgotada.

Els límits de partida són els que recomana el fabricant per a 1 litre i còpies de 20×25 cm (ILFORD MULTIGRADE 1+9, 100 còpies; ILFOSTOP 1+19, 60 còpies de paper RC; RAPID FIXER 1+4, 40 còpies), i es poden adaptar a la teva química i a la teva manera de treballar.

{{< gallery "02-control-horari.png" "04-ajustos-quimica-donacions.png" >}}

---

## Funciona sense internet (i en iPads vells)

Un cop carregat, el rellotge funciona **sense cap connexió**: es pot instal·lar a la pantalla d'inici com una aplicació i no fa ni una sola petició a internet. Cap compte d'usuari, cap servidor, cap dada que surti de l'aparell: els ajustos i el registre es queden al navegador.

També està fet per a **aparells vells**: funciona amb iOS 9, amb pantalles de 320 px i amb qualsevol navegador remot, perquè no fa servir cap llibreria externa. Mentre el rellotge corre, l'aplicació intenta que la pantalla no s'apagui (amb Screen Wake Lock o, en iOS antic, amb un vídeo en bucle).

---

## Com instal·lar-lo

1. Obre **[112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)** al Safari de l'iPad o l'iPhone (o a qualsevol navegador).
2. Toca **Compartir → Afegeix a la pantalla d'inici**. A partir d'aquí s'obre a pantalla completa i ja funciona sense internet.
3. Si el vols del tot independent de la xarxa: descarrega el [ZIP del projecte](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip) o el [fitxer únic HTML](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html), que porta tot el codi a dins i s'obre amb dos tocs.
4. Per provar-lo en local: `python3 eines/servidor-local.py` i obrir `http://localhost:8080`.

---

## Programari lliure i sense dades

Llicència **MIT**: es pot fer servir, copiar, modificar i redistribuir lliurement, també comercialment. El codi és a [GitHub](https://github.com/112books/rellotge-laboratori), amb la documentació en català i en anglès.

Zero Google Analytics, zero scripts de tercers, zero peticions externes. Es pot auditar sencer en cinc minuts: són quatre fitxers de text.

---

## Es pot patrocinar

Aquesta eina la fan servir fotògrafs de cambra fosca, escoles i tallers. Si tens un negoci relacionat amb la fotografia analògica —**fabricant o distribuïdor de química de laboratori, de paper fotogràfic, de cubetes o de material de cambra fosca**— pots col·laborar amb el projecte de dues maneres:

- **Aportació econòmica** per mantenir el desenvolupament i les proves en aparells vells.
- **Donació de material** (química, paper, cubetes, material de laboratori) que es fa arribar a **[Llumàtics](https://linuxbcn.com/ca/projectes/llumatics/)**, el projecte d'educació i fotografia analògica amb qui treballem, per als seus tallers.

A canvi, el vostre nom o logotip apareix a la pàgina del projecte i al peu de l'aplicació (en vermell, per no vetllar el paper). Si hi esteu interessats, escriviu-nos des de la [pàgina de contacte](/contacte/).

---

## Convida'm a un chupito de Rodinal

El rellotge és gratuït i es manté amb temps voluntari. Si t'ha estalviat una còpia o una estona a la cambra fosca, pots fer una donació des del panell d'ajustos de l'aplicació:

- **Bizum:** +34 687 836 757
- **[GitHub Sponsors](https://github.com/sponsors/112books)** (targeta, puntual o mensual)

Es fa servir per pagar hores de proves i mantenir el projecte viu.

→ [112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)
→ [Codi font a GitHub](https://github.com/112books/rellotge-laboratori)
→ [Llumàtics](/projectes/llumatics/)
