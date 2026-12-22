# How to install the Darkroom Timer

Three ways, from quickest to most self-contained. Pick one.

---

## 1. The quick way (2 minutes, needs internet once)

1. Open **https://112books.github.io/rellotge-laboratori/** in Safari on your
   iPad or iPhone (or any desktop browser).
2. You can already use the timer.
3. To keep it as an app:
   - **iPad / iPhone (Safari):** tap *Share* (the square with the arrow) →
     **Add to Home Screen** → *Add*.
   - **Android (Chrome):** menu ⋮ → *Add to Home screen*.
   - **Desktop (Chrome/Edge):** the install icon in the address bar.
4. Open it from the new icon. From then on it **works offline**: the service
   worker caches the whole app in the browser.

> If you clear the browser or site data, the cache is gone and you will need
> to open it online once more.

## 2. Really offline (no website involved)

### 2a. A single file

1. Download
   [`dist/rellotge-laboratori.html`](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html).
2. Move it to your device (AirDrop, email, USB stick, cloud folder).
3. Open it in a browser. The CSS and JavaScript are inlined: it asks the
   network for nothing.

On an **iPad or iPhone** open it from the *Files* app → tap the file →
*Share* → *Open in Safari*. (If Safari shows you the source code, use 2b.)

### 2b. The whole project on a local server

```bash
git clone https://github.com/112books/rellotge-laboratori.git
cd rellotge-laboratori
python3 eines/servidor-local.py
```

It prints `http://localhost:8080/`: open that in your browser and you are in.

To reach it from an iPad or iPhone on the same Wi-Fi:

```bash
python3 eines/servidor-local.py --xarxa
```

The command prints a LAN address such as `http://192.168.1.45:8080/`; open it
in Safari on the tablet. (Allow the connection if your firewall asks.)

Because it is served over `http://`, the browser also registers the service
worker, so you can unplug the Wi-Fi afterwards and the timer keeps working.

### 2c. On your own web server

Copy `index.html`, `estil.css`, `rellotge.js`, `sons.js`, `sw.js`,
`manifest.json` and the `icones/` folder into any public folder on your
server (Nginx, Apache, Caddy, a NAS...). No PHP, no database: they are static
files.

## 3. Publish it on GitHub Pages (to get your own link)

1. **Fork** the repository or use *Use this template*.
2. In your repository: **Settings → Pages → Source: Deploy from a branch** →
   branch `main`, folder `/` → **Save**.
3. Within a minute you get `https://YOUR-USER.github.io/rellotge-laboratori/`.
4. Optionally replace the links in the footer and settings panel of
   `index.html` with your own.

---

## Setting it up in the darkroom

- **Light:** open the gear icon and lower *Lluminositat* (brightness). At
  15–30 % it barely shows and the digits are still readable.
- **Sound:** the first tap on the screen unlocks audio (an iOS rule). Press
  *Prova el so* (test the sound) to check.
- **Silent mode:** if the iPad or iPhone has its silent switch on, the alarm
  may be muted. Turn it off or raise the volume with the side buttons.
- **Screen on:** while the timer runs, the app asks for a screen lock where
  the browser allows it (Chrome, Edge, Firefox and Safari 16.4 or later). On
  an iPad or iPhone with an older iOS, where that does not exist, it falls
  back to another trick (a looping video) which usually works too. If not, set
  auto-lock to *Never* in *Settings → Display & Brightness → Auto-Lock*.
- **Do not close the app:** in the background iOS pauses the countdown. When
  you return it recalculates from the clock and is accurate, but the alarm may
  ring late.

## Troubleshooting

| Symptom | What to do |
|---|---|
| No sound | Tap the screen once (unlocks audio), check volume and the silent switch, then press *Prova el so* |
| The alarm rings late | The app had gone to the background: leave it open with the screen on |
| I cannot install it | On old Safari use *Share → Add to Home Screen*; if that fails, serve it over `http://` or use the single-file version |
| My log disappeared | Browsers wipe `localStorage` when you clear site data or use private browsing |
| Too bright at night | Lower *Lluminositat* to 15 % |
| Cut off on a tiny phone | Rotate it to landscape or use an iPad |

## Uninstalling

- Delete the home screen icon and, if you like, the site data from the
  browser. Nothing else is installed anywhere.
