#!/usr/bin/env python3
"""Ikoner för Vattnets väg: en droppe på blå botten. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BLA = (43, 110, 140)
PAPER = (234, 244, 248)
LJUS = (127, 182, 207)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def droppe(d, cx, cy, r, fyll):
    d.ellipse([cx - r, cy - r * 0.35, cx + r, cy + r * 1.65], fill=fyll)
    d.polygon([(cx - r * 0.70, cy + r * 0.45), (cx + r * 0.70, cy + r * 0.45), (cx, cy - r * 1.55)], fill=fyll)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLA)
    d = ImageDraw.Draw(im)
    cx, cy = S // 2, S // 2
    r = int(S * 0.20)
    droppe(d, cx, cy + int(S * 0.03), r, PAPER)
    droppe(d, cx, cy + int(S * 0.06), int(r * 0.55), LJUS)
    d.ellipse([cx - int(S * 0.10), cy + int(S * 0.06), cx - int(S * 0.03), cy + int(S * 0.15)], fill=PAPER)
    if not maskable:
        rq = int(S * 0.055)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), BLA)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
