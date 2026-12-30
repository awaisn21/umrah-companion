"""Shared drawing helpers for the guide's diagrams.

Everything is drawn at SS times the final size and scaled down at the end,
which gives smooth edges without needing a vector renderer.
"""
import math
import os

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
FONTS = os.path.join(ROOT, "assets", "fonts")
OUT = os.path.join(ROOT, "assets", "images", "diagrams")

SS = 2          # supersampling factor
WIDTH = 1050    # final pixel width, about 3x the card width on a phone

THEMES = {
    "light": {
        "bg": "#FFF4E6", "text": "#3F2C1A", "muted": "#8A6A4A", "line": "#C9AE88",
        "gold": "#C9A84C", "gold_soft": "#E8D6A4", "stone": "#2B2B2B", "stone_side": "#1E1E1E",
        "stone_top": "#3A3A3A", "skin": "#E6BE9A", "cloth": "#FFFFFF", "cloth_line": "#B9A588",
        "green": "#2F7D5B", "green_soft": "#D5EBDD", "brown": "#8B6A2E", "hill": "#B7A57E",
        "track": "#EFE4D2", "marble": "#F3EBDD", "marble_line": "#C9B79A", "hair": "#2A221C",
    },
    "dark": {
        "bg": "#3A3A3A", "text": "#F3E9DA", "muted": "#C4B49A", "line": "#6E6455",
        "gold": "#E0C170", "gold_soft": "#6B5D3A", "stone": "#141414", "stone_side": "#0B0B0B",
        "stone_top": "#262626", "skin": "#D9AE88", "cloth": "#F7F2EA", "cloth_line": "#9E8F79",
        "green": "#5FBF92", "green_soft": "#2F4A3E", "brown": "#D2AE62", "hill": "#8F8062",
        "track": "#474440", "marble": "#E8DFD0", "marble_line": "#A99A82", "hair": "#1A1410",
    },
}

_font_cache = {}


def font(kind, size):
    names = {
        "en": "Poppins-Regular.ttf",
        "en_med": "Poppins-Medium.ttf",
        "en_bold": "Poppins-Bold.ttf",
        "ur": "NotoNastaliqUrdu-Regular.ttf",
        "ur_bold": "NotoNastaliqUrdu-Bold.ttf",
    }
    key = (kind, size)
    if key not in _font_cache:
        path = os.path.join(FONTS, names[kind])
        _font_cache[key] = ImageFont.truetype(path, int(size * SS), layout_engine=ImageFont.Layout.RAQM)
    return _font_cache[key]


def canvas(height, theme):
    img = Image.new("RGB", (WIDTH * SS, int(height * SS)), theme["bg"])
    return img, ImageDraw.Draw(img)


def s(v):
    return int(round(v * SS))


def pt(x, y):
    return (s(x), s(y))


def text(draw, xy, words, kind, size, fill, anchor="mm", lang="en"):
    """Draw one line. Urdu goes through raqm with rtl direction."""
    f = font(kind, size)
    extra = {}
    if lang == "ur":
        extra = {"direction": "rtl", "language": "ur"}
    draw.text(pt(*xy), words, font=f, fill=fill, anchor=anchor, **extra)


def text_lines(draw, xy, lines, kind, size, fill, gap, anchor="mm", lang="en"):
    x, y = xy
    i = 0
    while i < len(lines):
        text(draw, (x, y + i * gap), lines[i], kind, size, fill, anchor=anchor, lang=lang)
        i = i + 1


def dashed(draw, a, b, fill, width=3, dash=10, gap=8):
    ax, ay = a
    bx, by = b
    length = math.hypot(bx - ax, by - ay)
    if length == 0:
        return
    ux = (bx - ax) / length
    uy = (by - ay) / length
    pos = 0.0
    while pos < length:
        end = min(pos + dash, length)
        draw.line([pt(ax + ux * pos, ay + uy * pos), pt(ax + ux * end, ay + uy * end)], fill=fill, width=s(width))
        pos = end + gap


def dot(draw, xy, r, fill):
    x, y = xy
    draw.ellipse([pt(x - r, y - r), pt(x + r, y + r)], fill=fill)


def poly(draw, points, fill, outline=None, width=2):
    draw.polygon([pt(x, y) for x, y in points], fill=fill)
    if outline is not None:
        draw.line([pt(x, y) for x, y in points + [points[0]]], fill=outline, width=s(width), joint="curve")


def bezier(p0, p1, p2, p3, steps=40):
    out = []
    i = 0
    while i <= steps:
        t = i / steps
        mt = 1 - t
        x = mt ** 3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t ** 3 * p3[0]
        y = mt ** 3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t ** 3 * p3[1]
        out.append((x, y))
        i = i + 1
    return out


def arrow_head(draw, tip, direction, size, fill):
    """Filled triangle pointing along direction (radians)."""
    tx, ty = tip
    back = direction + math.pi
    left = (tx + size * math.cos(back + 0.45), ty + size * math.sin(back + 0.45))
    right = (tx + size * math.cos(back - 0.45), ty + size * math.sin(back - 0.45))
    poly(draw, [tip, left, right], fill)


def save(img, name):
    os.makedirs(OUT, exist_ok=True)
    final = img.resize((img.width // SS, img.height // SS), Image.LANCZOS)
    path = os.path.join(OUT, name)
    final.save(path, optimize=True)
    return path
