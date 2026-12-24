#!/usr/bin/env python3
"""Make the repo icon (CydiaIcon.png), the package icon, the site's icons and the Sileo header.

Run from the repo root: python3 tools/make_icons.py [folder of the icon's files]
The folder (default: ../imemengn-icon-final) has icon-1024.png (rounded), favicon-32.png and apple-touch-icon.png (square), the
iMemEngn app's own icon. The repo's icon is the owner's GitHub profile picture (tools/avatar.jpg, from
https://github.com/seitanmen.png). Needs Pillow.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent / "imemengn-icon-final"


def save(img, path):
    img.save(path, optimize=True)
    print("wrote", path.relative_to(ROOT))


def rounded(img, size):
    """The picture as an icon, with the corners of the other icons (package managers show it as it is)."""
    big = img.convert("RGBA").resize((size * 4, size * 4), Image.LANCZOS)
    mask = Image.new("L", big.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=round(size * 4 * 0.225), fill=255)
    big.putalpha(mask)
    return big.resize((size, size), Image.LANCZOS)


def render_header(icon, path, w=1200, h=400):
    """Sileo header banner: dark-to-amber glow with the icon on the right."""
    img = Image.new("RGBA", (w, h))
    d = ImageDraw.Draw(img)
    for x in range(w):
        t = x / (w - 1)
        d.line([(x, 0), (x, h)], fill=(round(20 + 70 * t * t), round(20 + 45 * t * t), round(24 - 10 * t), 255))
    size = round(h * 0.66)
    img.alpha_composite(icon.resize((size, size), Image.LANCZOS), (w - size - round(h * 0.2), (h - size) // 2))
    save(img.convert("RGB"), path)


if __name__ == "__main__":
    icon = Image.open(SRC / "icon-1024.png").convert("RGBA")
    save(rounded(Image.open(ROOT / "tools" / "avatar.jpg"), 256), ROOT / "CydiaIcon.png")
    save(icon.resize((256, 256), Image.LANCZOS), ROOT / "assets" / "imemengn.png")
    save(Image.open(SRC / "favicon-32.png"), ROOT / "assets" / "favicon-32.png")
    save(Image.open(SRC / "apple-touch-icon.png").convert("RGB"), ROOT / "assets" / "apple-touch-icon.png")
    render_header(icon, ROOT / "assets" / "header.png")
