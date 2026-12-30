"""Labelled Kaaba diagram for the Tawaf chapter.

View: from the east, so the Black Stone corner faces the reader. On the ground
square, F is the Black Stone (east) corner, R the Iraqi (north), B the Shami
(west) and L the Yamani (south). The door is on the F-R (north-east) wall,
Hijr Ismail is outside the R-B (north-west) wall, and Maqam Ibrahim sits in
front of the door. Tawaf runs F -> R -> B -> L, which is anti-clockwise from above.
"""
import math

from common import (THEMES, arrow_head, canvas, dashed, dot, poly, pt, s, save, text, text_lines)

CX, CY = 525, 520
W, H = 175, 98          # half width / half height of the ground diamond
TALL = 235              # height of the walls

LABELS = {
    "en": {
        "black_stone": ["Black Stone", "(Hajar al-Aswad)"],
        "yamani": ["Yamani Corner"],
        "iraqi": ["Iraqi Corner"],
        "shami": ["Shami Corner"],
        "mizab": ["Mizab", "(rain spout)"],
        "hijr": ["Hijr Ismail", "(Hateem)"],
        "door": ["Door of the Kaaba"],
        "multazam": ["Multazam", "(between the Black Stone", "and the door frame)"],
        "maqam": ["Maqam Ibrahim"],
        "kiswah": ["Kiswah", "(the cloth)"],
        "start": ["Start of Tawaf"],
        "caption": "Walk so the Baitullah stays on your left shoulder.",
    },
    "ur": {
        "black_stone": ["حجرِ اسود"],
        "yamani": ["رُکنِ یمانی"],
        "iraqi": ["رکنِ عراقی"],
        "shami": ["رکنِ شامی"],
        "mizab": ["میزابِ رحمت", "(پرنالہ)"],
        "hijr": ["حطیم", "(حجرِ اسماعیل)"],
        "door": ["بابِ کعبہ"],
        "multazam": ["مُلتزم", "(حجرِ اسود اور کعبہ", "کی چوکھٹ کے درمیان)"],
        "maqam": ["مقامِ ابراہیم"],
        "kiswah": ["غلافِ کعبہ", "(کسوہ)"],
        "start": ["طواف شروع کرنے کا مقام"],
        "caption": "اس طرح چلیں کہ بیت اللہ آپ کے بائیں کندھے کی جانب ہو۔",
    },
}


def ground(x, y, lift=0.0):
    """World square [-1, 1] on the floor to screen; lift is height in px."""
    sx = CX + (x - y) / 2 * W
    sy = CY + (x + y) / 2 * H - lift
    return (sx, sy)


def on_wall(a, b, u, v):
    """Point u (0..1) along the floor edge a->b, v (0..1) up the wall."""
    x = a[0] + (b[0] - a[0]) * u
    y = a[1] + (b[1] - a[1]) * u
    return ground(x, y, v * TALL)


def wall_quad(a, b, u0, u1, v0, v1):
    return [on_wall(a, b, u0, v0), on_wall(a, b, u1, v0), on_wall(a, b, u1, v1), on_wall(a, b, u0, v1)]


F, R, B, L = (1, 1), (1, -1), (-1, -1), (-1, 1)


def orbit(draw, radius, color, width, arrows, t):
    pts = []
    i = 0
    while i <= 180:
        a = 2 * math.pi * i / 180
        pts.append(ground(radius * math.cos(a), radius * math.sin(a)))
        i = i + 1
    draw.line([pt(*p) for p in pts], fill=color, width=s(width))
    # arrow heads on the front half, pointing the way pilgrims walk
    for ang in arrows:
        p = ground(radius * math.cos(ang), radius * math.sin(ang))
        q = ground(radius * math.cos(ang - 0.05), radius * math.sin(ang - 0.05))
        direction = math.atan2(q[1] - p[1], q[0] - p[0])
        arrow_head(draw, q, direction, 16, color)


def hijr(draw, t):
    # low semicircular wall outside the north-west wall
    outer, inner = [], []
    i = 0
    while i <= 60:
        a = math.pi * i / 60
        ox, oy = 1.0 * math.cos(a), -1 - 1.05 * math.sin(a)
        ix, iy = 0.86 * math.cos(a), -1 - 0.90 * math.sin(a)
        outer.append((ox, oy))
        inner.append((ix, iy))
        i = i + 1
    top_out = [ground(x, y, 44) for x, y in outer]
    base_out = [ground(x, y, 0) for x, y in outer]
    top_in = [ground(x, y, 44) for x, y in inner]
    poly(draw, base_out + top_out[::-1], t["marble_line"])
    poly(draw, top_out + top_in[::-1], t["marble"], outline=t["marble_line"], width=2)


def cube(draw, t):
    fl, fr, top = t["stone"], t["stone_side"], t["stone_top"]
    left_face = [ground(*L), ground(*F), ground(*F, TALL), ground(*L, TALL)]
    right_face = [ground(*F), ground(*R), ground(*R, TALL), ground(*F, TALL)]
    roof = [ground(*L, TALL), ground(*F, TALL), ground(*R, TALL), ground(*B, TALL)]
    poly(draw, left_face, fl)
    poly(draw, right_face, fr)
    poly(draw, roof, top)

    # gold band of Quranic calligraphy near the top of the kiswah
    poly(draw, wall_quad(L, F, 0, 1, 0.70, 0.79), t["gold"])
    poly(draw, wall_quad(F, R, 0, 1, 0.70, 0.79), t["gold"])
    # small lantern-like motifs under the band
    for u in (0.2, 0.5, 0.8):
        poly(draw, wall_quad(L, F, u - 0.035, u + 0.035, 0.60, 0.66), t["gold"])
    for u in (0.62, 0.85):
        poly(draw, wall_quad(F, R, u - 0.035, u + 0.035, 0.60, 0.66), t["gold"])

    # door on the north-east wall, close to the Black Stone corner, raised off the floor
    poly(draw, wall_quad(F, R, 0.22, 0.40, 0.16, 0.56), t["gold"])
    poly(draw, wall_quad(F, R, 0.30, 0.32, 0.18, 0.54), t["brown"])

    # roof edge
    draw.line([pt(*p) for p in roof + [roof[0]]], fill=t["gold_soft"], width=s(2))

    # mizab: gold spout over the north-west wall, pointing into the Hijr
    m0 = ground(0.05, -1, TALL - 6)
    m1 = ground(-0.05, -1, TALL - 6)
    m2 = ground(-0.05, -1.22, TALL - 2)
    m3 = ground(0.05, -1.22, TALL - 2)
    poly(draw, [m0, m1, m2, m3], t["gold"])

    # black stone set in a silver frame on the east corner
    bx, by = ground(*F, 0.12 * TALL)
    draw.ellipse([pt(bx - 17, by - 24), pt(bx + 17, by + 24)], fill="#BFC3C7")
    draw.ellipse([pt(bx - 9, by - 13), pt(bx + 9, by + 13)], fill="#111111")


def maqam(draw, t):
    # small gold and glass enclosure in front of the door
    base = ground(2.05, -0.45)
    x, y = base
    poly(draw, [(x - 16, y), (x + 16, y), (x + 16, y - 14), (x - 16, y - 14)], t["gold"])
    poly(draw, [(x - 12, y - 14), (x + 12, y - 14), (x + 12, y - 58), (x - 12, y - 58)], "#DCE7EA")
    draw.line([pt(x - 12, y - 14), pt(x - 12, y - 58)], fill=t["gold"], width=s(3))
    draw.line([pt(x + 12, y - 14), pt(x + 12, y - 58)], fill=t["gold"], width=s(3))
    dot(draw, (x, y - 30), 6, t["brown"])
    poly(draw, [(x - 16, y - 58), (x + 16, y - 58), (x, y - 80)], t["gold"])
    return (x, y - 40)


def leader(draw, anchor, label_xy, t):
    dashed(draw, anchor, label_xy, t["line"], width=3, dash=9, gap=7)
    dot(draw, anchor, 5, t["gold"])


def label(draw, xy, lines, lang, t, align="mm"):
    first_kind = "ur" if lang == "ur" else "en_med"
    rest_kind = "ur" if lang == "ur" else "en"
    size_first = 32 if lang == "ur" else 30
    size_rest = 25 if lang == "ur" else 23
    gap = 60 if lang == "ur" else 34
    x, y = xy
    text(draw, (x, y), lines[0], first_kind, size_first, t["text"], anchor=align, lang=lang)
    if len(lines) > 1:
        text_lines(draw, (x, y + gap), lines[1:], rest_kind, size_rest, t["muted"], gap * 0.85, anchor=align, lang=lang)


def label_box(xy, lines, lang):
    from common import font
    first_kind = "ur" if lang == "ur" else "en_med"
    rest_kind = "ur" if lang == "ur" else "en"
    size_first = 32 if lang == "ur" else 30
    size_rest = 25 if lang == "ur" else 23
    gap = 60 if lang == "ur" else 34
    widths = []
    f = font(first_kind, size_first)
    widths.append(f.getlength(lines[0], direction="rtl" if lang == "ur" else None) / 2)
    for line in lines[1:]:
        f = font(rest_kind, size_rest)
        widths.append(f.getlength(line, direction="rtl" if lang == "ur" else None) / 2)
    half_w = max(widths) / 2 + 10
    top = 22 if lang == "ur" else 18
    bottom = top + gap * 0.85 * (len(lines) - 1)
    x, y = xy
    return (x - half_w, y - top, x + half_w, y + bottom)


def label_edge(xy, lines, lang, anchor):
    """Where the leader should stop: the label block's border, facing the anchor."""
    x0, y0, x1, y1 = label_box(xy, lines, lang)
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = anchor[0] - cx, anchor[1] - cy
    if dx == 0 and dy == 0:
        return (cx, cy)
    tx = (x1 - cx) / abs(dx) if dx != 0 else float("inf")
    ty = (y1 - cy) / abs(dy) if dy != 0 else float("inf")
    k = min(tx, ty)
    return (cx + dx * k, cy + dy * k)


def render(lang, mode):
    t = THEMES[mode]
    L_ = LABELS[lang]
    img, draw = canvas(1130, t)

    # floor circuits, drawn first so the Kaaba sits on top of them
    orbit(draw, 3.1, t["line"], 2, [], t)
    orbit(draw, 2.55, t["line"], 2, [], t)
    orbit(draw, 2.0, t["gold"], 3, [0.55, 1.55, 3.4], t)

    # start of tawaf line on the floor, in line with the Black Stone corner
    a = ground(1.0, 1.0)
    b = ground(2.55, 2.55)
    draw.line([pt(*a), pt(*b)], fill=t["brown"], width=s(5))

    hijr(draw, t)
    cube(draw, t)
    maqam_pt = maqam(draw, t)

    # anchors on the drawing
    stone = ground(*F, 0.12 * TALL)
    yamani = ground(*L, 0.35 * TALL)
    iraqi = ground(*R, 0.92 * TALL)
    shami = ground(*B, TALL)
    mizab = ground(0.0, -1.18, TALL)
    hijr_pt = ground(0.55, -1.85, 30)
    door = on_wall(F, R, 0.31, 0.45)
    multazam = on_wall(F, R, 0.11, 0.30)
    kiswah = on_wall(L, F, 0.30, 0.35)
    start = ground(2.3, 2.3)

    spots = [
        (shami, (250, 70), "shami"),
        (mizab, (640, 70), "mizab"),
        (yamani, (150, 300), "yamani"),
        (iraqi, (900, 215), "iraqi"),
        (hijr_pt, (915, 395), "hijr"),
        (kiswah, (130, 500), "kiswah"),
        (door, (860, 600), "door"),
        (maqam_pt, (880, 810), "maqam"),
        (stone, (165, 705), "black_stone"),
        (multazam, (185, 880), "multazam"),
        (start, (560, 985), "start"),
    ]
    for anchor, where, key in spots:
        edge = label_edge(where, L_[key], lang, anchor)
        leader(draw, anchor, edge, t)
    for anchor, where, key in spots:
        label(draw, where, L_[key], lang, t)

    cap_kind = "ur" if lang == "ur" else "en"
    text(draw, (525, 1092), L_["caption"], cap_kind, 27 if lang == "ur" else 25, t["muted"], lang=lang)
    return img


if __name__ == "__main__":
    import sys
    for lang in ("en", "ur"):
        for mode in ("light", "dark"):
            path = save(render(lang, mode), f"kaaba-{lang}-{mode}.png")
            print(path)
