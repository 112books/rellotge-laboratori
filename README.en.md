# Darkroom Timer (Rellotge de laboratori)

**A darkroom timer with a red safelight interface, for developing photographic
paper.** It works offline, sends no data anywhere, and it still obeys on old
iPads and iPhones.

[![License: MIT](https://img.shields.io/badge/license-MIT-ff3b30)](LICENCIA)
[![No dependencies](https://img.shields.io/badge/dependencies-none-ff3b30)]()
[![No internet needed](https://img.shields.io/badge/internet-not%20needed-ff3b30)]()

> [Llegeix-ho en català](README.md)

---

## Why

In the darkroom, a phone screen is a problem: white light fogs the paper.
This timer uses **black and red only**, like a safelight, and lets you dim it
down to 15 % so it barely shows. The buttons are big enough to hit with wet
hands, and everything works offline: once loaded, you can use it in a
basement with no signal.

## Features

- **Large countdown** with digits up to 200 px, a progress bar and big
  start/stop and reset buttons.
- **Presets** for RC paper, fibre paper, stop bath, fixer and washes.
- **Full cycles**: one tap and the timer chains developer → stop → fixer →
  wash, with a sound signal at every bath change.
- **Custom times** in minutes and seconds (±1 min, ±5 s and ±1 s adjusters).
- **Alarm** that repeats until you stop it, plus a moderate tick every second
  (configurable: always / last 15 s / never).
- **Usage log**: every bath is recorded with date and duration, exportable to
  CSV, plus **chemistry counters** for developer, stop bath and fixer that
  warn you when the working solution is exhausted.
- **Settings**: brightness (15–100 %), alarm volume and per-second tick.
  Everything is stored in the browser.
- **Works offline**: service worker, installable PWA and a single-file HTML
  version to carry on a USB stick.
- **iOS 9 friendly** and usable on 320 px screens.

## Try it

- **Online:** https://112books.github.io/rellotge-laboratori/
- **Download the whole project:** [ZIP](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip)
- **Single file, nothing to install:**
  [`dist/rellotge-laboratori.html`](dist/rellotge-laboratori.html)
  (open it in a browser; works offline too)

## Run it locally (localhost)

```bash
git clone https://github.com/112books/rellotge-laboratori.git
cd rellotge-laboratori
python3 eines/servidor-local.py            # http://localhost:8080
python3 eines/servidor-local.py --xarxa    # also from an iPad on the same Wi-Fi
```

Use `http://`, not `file://`, so the browser can register the service worker
(that is what makes it work offline). Opening the file in `dist/` directly
also works, just without the offline cache.

## Install it on an iPad or iPhone

1. Open the site in Safari.
2. Tap **Share → Add to Home Screen**.
3. Open it from the icon: it runs full screen and works offline from then on.

Details and troubleshooting: [INSTALL.en.md](INSTALL.en.md) ·
[INSTAL-LACIO.md](INSTAL-LACIO.md) (Catalan).

## Presets

| Bath | Time | Note |
|---|---|---|
| RC developer | 1:00 | 20 °C |
| Fibre developer | 3:00 | 20 °C |
| Stop bath | 0:30 | acetic acid |
| Fixer | 5:00 | — |
| RC wash | 5:00 | running water |
| Fibre wash | 30:00 | running water |

The cycles are **RC cycle** (1:00 + 0:30 + 5:00 + 5:00 = 11:30) and
**Fibre cycle** (3:00 + 0:30 + 5:00 + 30:00 = 38:30).

Times are a starting point: what counts is the data sheet of your paper and
your developer. To change them, edit `PRESETS` in `rellotge.js` (or use the
custom time controls).

## Chemistry usage

When a bath finishes, the timer logs it and adds one use to the matching
counter. The default limits are rough figures for 1 litre of working
solution:

| Chemistry | Uses | Minutes |
|---|---|---|
| Developer | 20 | 90 |
| Stop bath | 40 | 120 |
| Fixer | 30 | 120 |

When a counter hits its limit the card turns red and warns
*exhausted, needs renewing*. The **Renova** (renew) button resets the counter
and logs the renewal. Limits live in `QUIMICA` inside `rellotge.js`.

## Privacy

Everything stays on the device: settings and the log live in `localStorage`.
No server, no analytics, no network requests at all.

## Replicate / publish it yourself

1. **Fork** it (or *Use this template*) on GitHub.
2. Go to **Settings → Pages → Source: Deploy from a branch**, pick
   `main` / `/`. Within a minute you get
   `https://YOUR-USER.github.io/rellotge-laboratori/`.
3. Replace the links in `index.html` (footer and settings panel) and in this
   file with your own.
4. To host it on your own server: copy the files into any public folder
   (Nginx, Apache, Caddy) or serve them with
   `python3 eines/servidor-local.py`.
5. For a USB stick with no server: use `dist/rellotge-laboratori.html`.

## Project layout

```
index.html                      the app
estil.css                       red-on-black styling
rellotge.js                     timer, cycles, log and settings
sons.js                         audio engine (Web Audio + WAV fallback)
sw.js                           service worker (offline)
manifest.json                   PWA manifest
icones/                         icons 180, 192, 512 and maskable
dist/rellotge-laboratori.html   single-file build
eines/servidor-local.py         local server (localhost)
eines/fes-icones.py             regenerates the icons (Pillow)
eines/fes-dist.py               builds the single-file version
eines/prova-navegador.mjs       automated browser tests (Playwright)
CLAUDE.md                       project guide for Claude Code
SPONSOR.md                      sponsorship dossier
```

## Development

```bash
python3 eines/fes-dist.py       # after touching CSS, JS or HTML
python3 eines/fes-icones.py     # if the icons need regenerating
npm install && npx playwright install chromium
node eines/prova-navegador.mjs  # 34 checks, all must say "ok"
```

Project rules: ES5 JavaScript (Safari 9), CSS without variables or grid, no
external dependencies, and black and red only. See [CLAUDE.md](CLAUDE.md).

## Known limitations

- If you close the tab or the device sleeps, the browser pauses the countdown
  (iOS does this when the app goes to the background). When you come back the
  timer recalculates from the clock and is accurate, but the alarm may ring
  late. While running, the app asks for a screen lock when the browser allows
  it.
- Sound only starts after the first tap on the screen: that is an iOS rule,
  not a bug.
- Chemistry counters are estimates; they do not replace looking at your
  solution.

## Sponsorship

If this is useful to you, see [SPONSOR.md](SPONSOR.md) (Catalan/Spanish
friendly): how to support the project, and how to sponsor it if you run a
photography business.

## License

[MIT](LICENCIA). Do what you like with it; tell us if it helps.

---

A [LinuxBCN.com](https://linuxbcn.com/ca/projectes/rellotge-laboratori/) project ·
code on [GitHub](https://github.com/112books/rellotge-laboratori)
