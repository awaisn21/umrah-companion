"""Ihram for men and women, as described in chapter 1 of the guide.

The wording follows the app's own text (page 1 and the restrictions page),
so the picture never says more than the guide does. In Urdu the columns are
mirrored, so "men" comes first on the right.
"""
from common import THEMES, bezier, canvas, dot, font, poly, pt, s, save, text

COPY = {
    "en": {
        "title": "IHRAM",
        "men": "MEN",
        "women": "WOMEN",
        "men_points": [
            "Two unstitched sheets: one tied like a waist wrap, the other covering both shoulders.",
            "Tie the waist sheet above the navel.",
            "Do not cover the head or face. No kurta, shalwar, cap, vest or shorts.",
            "Hawai chappals that leave the raised bone on top of the foot visible.",
        ],
        "women_points": [
            "Keep wearing stitched clothes and shoes as usual.",
            "Head covered, face open.",
            "The cloth must not touch the face.",
            "Better to cover the rest of the body with a burqa or abaya.",
        ],
    },
    "ur": {
        "title": "احرام",
        "men": "مرد",
        "women": "خواتین",
        "men_points": [
            "دو بغیر سلی ہوئی چادریں: ایک تہبند کی طرح، دوسری سے دونوں کندھے ڈھک جائیں۔",
            "تہبند کی چادر ناف کے اُوپر باندھیں۔",
            "سر اور منہ نہ ڈھانپیں۔ کرتہ، شلوار، ٹوپی، بُنیان، نیکر نہیں۔",
            "ہوائی چپل، جس سے پاؤں کی اُوپر کی اُبھری ہوئی ہڈی نظر آئے۔",
        ],
        "women_points": [
            "سلے ہوئے کپڑے اور جوتے بدستور پہنے رہیں۔",
            "سر ڈھانپیں، چہرہ کھلا رکھیں۔",
            "کپڑا چہرے کے ساتھ نہ لگے۔",
            "بہتر ہے باقی جسم برقعہ یا عبا سے ڈھانپ لیں۔",
        ],
    },
}


def wrap(words, kind, size, max_w, lang):
    f = font(kind, size)
    direction = "rtl" if lang == "ur" else None
    lines, cur = [], ""
    for w in words.split(" "):
        trial = w if cur == "" else cur + " " + w
        if f.getlength(trial, direction=direction) / 2 <= max_w:
            cur = trial
            continue
        lines.append(cur)
        cur = w
    if cur != "":
        lines.append(cur)
    return lines


def column(draw, x, y, points, lang, t, max_w):
    ur = lang == "ur"
    kind = "ur" if ur else "en"
    size = 26 if ur else 24
    line_gap = 54 if ur else 34
    block_gap = 24 if ur else 22
    for p in points:
        for line in wrap(p, kind, size, max_w, lang):
            text(draw, (x, y), line, kind, size, t["text"], lang=lang)
            y = y + line_gap
        y = y + block_gap
    return y


def pill(draw, cx, cy, label, lang, t):
    w, h = 190, 60
    draw.rounded_rectangle([pt(cx - w / 2, cy - h / 2), pt(cx + w / 2, cy + h / 2)], radius=s(h / 2), fill=t["gold"])
    kind = "ur_bold" if lang == "ur" else "en_bold"
    text(draw, (cx, cy + (2 if lang == "ur" else 1)), label, kind, 30 if lang == "ur" else 26, "#3F2C1A", lang=lang)


def man(draw, cx, top, t):
    skin, cloth, line = t["skin"], t["cloth"], t["cloth_line"]
    # head and hair
    dot(draw, (cx, top + 44), 40, skin)
    draw.pieslice([pt(cx - 41, top + 2), pt(cx + 41, top + 80)], 180, 360, fill=t["hair"])
    poly(draw, [(cx - 14, top + 80), (cx + 14, top + 80), (cx + 14, top + 102), (cx - 14, top + 102)], skin)
    # hands at the sides, under the sheet
    dot(draw, (cx - 92, top + 330), 15, skin)
    dot(draw, (cx + 92, top + 330), 15, skin)
    # lower wrap (izar) from waist to above the ankles
    izar = [(cx - 78, top + 262), (cx + 78, top + 262), (cx + 72, top + 520), (cx - 72, top + 520)]
    poly(draw, izar, cloth, outline=line, width=2)
    draw.line([pt(cx + 20, top + 270), pt(cx + 30, top + 515)], fill=line, width=s(2))
    # upper sheet (rida) over both shoulders, falling to the hips
    left = bezier((cx - 20, top + 100), (cx - 90, top + 104), (cx - 112, top + 150), (cx - 104, top + 320))
    right = bezier((cx + 104, top + 320), (cx + 112, top + 150), (cx + 90, top + 104), (cx + 20, top + 100))
    rida = left + [(cx - 70, top + 312), (cx + 70, top + 312)] + right
    poly(draw, rida, cloth, outline=line, width=2)
    draw.line([pt(cx - 64, top + 130), pt(cx + 44, top + 300)], fill=line, width=s(2))
    draw.line([pt(cx - 30, top + 112), pt(cx + 70, top + 250)], fill=line, width=s(2))
    # feet in open sandals
    for side in (-1, 1):
        fx = cx + side * 34
        draw.ellipse([pt(fx - 26, top + 518), pt(fx + 26, top + 546)], fill=skin)
        draw.line([pt(fx - 22, top + 532), pt(fx + 22, top + 532)], fill=t["brown"], width=s(5))
        draw.line([pt(fx - 26, top + 546), pt(fx + 26, top + 546)], fill=t["brown"], width=s(5))


def woman(draw, cx, top, t):
    skin, cloth, line = t["skin"], t["cloth"], t["cloth_line"]
    # long dress
    dress = [(cx - 70, top + 180), (cx + 70, top + 180), (cx + 104, top + 536), (cx - 104, top + 536)]
    poly(draw, dress, cloth, outline=line, width=2)
    draw.line([pt(cx - 30, top + 300), pt(cx - 40, top + 530)], fill=line, width=s(2))
    draw.line([pt(cx + 34, top + 300), pt(cx + 44, top + 530)], fill=line, width=s(2))
    # head covering falling over the shoulders and chest
    left = bezier((cx, top + 2), (cx - 62, top + 2), (cx - 70, top + 70), (cx - 120, top + 300))
    right = bezier((cx + 120, top + 300), (cx + 70, top + 70), (cx + 62, top + 2), (cx, top + 2))
    hood = left + [(cx - 40, top + 316), (cx + 40, top + 316)] + right
    poly(draw, hood, cloth, outline=line, width=2)
    # face stays open
    draw.ellipse([pt(cx - 30, top + 30), pt(cx + 30, top + 106)], fill=skin)
    draw.arc([pt(cx - 38, top + 22), pt(cx + 38, top + 114)], 200, 340, fill=line, width=s(2))
    # bare hands
    dot(draw, (cx - 104, top + 330), 15, skin)
    dot(draw, (cx + 104, top + 330), 15, skin)
    # shoes
    for side in (-1, 1):
        fx = cx + side * 30
        draw.ellipse([pt(fx - 24, top + 530), pt(fx + 24, top + 552)], fill=t["brown"])


def render(lang, mode):
    t = THEMES[mode]
    c = COPY[lang]
    ur = lang == "ur"
    img, draw = canvas(900, t)

    # title with a gold rule on each side
    title_kind = "ur_bold" if ur else "en_bold"
    text(draw, (525, 52), c["title"], title_kind, 44 if ur else 40, t["gold"], lang=lang)
    for x0, x1 in ((120, 430), (620, 930)):
        draw.line([pt(x0, 56), pt(x1, 56)], fill=t["gold"], width=s(3))
    draw.line([pt(120, 56), pt(120, 96)], fill=t["gold"], width=s(3))
    draw.line([pt(930, 56), pt(930, 96)], fill=t["gold"], width=s(3))

    men_x, women_x = (165, 885) if ur is False else (885, 165)
    pill(draw, men_x, 126, c["men"], lang, t)
    pill(draw, women_x, 126, c["women"], lang, t)

    column(draw, men_x, 205, c["men_points"], lang, t, 270)
    column(draw, women_x, 205, c["women_points"], lang, t, 270)

    # soft floor shadow, then the two figures
    draw.ellipse([pt(300, 818), pt(750, 862)], fill=t["track"])
    man_x, woman_x = (405, 648) if ur is False else (648, 405)
    man(draw, man_x, 300, t)
    woman(draw, woman_x, 300, t)
    return img


if __name__ == "__main__":
    for lang in ("en", "ur"):
        for mode in ("light", "dark"):
            print(save(render(lang, mode), f"ihram-{lang}-{mode}.png"))
