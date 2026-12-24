#!/usr/bin/env python3
"""Share pictures (1200x630) for the story pages: app/src/main/assets/media/news/*.jpg.
Needs Pillow and a heavy font (Inter Black by default; set NEWS_OG_FONT to another .ttf/.otf).

    python3 scripts/news_og.py
"""
import json, os, math
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "app", "src", "main", "assets", "media", "news")
FONT = os.environ.get("NEWS_OG_FONT", "/usr/share/fonts/opentype/inter/Inter-Black.otf")
W, H = 1200, 630
NIGHT, GOLD, TEAL, COURT, WHITE = (11, 16, 46), (255, 194, 58), (31, 182, 196), (20, 73, 184), (255, 255, 255)

def font(size): return ImageFont.truetype(FONT, size)
def base(accent):
    im = Image.new("RGB", (W, H), NIGHT); d = ImageDraw.Draw(im, "RGBA")
    for r in range(520, 0, -8):  # a soft glow in the corner
        a = int(70 * (1 - r / 520) ** 2); d.ellipse((W - 260 - r, -140 - r, W - 260 + r, -140 + r), fill=accent + (a,))
    # pitch lines
    d.rectangle((60, 60, W - 60, H - 60), outline=(255, 255, 255, 26), width=4)
    d.line((W // 2 + 180, 60, W // 2 + 180, H - 60), fill=(255, 255, 255, 26), width=4)
    d.ellipse((W // 2 + 60, H // 2 - 120, W // 2 + 300, H // 2 + 120), outline=(255, 255, 255, 26), width=4)
    return im, d
def card(name, kicker, title, accent=GOLD, big=None):
    im, d = base(accent)
    d.text((100, 120), kicker.upper(), font=font(30), fill=accent)
    y = 175
    for line in title.split("\n"):
        d.text((96, y), line, font=font(92), fill=WHITE); y += 104
    if big: d.text((W - 110, H - 100), big, font=font(190), fill=accent + (235,), anchor="rs")
    d.text((100, H - 112), "kickademy.ca", font=font(34), fill=(201, 211, 245))
    os.makedirs(OUT, exist_ok=True); im.save(os.path.join(OUT, name), quality=86, optimize=True, progressive=True)

if __name__ == "__main__":
    card("news-og.jpg", "Football news for kids", "Today in\nfootball", GOLD)
    card("players-og.jpg", "Legends and stars", "100 players\nto know", TEAL)
    card("world-cup-og.jpg", "From 1930 to 2026", "The story of\nthe World Cup", GOLD)
    card("awards-og.jpg", "Golden balls and boots", "Football's\nbig awards", GOLD)
    card("ballon-dor-og.jpg", "Every winner since 1956", "The\nBallon d'Or", GOLD)
    card("golden-boot-og.jpg", "The top scorers", "The\nGolden Boot", TEAL)
    cups = os.path.join(ROOT, "news", "content", "world-cup")
    for f in sorted(os.listdir(cups)):
        c = json.load(open(os.path.join(cups, f), encoding="utf-8"))
        if c.get("slug") == "index": continue
        host = c["host"]
        card("world-cup-%d.jpg" % c["year"], "FIFA World Cup · " + host, "Winner:\n" + c["winner"], GOLD, big=str(c["year"]))
    print("done", len(os.listdir(OUT)), "pictures")
