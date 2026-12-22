#!/usr/bin/env python3
"""Construeix la versio d'un sol fitxer HTML (dist/rellotge-laboratori.html).

Agrafa estil.css, sons.js i rellotge.js dins de l'HTML perque es pugui
descarregar, passar per USB o obrir sense internet i sense servidor.

Us:
    python3 eines/fes-dist.py
"""

import os
import re

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIGEN = os.path.join(ARREL, "index.html")
DESTI = os.path.join(ARREL, "dist", "rellotge-laboratori.html")


def llegeix(nom):
    with open(os.path.join(ARREL, nom), "r", encoding="utf-8") as f:
        return f.read()


def escriu(nom, contingut):
    os.makedirs(os.path.dirname(nom), exist_ok=True)
    with open(nom, "w", encoding="utf-8") as f:
        f.write(contingut)


def main():
    html = llegeix("index.html")
    css = llegeix("estil.css")

    # 1. fulla d'estil en linia
    html = html.replace(
        '<link rel="stylesheet" href="estil.css">',
        "<style>\n" + css + "\n</style>")

    # 2. scripts en linia (en el mateix ordre que a index.html)
    for nom in ("sons.js", "donacions.js", "patrocinador.js", "vigilancia.js", "rellotge.js"):
        codi = llegeix(nom)
        html = html.replace(
            '<script src="%s"></script>' % nom,
            "<script>\n" + codi + "\n</script>")

    # 3. treure les referencies que dependen d'un servidor
    html = re.sub(r'<link rel="manifest"[^>]*>\s*', "", html)
    html = html.replace('href="icones/icona-180.png"', 'href="data:,"')
    html = html.replace('href="icones/icona-192.png"', 'href="data:,"')
    # el service worker no te sentit en un fitxer solt
    html = html.replace("registraServiceWorker();", "")

    escriu(DESTI, html)
    print("escrit", DESTI, "(%.0f kB)" % (len(html.encode("utf-8")) / 1024.0))


if __name__ == "__main__":
    main()
