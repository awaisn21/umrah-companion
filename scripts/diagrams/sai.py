"""Sa'i diagram: seven one-way walks between Safa and Marwah.

The Urdu version is mirrored so Safa sits on the right and the first walk
reads right to left, the way an Urdu reader scans the page.
"""
import math

from common import THEMES, arrow_head, canvas, poly, pt, s, save, text

COPY = {
    "en": {
        "title": "Sa'i: seven walks, Safa to Marwah",
        "sub": "Each one-way walk counts as one. Start at Safa, finish at Marwah.",
        "safa": "Safa", "safa_sub": "Start here",
        "marwah": "Marwah", "marwah_sub": "Finish here",
        "green": "Green pillars",
        "green_note": "Only men run here at a moderate pace; women walk normally.",
        "done": "Done",
        "note": "At Safa and Marwah: face the Baitullah, raise your hands to your shoulders and make dua.",
        "digits": "1234567",
    },
    "ur": {
        "title": "سعی: صفا سے مروہ تک سات چکر",
        "sub": "ایک طرف کا چلنا ایک چکر ہے۔ صفا سے شروع کریں، مروہ پر ختم۔",
        "safa": "صفا", "safa_sub": "یہاں سے شروع",
        "marwah": "مروہ", "marwah_sub": "یہاں ختم",
        "green": "سبز ستون",
        "green_note": "یہاں صرف مرد درمیانی رفتار سے دوڑیں، عورتیں عام رفتار سے۔",
        "done": "مکمل",
        "note": "صفا اور مروہ پر بیت اللہ کی طرف منہ کریں، ہاتھ کندھوں تک اُٹھائیں اور دُعا کریں۔",
        "digits": "۱۲۳۴۵۶۷",
    },
}


def hill(draw, cx, base, color):
    pts = []
    i = 0
    while i <= 40:
        a = math.pi * i / 40
        pts.append((cx - 78 * math.cos(a), base - 82 * math.sin(a) ** 1.3))
        i = i + 1
    poly(draw, pts, color)


def render(lang, mode):
    t = THEMES[mode]
    c = COPY[lang]
    ur = lang == "ur"
    img, draw = canvas(840, t)

    title_kind = "ur" if ur else "en_bold"
    body_kind = "ur" if ur else "en"
    med_kind = "ur" if ur else "en_med"

    text(draw, (525, 52), c["title"], title_kind, 40 if ur else 38, t["text"], lang=lang)
    text(draw, (525, 122 if ur else 106), c["sub"], body_kind, 26 if ur else 24, t["muted"], lang=lang)

    # safa sits at the reading start: left in English, right in Urdu
    start_x, end_x = (120, 930) if ur is False else (930, 120)
    track_y = 245

    hill(draw, start_x, track_y + 40, t["hill"])
    hill(draw, end_x, track_y + 40, t["hill"])

    # the covered walkway between the hills
    x0, x1 = 205, 845
    poly(draw, [(x0, track_y - 38), (x1, track_y - 38), (x1, track_y + 38), (x0, track_y + 38)], t["track"],
         outline=t["line"], width=2)
    g0, g1 = 425, 625
    poly(draw, [(g0, track_y - 38), (g1, track_y - 38), (g1, track_y + 38), (g0, track_y + 38)], t["green_soft"])
    for gx in (g0, g1):
        draw.line([pt(gx, track_y - 48), pt(gx, track_y + 48)], fill=t["green"], width=s(7))
    text(draw, (525, track_y), c["green"], med_kind, 28 if ur else 26, t["green"], lang=lang)
    text(draw, (525, track_y + 76), c["green_note"], body_kind, 25 if ur else 23, t["green"], lang=lang)

    label_y = 360
    text(draw, (start_x, label_y), c["safa"], title_kind, 36 if ur else 34, t["text"], lang=lang)
    text(draw, (start_x, label_y + (52 if ur else 42)), c["safa_sub"], body_kind, 24 if ur else 22, t["muted"], lang=lang)
    text(draw, (end_x, label_y), c["marwah"], title_kind, 36 if ur else 34, t["text"], lang=lang)
    text(draw, (end_x, label_y + (52 if ur else 42)), c["marwah_sub"], body_kind, 24 if ur else 22, t["muted"], lang=lang)

    # seven walks, alternating direction
    row0, gap = 482, 42
    a_start = start_x + (70 if ur is False else -70)
    a_end = end_x + (-70 if ur is False else 70)
    num_x = start_x + (0 if ur is False else 0)
    i = 0
    while i < 7:
        y = row0 + i * gap
        outward = i % 2 == 0
        color = t["green"] if outward else t["brown"]
        if outward:
            sx, ex = a_start, a_end
        else:
            sx, ex = a_end, a_start
        last = i == 6
        width = 6 if last else 4
        tip_back = 22 if ex > sx else -22
        draw.line([pt(sx, y), pt(ex - tip_back, y)], fill=color, width=s(width))
        arrow_head(draw, (ex, y), 0 if ex > sx else math.pi, 28 if last else 22, color)
        if ur:
            text(draw, (num_x, y), c["digits"][i], "ur_bold" if last else "ur", 30, t["text"], lang="ur")
        else:
            text(draw, (num_x, y), c["digits"][i], "en_bold" if last else "en_med", 27, t["text"], lang="en")
        if last:
            done_x = end_x
            text(draw, (done_x, y), c["done"], title_kind, 30 if ur else 28, t["green"], lang=lang)
        i = i + 1

    text(draw, (525, 800), c["note"], body_kind, 24 if ur else 21, t["muted"], lang=lang)
    return img


if __name__ == "__main__":
    for lang in ("en", "ur"):
        for mode in ("light", "dark"):
            print(save(render(lang, mode), f"sai-{lang}-{mode}.png"))
