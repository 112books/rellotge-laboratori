---
title: "Rellotge de laboratori"
seo_title: "Rellotge de laboratori: rellotge de cambra fosca amb llum vermella | LinuxBCN"
slug: "rellotge-laboratori"
weight: 4
year: 2026
date: 2026-12-22
client: "projecte propi"
sector: "fotografia"
description: "Rellotge de cambra fosca amb llum vermella per al revelat de paper fotogràfic. Funciona sense internet i en qualsevol aparell amb navegador web. Programari lliure."
lastmod: "2026-12-22"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
etiquetes: ["WebApp", "ProgramariLliure"]
web: "https://112books.github.io/rellotge-laboratori/"
image: "01-rellotge-laboratori-tableta.png"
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

{{< gallery "02-control-horari.png" "04-ajustos-quimica.png" >}}

---

## Cap avís no et vetllarà el paper

Hi ha un risc que no és el rellotge: una finestra de WhatsApp o una trucada que entra encén la pantalla i vetlla el full. Cap aplicació web no pot silenciar les notificacions del telèfon, per això el rellotge, abans d'engegar un compte enrere, et recorda de posar el dispositiu en **mode avió** o en **No molestar**. El recordatori surt un cop per sessió i es pot desactivar des del panell d'ajustos.

---

## Funciona sense internet (i en aparells vells)

Un cop carregat, el rellotge funciona **sense cap connexió**: es pot instal·lar a la pantalla d'inici com una aplicació i no fa ni una sola petició a internet. Cap compte d'usuari, cap servidor, cap dada que surti de l'aparell: els ajustos i el registre es queden al navegador.

Es pot fer servir a **qualsevol aparell amb navegador web**: mòbil, tauleta o ordinador, sigui Android, iPhone o iPad, Windows, macOS o Linux. No és cap aplicació d'una sola plataforma ni s'ha d'instal·lar de cap botiga.

També està fet per a **aparells vells**: funciona amb iOS 9, amb pantalles de 320 px i amb qualsevol navegador remot, perquè no fa servir cap llibreria externa. Mentre el rellotge corre, l'aplicació intenta que la pantalla no s'apagui (amb Screen Wake Lock o, en iOS antic, amb un vídeo en bucle).

---

## Com instal·lar-lo

1. Obre **[112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)** en el navegador que facis servir (Safari, Chrome, Firefox, Edge…). Va igual en un mòbil, una tauleta o un ordinador.
2. Toca **Compartir → Afegeix a la pantalla d'inici**. A partir d'aquí s'obre a pantalla completa i ja funciona sense internet.
3. Si el vols del tot independent de la xarxa: descarrega el [ZIP del projecte](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip) o el [fitxer únic HTML](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html), que porta tot el codi a dins i s'obre amb dos tocs.
4. Per provar-lo en local: `python3 eines/servidor-local.py` i obrir `http://localhost:8080`.

---

## Programari lliure i sense dades

Llicència **MIT**: es pot fer servir, copiar, modificar i redistribuir lliurement, també comercialment. El codi és a [GitHub](https://github.com/112books/rellotge-laboratori), amb la documentació en català i en anglès.

Zero Google Analytics, zero scripts de tercers, zero peticions externes. Es pot auditar sencer en cinc minuts: són quatre fitxers de text.

---

## Es pot patrocinar

Aquesta eina la fan servir fotògrafs de cambra fosca, escoles i tallers. La proposem entre dos: **LinuxBCN.com**, que la desenvolupa i la manté, i **[Llumàtics](https://linuxbcn.com/ca/projectes/llumatics/)**, l'escola de fotografia química de Barcelona, que la fa servir a les classes i als tallers. Si tens un negoci relacionat amb la fotografia analògica —**fabricant o distribuïdor de química de laboratori, de paper fotogràfic, de pel·lícula, de cubetes o de material de cambra fosca**— pots col·laborar de tres maneres:

- **Gold · patrocinador principal (500 €/any o 50 €/mes)** — el vostre nom o logotip **dins l'aplicació** (al peu i als crèdits del panell d'ajustos), amb un enllaç específic i una **recomanació dels vostres productes** a la mateixa aplicació.
- **Silver · patrocinador (150 €/any o 15 €/mes)** — logotip i enllaç a aquesta pàgina i a la pàgina de Llumàtics, en els tres idiomes (català, castellà i anglès).
- **Suport · material per a les classes** — pel·lícula de qualsevol format, paper, estris de laboratori i similars, que es fa arribar a Llumàtics per als seus tallers. El vostre nom surt al llistat d'empreses que donen suport al projecte.

Tot és sempre material de fotografia analògica i tot és sempre **en vermell sobre negre**: res de finestres, res de rastreig, i l'aplicació continua funcionant sense internet. El mateix esquema es pot estendre al **[Positivador](https://positivador.linuxbcn.com/)**, l'altra aplicació del projecte. Si hi esteu interessats, escriviu-nos des de la [pàgina de contacte](/contacte/).

---

## Convida'm a un chupito de Rodinal

El rellotge és gratuït i es manté amb temps voluntari. Si t'ha estalviat una còpia o una estona a la cambra fosca i vols contribuir a pagar les hores de proves, escriu-nos des de la [pàgina de contacte](/contacte/) i t'expliquem com fer-ho (Bizum o transferència): les dades no es publiquen aquí.

→ [112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)
→ [Codi font a GitHub](https://github.com/112books/rellotge-laboratori)
→ [Llumàtics](/projectes/llumatics/)
