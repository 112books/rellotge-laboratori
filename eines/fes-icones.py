#!/usr/bin/env python3
"""Genera les icones del Rellotge de laboratori (PNG) sense dependencies
externes: nomes cal Pillow.

Us:
    python3 eines/fes-icones.py
"""

import os
from PIL import Image, ImageDraw

VERMELL = (255, 59, 48, 255)
NEGRE = (0, 0, 0, 255)
ESCALA = 4  # supermostreig per suavitzar les vores

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTI = os.path.join(ARREL, "icones")


def dibuixa(mida, marge=0.0):
    """Dibuixa el rellotge en un quadrat de 'mida' px."""
    s = mida * ESCALA
    imatge = Image.new("RGBA", (s, s), NEGRE)
    dibuix = ImageDraw.Draw(imatge)

    radi = s / 2.0 * (1.0 - marge)
    centre = s / 2.0
    gruix = s * 0.075

    # anella del rellotge
    dibuix.ellipse(
        [centre - radi + gruix / 2, centre - radi + gruix / 2,
         centre + radi - gruix / 2, centre + radi - gruix / 2],
        outline=VERMELL, width=int(gruix))

    # agulles: una de llarga cap amunt i una de curta cap a la dreta
    llargada = radi * 0.62
    dibuix.line([centre, centre, centre, centre - llargada], fill=VERMELL,
                width=int(gruix * 1.1))
    dibuix.line([centre, centre, centre + llargada * 0.62, centre + llargada * 0.2],
                fill=VERMELL, width=int(gruix * 1.1))
    dibuix.ellipse([centre - gruix * 0.9, centre - gruix * 0.9,
                    centre + gruix * 0.9, centre + gruix * 0.9], fill=VERMELL)

    return imatge.resize((mida, mida), Image.LANCZOS)


def desa(nom, imatge):
    ruta = os.path.join(DESTI, nom)
    imatge.save(ruta, "PNG")
    print("escrit", ruta)


def main():
    os.makedirs(DESTI, exist_ok=True)
    desa("icona-180.png", dibuixa(180))
    desa("icona-192.png", dibuixa(192))
    desa("icona-512.png", dibuixa(512))
    # versio "maskable": el dibuix queda dins de la zona segura
    desa("icona-maskable-512.png", dibuixa(512, marge=0.22))
    desa("favicon-64.png", dibuixa(64))


if __name__ == "__main__":
    main()
