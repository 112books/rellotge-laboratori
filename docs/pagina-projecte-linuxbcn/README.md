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

Si es canvia el text, cal copiar-ho tot dues vegades: aquí (per tenir-ne la
còpia) i al web de linuxbcn.
