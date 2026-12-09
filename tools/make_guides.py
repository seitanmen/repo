#!/usr/bin/env python3
"""Mark up the step-by-step guide screenshots.

Usage: python3 tools/make_guides.py <raw-captures-dir>

The raw captures are full-resolution iPhone screenshots (1179 x 2556, @3x) named
as in STEPS below. Take them after opening the app from the Home screen, so the
status bar has no "◀ <previous app>" back link; it is not retouched here. Boxes are given in points (393 x 852), the same coordinates
the screen uses. Each output image gets the highlighted areas outlined in amber,
the rest of the screen dimmed a little, and a numbered badge per box. Output:
assets/guides/<tool>/<NN>.jpg, 600 px wide. Needs Pillow.

Sideloadly is a desktop app: its captures (sl01..) are window shots at @2x or
so, with boxes and MASKS given in window points (600 pt wide). MASKS are
pixelated before anything else, for the Apple ID, the device's name and UDID,
and local file paths. Its output is 900 px wide.
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "guides"
AMBER = (255, 168, 10)
INK = (20, 25, 34)
WIDTH = 600
FONT = "/System/Library/Fonts/SFNSRounded.ttf"

# The demo game with iMemEngn injected (taken for the product page, @2x).
RESULT = ("@site/01-game.jpg", [(360, 200, 393, 258)])

# tool -> list of (capture, [boxes in points]).
STEPS = {
    "livecontainer": [
        ("lc25", [(16, 207, 376, 256)]),            # Settings > Import Certificate
        ("lc01", [(16, 68, 264, 112)]),             # + > Install IPA File
        ("lc04", [(18, 195, 120, 345)]),            # pick the game's IPA
        ("lc07", [(130, 112, 376, 152)]),           # Tweaks > + > New folder
        ("lc09", [(52, 402, 341, 449), (201, 470, 340, 517)]),  # name it, OK
        ("lc14", [(268, 193, 372, 312), (300, 75, 378, 119)]),   # in the folder: + > Import Tweak > dylib > Open
        ("lc15", [(16, 166, 376, 222)]),            # the dylib is in the folder
        ("lc17", [(80, 444, 320, 489)]),            # long-press the app > Settings
        ("lc19", [(74, 346, 320, 390)]),            # Tweak Folder > iMemEngn
        ("lc21", [(289, 207, 362, 244)]),           # Run
        RESULT,
    ],
    "feather": [
        ("fe18", [(16, 445, 376, 496)]),            # Settings > Certificates
        ("fe20", [(24, 516, 369, 614), (24, 677, 369, 725)]),   # import .p12, .mobileprovision, password
        ("fe02", [(130, 68, 376, 112)]),            # Library > + > Import from Files
        ("fe04", [(18, 195, 120, 345)]),            # pick the game's IPA
        ("fe06", [(317, 292, 377, 326)]),           # Sign
        ("fe09", [(16, 600, 376, 651)]),            # Advanced > Modify > Tweaks
        ("fe13", [(140, 192, 252, 328), (300, 75, 378, 119)]),  # + > the deb > Open
        ("fe14", [(16, 416, 376, 468)]),            # the deb is listed
        ("fe15", [(16, 328, 376, 379), (16, 748, 376, 797)]),   # choose a certificate, Start Signing
        RESULT,
    ],
    "esign": [
        ("es13", [(16, 162, 376, 207)]),            # Settings > Certificate Management
        ("es03", [(270, 161, 381, 206)]),           # File > ... > Import
        ("es05", [(18, 205, 120, 375), (145, 205, 248, 375)]),  # the IPA, then the deb
        ("es06", [(196, 456, 331, 500)]),           # IPA: Import App Library? > Import
        ("es14", [(0, 547, 393, 592)]),             # Settings > Sign Default Config > Add library
        ("es16", [(0, 176, 393, 225), (283, 78, 318, 117)]),    # the deb > OK
        ("es17", [(0, 547, 393, 592)]),             # the deb is added
        ("es11", [(10, 345, 383, 401)]),            # Apps > the game > Signature
        RESULT,
    ],
    "sideloadly": [
        ("sl01", [(12, 46, 112, 162)]),             # click the IPA icon, choose the IPA
        ("sl02", [(132, 86, 447, 118), (129, 150, 585, 182)]),  # device, Apple ID
        ("sl03", [(126, 188, 588, 220), (36, 476, 372, 502)]),  # Advanced Options, Inject + +dylib/deb/bundle
        ("sl04", [(38, 518, 562, 546), (50, 705, 516, 732)]),   # the deb is listed, Start
        RESULT,
    ],
}

# Desktop captures: window width in points.
DESKTOP = {"sideloadly": 600}
# capture -> areas to pixelate, in window points.
_ID = [(138, 89, 428, 115), (131, 152, 558, 180)]  # device name + UDID, Apple ID
MASKS = {
    "sl01": _ID,
    "sl02": _ID,
    "sl03": _ID,
    "sl04": _ID + [(42, 521, 413, 542)],              # the folder part of the deb's path
}


def load(name, raw, base=393):
    if name.startswith("@site/"):
        return Image.open(ROOT / "assets" / "site" / name[6:]).convert("RGB"), 2
    img = Image.open(raw / f"{name}.jpg").convert("RGB")
    return img, img.width / base


def pixelate(img, s, areas):
    for (x0, y0, x1, y1) in areas:
        box = (int(x0 * s), int(y0 * s), int(x1 * s), int(y1 * s))
        part = img.crop(box)
        cell = max(1, int(7 * s))
        small = part.resize((max(1, part.width // cell), max(1, part.height // cell)), Image.BILINEAR)
        img.paste(small.resize(part.size, Image.NEAREST), box)
    return img


def mark(img, s, boxes, ui=1.0):
    w, h = img.size
    dim = Image.new("L", img.size, 0)
    dd = ImageDraw.Draw(dim)
    dd.rectangle([0, 0, w, h], fill=70)
    r = int(14 * s * ui)
    pad = int(4 * s * ui)
    rects = []
    for (x0, y0, x1, y1) in boxes:
        rect = [int(x0 * s) - pad, int(y0 * s) - pad, int(x1 * s) + pad, int(y1 * s) + pad]
        rect = [max(0, rect[0]), max(0, rect[1]), min(w - 1, rect[2]), min(h - 1, rect[3])]
        rects.append(rect)
        dd.rounded_rectangle(rect, r, fill=0)
    dim = dim.filter(ImageFilter.GaussianBlur(int(2 * s)))
    img = Image.composite(Image.new("RGB", img.size, INK), img, dim)
    d = ImageDraw.Draw(img)
    stroke = max(3, int(3.5 * s * ui))
    font = ImageFont.truetype(FONT, int(17 * s * ui))
    br = int(15 * s * ui)
    for i, rect in enumerate(rects, 1):
        d.rounded_rectangle(rect, r, outline=AMBER, width=stroke)
        if len(rects) > 1:
            # Badge on the box's top-left corner, kept on screen.
            cx = min(max(rect[0], br + 2), w - br - 2)
            cy = min(max(rect[1], br + 2), h - br - 2)
            d.ellipse([cx - br, cy - br, cx + br, cy + br], fill=AMBER, outline=INK, width=max(2, int(s)))
            d.text((cx, cy), str(i), font=font, fill=INK, anchor="mm")
    return img


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    raw = Path(sys.argv[1])
    for tool, steps in STEPS.items():
        out = OUT / tool
        out.mkdir(parents=True, exist_ok=True)
        for old in out.glob("*.jpg"):
            old.unlink()
        base = DESKTOP.get(tool)
        for n, (name, boxes) in enumerate(steps, 1):
            if base and not name.startswith("@"):
                img, s = load(name, raw, base)
                img = pixelate(img, s, MASKS.get(name, []))
                img = mark(img, s, boxes, ui=0.6)
                width = min(900, img.width)
            else:
                img, s = load(name, raw)
                img = mark(img, s, boxes)
                width = WIDTH
            img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
            img.save(out / f"{n:02d}.jpg", quality=82, optimize=True, progressive=True)
        print(f"{tool}: {len(steps)} images")


if __name__ == "__main__":
    main()
