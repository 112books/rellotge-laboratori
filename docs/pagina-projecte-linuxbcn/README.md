# Pàgina del projecte a linuxbcn.com

Còpia de la pàgina publicada al web de LinuxBCN (Hugo), en català i anglès:

- `index.ca.md` → `content/projectes/rellotge-laboratori/index.ca.md`
- `index.en.md` → `content/projectes/rellotge-laboratori/index.en.md`
- `index.es.md` → pendent: el web de LinuxBCN encara no té secció en
  castellà (`/es/` torna la pàgina en català). El text ja és a punt, amb
  `draft: true`: quan hi hagi secció en castellà només caldrà copiar-lo i
  posar `draft: false`.

Les imatges que fa servir són a `docs/captures/` i es copien a la mateixa
carpeta del web. Per refer-les:

```bash
node eines/fes-captures.mjs
```

- `01-rellotge-laboratori-tableta.png` és la portada (vista de tauleta
  apaïsada, 1644×1260, amb una vora genèrica sense marca).
- `01-rellotge-laboratori.png` i `05-en-marxa.png` són la primera galeria;
  `02-control-horari.png` i `04-ajustos-quimica.png`, la segona.
- A `04-ajustos-quimica.png` el bloc de donacions s'amaga: el número de
  Bizum no ha de sortir en cap captura publicada.

Si es canvia el text, cal copiar-ho tot dues vegades: aquí (per tenir-ne la
còpia) i al web de linuxbcn. I sempre en els dos sentits: abans de tocar res,
comprova que la còpia d'aquí i la del web diuen el mateix.
