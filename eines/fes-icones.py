#!/usr/bin/env python3
"""Genera les icones PNG del Rellotge de laboratori a partir del mateix
dibuix que icones/logo.svg (un rellotge d'arena amb forma de matras).

Us:
    python3 eines/fes-icones.py       # requereix Pillow

Les coordenades son les del viewBox 0 0 64 64: si es toca el logo, cal
tocar els dos llocs (aquest fitxer i icones/logo.svg).
"""

import os
from PIL import Image, ImageDraw

VERMELL = (255, 59, 48, 255)
NEGRE = (0, 0, 0, 255)
ESCALA = 4          # supermostreig per suavitzar les vores
COSTAT = 64.0       # unitats del viewBox
CONTORN = 3.2       # gruix del traç
FARCIT = 2.7        # gruix del traç de l'arena

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTI = os.path.join(ARREL, "icones")

# --- geometria (igual que icones/logo.svg) -------------------------------

TRAÇOS = [
    [(18, 7), (46, 7)],                    # boca del matras
    [(21, 10), (30, 30.5)],                # pared de dalt, esquerra
    [(43, 10), (34, 30.5)],                # pared de dalt, dreta
    [(30, 30.5), (34, 30.5)],              # estrenyiment
    [(30, 30.5), (13, 56)],                # cos del matras, esquerra
    [(34, 30.5), (51, 56)],                # cos del matras, dreta
    [(10, 57.5), (54, 57.5)],              # base
]

FARCITS = [
    [(27, 22), (37, 22), (32, 29.5)],      # arena que baixa
    [(20, 55), (44, 55), (32, 44)],        # munt de sorra
]

CERCLES = [
    (26.5, 41.5, 1.4),                     # bombolles
    (37.5, 39.0, 1.2),
]

FIL = [(32, 33), (32, 43)]                 # fil d'arena


def dibuixa(mida, marge=0.0, fons=NEGRE):
    """Dibuixa el logo centrat en un quadrat de 'mida' px."""
    s = mida * ESCALA
    imatge = Image.new("RGBA", (s, s), fons)
    dibuix = ImageDraw.Draw(imatge)

    factor = s / COSTAT * (1.0 - marge)
    desplacament = s / 2.0 - (COSTAT / 2.0) * factor

    def p(x, y):
        return (x * factor + desplacament, y * factor + desplacament)

    ample_contorn = max(1, int(round(CONTORN * factor)))
    ample_farcit = max(1, int(round(FARCIT * factor)))

    for traç in TRAÇOS:
        punts = [p(x, y) for x, y in traç]
        dibuix.line(punts, fill=VERMELL, width=ample_contorn, joint="curve")
        for x, y in punts:
            r = ample_contorn / 2.0
            dibuix.ellipse([x - r, y - r, x + r, y + r], fill=VERMELL)

    for poligon in FARCITS:
        dibuix.polygon([p(x, y) for x, y in poligon], fill=VERMELL)

    for cx, cy, radi in CERCLES:
        x, y = p(cx, cy)
        r = radi * factor
        dibuix.ellipse([x - r, y - r, x + r, y + r], fill=VERMELL)

    punts = [p(x, y) for x, y in FIL]
    dibuix.line(punts, fill=VERMELL, width=ample_farcit)

    return imatge.resize((mida, mida), Image.LANCZOS)


def desa(nom, imatge):
    ruta = os.path.join(DESTI, nom)
    imatge.save(ruta, "PNG")
    print("escrit", ruta)


def main():
    os.makedirs(DESTI, exist_ok=True)
    desa("icona-180.png", dibuixa(180, marge=0.18))
    desa("icona-192.png", dibuixa(192, marge=0.18))
    desa("icona-512.png", dibuixa(512, marge=0.18))
    # versio "maskable": el dibuix queda dins de la zona segura
    desa("icona-maskable-512.png", dibuixa(512, marge=0.34))
    desa("favicon-64.png", dibuixa(64, marge=0.1))
    # el logo sobre fons transparent, per a documents
    desa("logo-512.png", dibuixa(512, marge=0.05, fons=(0, 0, 0, 0)))


if __name__ == "__main__":
    main()
