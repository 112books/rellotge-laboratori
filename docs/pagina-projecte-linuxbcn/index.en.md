---
title: "Darkroom Timer"
seo_title: "Darkroom Timer: a red safelight timer for darkrooms | LinuxBCN"
slug: "rellotge-laboratori"
weight: 4
year: 2026
date: 2026-12-22
client: "own project"
sector: "photography"
description: "A darkroom timer with a red safelight interface for developing photographic paper. Works offline on any device with a web browser. Free software."
lastmod: "2026-12-22"
draft: false
serveis: ["aplicacio-web", "cas-propi"]
tags: ["WebApp", "FreeSoftware"]
web: "https://112books.github.io/rellotge-laboratori/"
image: "01-rellotge-laboratori-tableta.png"
---

## A timer that doesn't fog your paper

In the darkroom, a phone screen is a problem: white light fogs the paper. This timer uses **black and red only**, like a safelight, and lets you dim it down to 15 % so it barely shows.

The digits are big (up to 200 px), the buttons too —so you can hit them with wet hands— and you can run the whole thing one-handed, hardly looking.

{{< gallery "01-rellotge-laboratori.png" "05-en-marxa.png" >}}

---

## Development times, cycles and alarm

It ships with the usual times at 20 °C already loaded: **RC developer (1 min)**, **fibre developer (3 min)**, **stop bath (30 s)**, **fixer (5 min)**, **RC wash (5 min)** and **fibre wash (30 min)**. Any time can be changed in a second with the minutes and seconds adjusters.

One tap also starts a **full cycle** —developer, stop, fixer and wash— and the timer chains the baths by itself, with a sound signal at every change, so you never touch the screen with your hands in the tray.

When time is up, the **alarm** rings until you stop it. During the countdown there is a gentle **tick every second** (choose: always, last 15 seconds, or never).

---

## Usage log and chemistry consumption

Every finished bath is logged with its date and duration, and the log can be exported as CSV. Better still: the timer keeps **count of the prints** that have been through each bath and warns you when the working solution is exhausted.

The default limits are the manufacturer's recommendations for 1 litre and 20×25 cm prints (ILFORD MULTIGRADE 1+9, 100 prints; ILFOSTOP 1+19, 60 RC prints; RAPID FIXER 1+4, 40 prints), and you can adapt them to your own chemistry and habits.

{{< gallery "02-control-horari.png" "04-ajustos-quimica.png" >}}

---

## No notification will fog your paper

There is one risk that is not the timer: a WhatsApp window or an incoming call lights up the screen and fogs the print. No web app can silence the phone's notifications, so before starting a countdown the timer reminds you to put the device in **airplane mode** or in **Do Not Disturb**. The reminder appears once per session and can be switched off in the settings panel.

---

## Works offline (and on old hardware)

Once loaded, the timer works **with no connection at all**: it installs to the home screen like an app and makes not a single network request. No user account, no server, no data leaving the device: settings and the log stay in the browser.

It runs on **any device with a web browser**: phone, tablet or computer, whether Android, iPhone or iPad, Windows, macOS or Linux. It is not a single-platform app and there is nothing to install from any store.

It is also built for **old hardware**: it runs on iOS 9, on 320 px screens and on any recent browser, because it uses no external library. While the timer runs, the app tries to keep the screen awake (Screen Wake Lock or, on old iOS, a looping video).

---

## How to install it

1. Open **[112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)** in whatever browser you use (Safari, Chrome, Firefox, Edge…). It works the same on a phone, a tablet or a computer.
2. Tap **Share → Add to Home Screen**. From then on it opens full screen and works offline.
3. To be fully independent of the network: download the [project ZIP](https://github.com/112books/rellotge-laboratori/archive/refs/heads/main.zip) or the [single HTML file](https://github.com/112books/rellotge-laboratori/raw/main/dist/rellotge-laboratori.html), which carries all the code inside and opens with two taps.
4. To try it locally: `python3 eines/servidor-local.py` and open `http://localhost:8080/`.

---

## Free software, no data

**MIT** licence: use it, copy it, modify it and redistribute it freely, commercially too. The code is on [GitHub](https://github.com/112books/rellotge-laboratori), documented in Catalan and English.

Zero Google Analytics, zero third-party scripts, zero external requests. The whole thing can be audited in five minutes: it is four text files.

---

## Sponsorship

This tool is used by darkroom photographers, schools and workshops. It comes from two of us: **LinuxBCN.com**, which develops and maintains it, and **[Llumàtics](https://linuxbcn.com/en/projectes/llumatics/)**, the school of chemical photography in Barcelona, which uses it in its classes and workshops. If you run a business in analogue photography —**a maker or distributor of lab chemistry, photographic paper, film, trays or darkroom equipment**— there are three ways to work with us:

- **Gold · lead sponsor (€500/year or €50/month)** — your name or logo **inside the app** (footer and credits in the settings panel), with a specific link and a **recommendation of your products** in the app itself.
- **Silver · sponsor (€150/year or €15/month)** — logo and link on this page and on the Llumàtics page, in all three languages (Catalan, Spanish and English).
- **Support · material for the workshops** — film in any format, paper, lab tools and similar, delivered to Llumàtics for their workshops. Your name goes in the list of companies supporting the project.

Everything is always analogue photography material and always **red on black**: no pop-ups, no tracking, and the app keeps working offline. The same scheme can be extended to the **[Positivador](https://positivador.linuxbcn.com/)**, the project's other app. If you are interested, write to us from the [contact page](/en/contacte/).

---

## Buy me a shot of Rodinal

The timer is free and maintained on volunteer time. If it has saved you a print or an evening in the darkroom and you want to help cover the testing hours, write to us from the [contact page](/en/contacte/) and we will tell you how (Bizum or bank transfer): those details are not published here.

→ [112books.github.io/rellotge-laboratori](https://112books.github.io/rellotge-laboratori/)
→ [Source code on GitHub](https://github.com/112books/rellotge-laboratori)
→ [Llumàtics](/en/projectes/llumatics/)
