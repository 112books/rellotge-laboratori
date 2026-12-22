#!/usr/bin/env python3
"""Compon la imatge de promocio per a Instagram a partir de la captura de l'app.

Genera:
  docs/social/instagram-1080x1350.png   (publicacio vertical del feed)
  docs/social/instagram-1080x1920.png   (historia / reel)

Cal haver fet abans:  node eines/fes-captura-instagram.mjs
"""

import os
from PIL import Image, ImageDraw, ImageFont

VERMELL = (255, 59, 48)
VERMELL_FLUIX = (255, 107, 96)
VERMELL_FOSC = (154, 43, 36)
NEGRE = (0, 0, 0)

ARREL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAPTURA = "/tmp/insta-app.png"
DESTI = os.path.join(ARREL, "docs", "social")

FONT_MONO = "/System/Library/Fonts/Supplemental/Courier New Bold.ttf"


def font(mida):
    try:
        return ImageFont.truetype(FONT_MONO, mida)
    except Exception:
        return ImageFont.load_default()


def centra(dibuix, ample, y, text, f, color):
    amplada = dibuix.textlength(text, font=f)
    dibuix.text(((ample - amplada) / 2.0, y), text, font=f, fill=color)


def composa(ample, alt, peu, nom):
    imatge = Image.new("RGB", (ample, alt), NEGRE)
    dibuix = ImageDraw.Draw(imatge)

    app = Image.open(CAPTURA).convert("RGB")
    escala = ample / app.width
    app = app.resize((ample, int(app.height * escala)), Image.LANCZOS)
    imatge.paste(app, (0, 0))

    # banda del peu: negre, amb filet i text
    y_peu = alt - peu
    dibuix.rectangle([0, y_peu, ample, alt], fill=NEGRE)
    dibuix.line([(ample * 0.12, y_peu), (ample * 0.88, y_peu)], fill=VERMELL_FOSC, width=2)

    f_titol = font(int(peu * 0.24))
    f_url = font(int(peu * 0.17))
    centra(dibuix, ample, y_peu + peu * 0.16,
           "RELLOTGE DE LABORATORI", f_titol, VERMELL)
    centra(dibuix, ample, y_peu + peu * 0.50,
           "linuxbcn.com  >  Projectes", f_url, VERMELL_FLUIX)
    centra(dibuix, ample, y_peu + peu * 0.74,
           "gratuit · sense internet · programari lliure", font(int(peu * 0.12)),
           VERMELL_FOSC)

    os.makedirs(DESTI, exist_ok=True)
    ruta = os.path.join(DESTI, nom)
    imatge.save(ruta, "PNG", optimize=True)
    print("escrit", ruta, imatge.size)


def main():
    composa(1080, 1350, 190, "instagram-1080x1350.png")
    composa(1080, 1920, 300, "instagram-1080x1920.png")


if __name__ == "__main__":
    main()
