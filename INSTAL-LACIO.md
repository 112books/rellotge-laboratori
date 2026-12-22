# Com instal·lar el Rellotge de laboratori

Tres maneres, de la més ràpida a la més autònoma. Tria'n una.

---

## 1. La manera ràpida (2 minuts, cal internet un sol cop)

1. Obre **https://112books.github.io/rellotge-laboratori/** amb el Safari de
   l'iPad o l'iPhone (o amb qualsevol navegador d'ordinador).
2. Pots fer servir el rellotge ja mateix.
3. Per tenir-lo com una aplicació:
   - **iPad / iPhone (Safari):** toca *Compartir* (el quadrat amb la fletxa) →
     **Afegeix a la pantalla d'inici** → *Afegeix*.
   - **Android (Chrome):** menú ⋮ → *Afegeix a la pantalla d'inici*.
   - **Ordinador (Chrome/Edge):** icona d'instal·lar a la barra d'adreces.
4. Obre'l des de la icona nova. A partir d'aquí **ja funciona sense internet**:
   el service worker desa tota l'aplicació a la memòria cau del navegador.

> Si esborres les dades del navegador o del lloc, la memòria cau desapareix i
> caldrà tornar-lo a obrir amb internet un cop.

## 2. Treballar sense internet de debò (sense dependre de cap web)

Tria segons el que et vagi millor:

### 2a. Un sol fitxer

1. Descarrega
   [`dist/rellotge-laboratori.html`](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html).
2. Passa'l a l'aparell (AirDrop, correu, USB, carpetes del núvol).
3. Obre'l amb el navegador. Dins hi ha tot el CSS i tot el JavaScript: no
   demana res a la xarxa.

En un **iPad o iPhone** pots obrir-lo des de l'app *Fitxers* → toca el fitxer
→ *Compartir* → *Obre al Safari*. (Si el Safari el mostra com a codi, fes
servir l'opció 2b.)

### 2b. El projecte sencer en un servidor local

```bash
git clone https://github.com/112books/rellotge-laboratori.git
cd rellotge-laboratori
python3 eines/servidor-local.py
```

Surt per pantalla `http://localhost:8080/`: obre-ho al navegador i ja hi ets.

Per fer-lo servir des de l'iPad o l'iPhone connectats a la mateixa wifi:

```bash
python3 eines/servidor-local.py --xarxa
```

L'ordre mostra una adreça del tipus `http://192.168.1.45:8080/`; obre-la al
Safari de la tauleta. (Si el firewall del Mac ho demana, permet la connexió.)

Amb `http://` el navegador també registra el service worker, així que
després pots desconnectar la wifi i el rellotge continua anant.

### 2c. En un servidor web propi

Copia `index.html`, `estil.css`, `rellotge.js`, `sons.js`, `sw.js`,
`manifest.json` i la carpeta `icones/` a qualsevol carpeta pública del
servidor (Nginx, Apache, Caddy, un NAS...). No cal PHP ni base de dades: són
fitxers estàtics.

## 3. Penjar-lo a GitHub Pages (per tenir el teu propi enllaç)

1. Fes una **fork** del repositori o *Use this template*.
2. Al teu repositori: **Settings → Pages → Source: Deploy from a branch** →
   branca `main`, carpeta `/` → **Save**.
3. En un minut tindràs `https://EL-TEU-USUARI.github.io/rellotge-laboratori/`.
4. Si vols, canvia els enllaços del peu i del panell d'ajustos dins
   `index.html` perquè apuntin als teus llocs.

---

## Posar-lo a punt a la cambra fosca

- **Llum:** obre l'engranatge i baixa la *lluminositat*. Al 15–30 % gairebé no
  es nota i les xifres encara es llegeixen.
- **So:** el primer toc a la pantalla desbloqueja l'àudio (regla d'iOS).
  Prem *Prova el so* per comprovar-lo.
- **Mode silenciós:** si l'iPad o l'iPhone té l'interruptor de silenci, el so
  pot quedar mut. Treu-lo o apuja el volum amb els botons.
- **Pantalla encesa:** mentre el rellotge corre, l'aplicació demana el bloqueig
  de pantalla si el navegador ho permet (Chrome, Edge, Firefox i Safari 16.4 o
  posterior). En un iPad o iPhone amb un iOS més vell, on aquesta funció no
  existeix, fa servir un altre truc (un vídeo en bucle) que normalment també
  ho aconsegueix. Si no, apuja el temps de bloqueig automàtic a
  *Ajustos → Pantalla i brillantor → Bloqueig automàtic → Mai*.
- **No tanquis l'aplicació:** si la poses en segon pla, iOS atura el compte
  enrere. En tornar es recalcula amb l'hora i és exacte, però l'alarma pot
  sonar tard.

## Si alguna cosa no va

| Símptoma | Què fer |
|---|---|
| No sona res | Toca la pantalla un cop (desbloqueja l'àudio), comprova el volum i el mode silenciós, i prem *Prova el so* |
| L'alarma sona tard | L'aplicació havia quedat en segon pla: deixa-la oberta i amb la pantalla encesa |
| No hi ha manera d'instal·lar-la | Al Safari vell cal *Compartir → Afegeix a la pantalla d'inici*; si no surt, obre-la per `http://` o fes servir la versió d'un sol fitxer |
| El registre ha desaparegut | El navegador esborra `localStorage` si neteges dades o fas servir la navegació privada |
| El rellotge nocturn enlluerna massa | Baixa la *Lluminositat* al 15 % |
| Es veu tallat en un mòbil molt petit | Gira'l horitzontalment o fes servir un iPad |

## Desinstal·lar-ho

- Esborra la icona de la pantalla d'inici i, si vols, les dades del lloc des
  del navegador. No queda res instal·lat enlloc més.
