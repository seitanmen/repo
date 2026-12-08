#!/usr/bin/env python3
"""Draw the repo icon (CydiaIcon.png) and the package icon.

Run from the repo root: python3 tools/make_icons.py
Needs Pillow.
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ORANGE = (255, 170, 31)
SS = 4  # supersampling factor


def rounded_bg(size):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    grad = Image.new("RGBA", (size, size))
    gd = ImageDraw.Draw(grad)
    top, bottom = (52, 52, 58), (18, 18, 22)
    for y in range(size):
        t = y / (size - 1)
        c = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
        gd.line([(0, y), (size, y)], fill=c + (255,))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        [0, 0, size - 1, size - 1], radius=int(size * 0.225), fill=255)
    img.paste(grad, (0, 0), mask)
    return img


def draw_glass(img, with_bars):
    s = img.size[0]
    d = ImageDraw.Draw(img)
    w = int(s * 0.075)
    cx, cy, r = s * 0.44, s * 0.43, s * 0.235
    # handle
    hx0, hy0 = cx + r * 0.72, cy + r * 0.72
    hx1, hy1 = s * 0.80, s * 0.79
    d.line([(hx0, hy0), (hx1, hy1)], fill=ORANGE, width=int(w * 1.35))
    d.ellipse([hx1 - w * 0.67, hy1 - w * 0.67, hx1 + w * 0.67, hy1 + w * 0.67],
              fill=ORANGE)
    # lens
    d.ellipse([cx - r - w / 2, cy - r - w / 2, cx + r + w / 2, cy + r + w / 2],
              fill=(28, 28, 32, 255))
    d.ellipse([cx - r - w / 2, cy - r - w / 2, cx + r + w / 2, cy + r + w / 2],
              outline=ORANGE, width=w)
    if with_bars:
        # memory "cells" inside the lens
        bw, gap = r * 0.30, r * 0.14
        heights = [0.55, 0.95, 0.70]
        x = cx - (3 * bw + 2 * gap) / 2
        base = cy + r * 0.48
        for i, h in enumerate(heights):
            col = ORANGE if i == 1 else (255, 255, 255, 220)
            d.rounded_rectangle([x, base - r * h, x + bw, base],
                                radius=bw * 0.28, fill=col)
            x += bw + gap


def render(path, size):
    big = rounded_bg(size * SS)
    draw_glass(big, with_bars=True)
    big.resize((size, size), Image.LANCZOS).save(path, optimize=True)
    print("wrote", path.relative_to(ROOT))


def render_header(path, w=1200, h=400):
    """Sileo header banner: dark-to-amber glow with the glass on the right."""
    big = Image.new("RGBA", (w * SS, h * SS))
    d = ImageDraw.Draw(big)
    for x in range(w * SS):
        t = x / (w * SS - 1)
        c = (round(20 + 70 * t * t), round(20 + 45 * t * t), round(24 - 10 * t))
        d.line([(x, 0), (x, h * SS)], fill=c + (255,))
    glass = Image.new("RGBA", (h * SS, h * SS), (0, 0, 0, 0))
    draw_glass(glass, with_bars=True)
    big.alpha_composite(glass, (int((w - h * 1.1) * SS), 0))
    big.convert("RGB").resize((w, h), Image.LANCZOS).save(path, optimize=True)
    print("wrote", path.relative_to(ROOT))


if __name__ == "__main__":
    render(ROOT / "CydiaIcon.png", 512)
    render(ROOT / "assets" / "imemengn.png", 256)
    render_header(ROOT / "assets" / "header.png")
