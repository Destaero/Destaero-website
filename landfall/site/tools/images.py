"""Landfall (working name, a placeholder): image derivatives and manifest.

1. Crops each original in assets-src/<topic>/ to its slot's aspect ratio
   around a focal point and writes WebP width derivatives plus one JPEG
   fallback into public/images/<topic>/, never upscaling.
2. Scans public/images/ and writes lib/images.manifest.json with the real
   size of every derivative, which components/ui/Photo.tsx reads. Image
   sizes are never typed by hand.
The first hero and destination files came already cut from
landfall/prototype/ (tools/images.py there); from round 5 the hero and
destinations topics go through this script too. A key whose original is
not in assets-src is skipped and its existing files are only listed.
Usage, from landfall/site/: python -I tools/images.py [key ...]
(with keys, only those are cut again; the manifest is always rebuilt from every file)
Add a group's photos to CROPS with its topic folder, aspect and focal point.
"""
import json
import os
import re
import sys

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
SRC = os.path.join(SITE, "assets-src")
PUB = os.path.join(SITE, "public", "images")

# topic/name: (aspect w, aspect h, focal x %, focal y %, widths, fallback width)
CROPS = {
    # Home, How Landfall books (spec 2b: 4:3, radius 16)
    # Group H: hotel and room photos (stand-ins for Duffel's in the demo), 3:2 for the grid, cards and rails
    **{"hotels/" + n: (3, 2, 50, fy, [480, 800, 1200, 1600], 800) for n, fy in [
        ("cl-roof-terrace", 58), ("cl-rooftops", 62), ("cl-lane", 55), ("cl-courtyard", 62), ("cl-courtyard-night", 50),
        ("cl-lounge", 55), ("cl-window-river", 52), ("cl-courtyard-double", 52), ("cl-suite-bridge-view", 44), ("cl-bathroom", 62),
        ("cv-riverfront", 50), ("cv-lobby", 50), ("cv-double", 55), ("cv-twin", 50),
        ("pq-courtyard", 58), ("pq-garden-double", 50), ("pq-twin", 62),
        ("lr-hilltop", 60), ("lr-double", 50), ("lr-triple", 50),
        ("rl-street", 55), ("rl-loft", 50), ("rl-kitchen", 62), ("rl-stair", 58),
        ("at-facade", 50), ("at-double", 50), ("at-twin", 50),
        ("hk-skytree-window", 50), ("hk-double", 50), ("hk-river-twin", 55),
        ("hh-rooftop-view", 50), ("hh-facade", 50), ("hh-loft-king", 50), ("hh-loft-double", 50)]},
    # Group H: About banner (21:9), 404 and Contact (3:2), the image rule
    "pages/quay-colunas": (3, 2, 50, 42, [800, 1400, 2000], 1400),
    # Round 3, Developer A: the Lisbon fares banner (3:2, uncropped, the banner places it by object-position)
    # Round 3, Developer A: city water photos for the home rails, banners and the route board (4:3, the image rule)
    **{"home/" + n: (4, 3, fx, fy, [480, 800, 1200, 1600], 800) for n, fx, fy in [
        ("barcelona-sea", 50, 55), ("paris-pont-neuf", 50, 58), ("amsterdam-canal", 50, 62), ("athens-mikrolimano", 50, 50), ("bangkok-river", 50, 58),
        ("toronto-lake", 50, 55), ("los-angeles-pier", 50, 55), ("buenos-aires-madero", 50, 55),
        ("copenhagen-nyhavn", 50, 55), ("reykjavik-harpa", 50, 55), ("dubai-marina", 50, 55), ("marrakech-riad-pool", 50, 60), ("nairobi-park", 50, 55)]},
    # Round 5 (refine-r5.md 11.2): property type tiles, 3:4 portrait
    "types/guesthouse-riad-pool": (3, 4, 50, 60, [400, 600, 900], 600),
    # Round 5 (refine-r5.md 11.2 to 11.4), originals downloaded 2026-11-22. Focal points checked on the cuts.
    # Hero slides: 3200 for 1440 at DPR 2 with the 1.125 scroll zoom
    "hero/lisbon-alfama-river": (3, 2, 50, 50, [960, 1600, 2400, 3200], 1600),
    # Cape Town: Table Mountain over the city (F1po0flco3k) leads the hero, because at 16:10 the search card
    # covers the mountain in the Bloubergstrand photo; Bloubergstrand takes the small flights banner instead
    "hero/cape-town-table-mountain": (3, 2, 50, 55, [960, 1600, 2400, 3200], 1600),
    "hero/new-york-lower-manhattan": (8, 5, 58, 55, [960, 1600, 2400, 3200], 1600),
    # 2026-12-03: two African cities join the hero (Varun: Lagos and Cairo). Both are cut tighter from the
    # top (BOX below) so the skyline sits under the search card at 1025 to 1920, as Cape Town's does
    "hero/lagos-lagoon-civic-towers": (3, 2, 50, 50, [960, 1600, 2400, 3200], 1600),
    "hero/cairo-nile-felucca": (3, 2, 50, 50, [960, 1600, 2400, 3200], 1600),
    # Register, forgot and reset pages (4:5 portrait)
    "auth/cape-town-clifton": (4, 5, 42, 50, [480, 800, 1200, 1600], 800),
    "auth/new-york-one-wtc": (4, 5, 44, 45, [480, 800, 1200, 1600], 800),
    # Trending destinations (3:2)
    "destinations/tokyo-tower-day": (3, 2, 52, 50, [480, 800, 1200, 1600], 800),
    "destinations/new-york-one-wtc": (3, 2, 50, 55, [480, 800, 1200, 1600], 800),
    "destinations/rome-colosseum": (3, 2, 50, 55, [480, 800, 1200, 1600], 800),
    # City rails, route board and small banners (4:3)
    **{"home/" + n: (4, 3, fx, fy, [480, 800, 1200, 1600], 800) for n, fx, fy in [
        ("new-york-hudson", 45, 55), ("tokyo-tower-golden", 60, 50), ("rome-colosseum-golden", 50, 55),
        ("miami-ocean-drive", 50, 55), ("cancun-hotel-zone", 50, 50), ("rio-sugarloaf-day", 50, 55),
        ("singapore-merlion", 55, 55), ("sydney-opera-house", 50, 50), ("mexico-city-bellas-artes", 50, 50)]},
    "home/cape-town-bloubergstrand": (4, 3, 40, 50, [480, 800, 1200], 800),
    # Flights big deal banner (3:2)
    "home/lisbon-tram-baixa": (3, 2, 50, 56, [480, 800, 1200, 1600, 2000], 1200),
    # Property type tiles (3:4 portrait)
    **{"types/" + n: (3, 4, fx, fy, [400, 600, 900], 600) for n, fx, fy in [
        ("hotel-white-modern", 50, 50), ("resort-infinity-pool", 55, 55), ("boutique-bedroom", 48, 55),
        ("apartment-living-room", 45, 55), ("aparthotel-city-view", 50, 50)]},
    # Pages: Contact, About banner (21:9), 404 and the home coming-soon panel, Trips empty states
    "pages/wing-over-mountains": (21, 9, 50, 38, [800, 1200, 1600, 2400, 2800], 1200),  # 2800: the 1248 banner at DPR 2
    "pages/window-wing-coast": (3, 2, 50, 50, [800, 1400, 2000, 2800, 3200], 1400),  # 3200: the 404 at 1440, DPR 2
    "pages/packing-suitcase": (4, 3, 50, 50, [480, 800, 1200], 800),
    "pages/airport-window": (4, 3, 45, 50, [480, 800, 1200], 800),
    # Stay card leads, the property pool by type (11.3, 4:3)
    **{"stays/" + n: (4, 3, fx, fy, [480, 800, 1200], 800) for n, fx, fy in [
        ("room-balcony-trees", 50, 50), ("room-white-bed", 56, 55), ("resort-palm-pool", 50, 50),
        ("pool-turquoise-sea", 45, 50), ("apartment-kitchen-shelves", 50, 50)]},
    # New home blocks and the Help Center hub (11.4)
    "why/wing-over-clouds": (4, 3, 50, 55, [480, 800, 1200, 1600], 800),
    "benefits/packing-suitcase": (16, 9, 50, 50, [480, 800, 1200], 800),
    "benefits/airport-window": (16, 9, 45, 50, [480, 800, 1200], 800),
    "benefits/terminal-bright": (16, 9, 50, 50, [480, 800, 1200], 800),
    "help/departures-board": (3, 2, 50, 45, [480, 800, 1200, 1600], 800),
}

# A cut taken from another key's original (no second copy in assets-src)
SOURCE = {
    "types/guesthouse-riad-pool": "home/marrakech-riad-pool",
    "destinations/new-york-one-wtc": "auth/new-york-one-wtc",
    "benefits/packing-suitcase": "pages/packing-suitcase",
    "benefits/airport-window": "pages/airport-window",
}


# A region of the original (left, top, right, bottom as fractions) taken before the aspect cut
BOX = {
    # Civic Towers at the left third, the lagoon to the right; the pink block at the far left goes
    "hero/lagos-lagoon-civic-towers": (0.325, 0.0, 1.0, 0.8),
    # the Cairo Tower at the left, the felucca and the towers to the right; less of the foreground water
    "hero/cairo-nile-felucca": (0.04, 0.0, 0.834, 0.795),
}


def crop(im, aw, ah, fx, fy):
    w, h = im.size
    if w / h > aw / ah:
        nw, nh = round(h * aw / ah), h
    else:
        nw, nh = w, round(w * ah / aw)
    left = min(max(round(w * fx / 100 - nw / 2), 0), w - nw)
    top = min(max(round(h * fy / 100 - nh / 2), 0), h - nh)
    return im.crop((left, top, left + nw, top + nh))


ONLY = set(sys.argv[1:])
for key, (aw, ah, fx, fy, widths, fbw) in CROPS.items():
    if ONLY and key not in ONLY:
        continue
    topic, name = key.split("/")
    st, sn = SOURCE.get(key, key).split("/")
    src = os.path.join(SRC, st, sn + ".jpg")
    if not os.path.exists(src):
        continue
    os.makedirs(os.path.join(PUB, topic), exist_ok=True)
    im = Image.open(src).convert("RGB")
    if key in BOX:
        l, t, r, b = BOX[key]
        im = im.crop((round(im.width * l), round(im.height * t), round(im.width * r), round(im.height * b)))
    im = crop(im, aw, ah, fx, fy)
    for tw in widths:
        if tw > im.width:
            continue
        im.resize((tw, round(im.height * tw / im.width)), Image.LANCZOS).save(
            os.path.join(PUB, topic, "%s-%d.webp" % (name, tw)), "WEBP", quality=78, method=6)
    fw = min(fbw, im.width)
    im.resize((fw, round(im.height * fw / im.width)), Image.LANCZOS).save(
        os.path.join(PUB, topic, "%s-%d.jpg" % (name, fw)), "JPEG", quality=80, optimize=True, progressive=True)

manifest = {}
pat = re.compile(r"^(.*)-(\d+)\.(webp|jpg)$")
for topic in sorted(os.listdir(PUB)):
    folder = os.path.join(PUB, topic)
    if not os.path.isdir(folder):
        continue
    for f in sorted(os.listdir(folder)):
        m = pat.match(f)
        if not m:
            continue
        name, _, ext = m.groups()
        w, h = Image.open(os.path.join(folder, f)).size
        e = manifest.setdefault(topic + "/" + name, {"webp": [], "fallback": None})
        if ext == "webp":
            e["webp"].append([w, h])
        else:
            e["fallback"] = {"src": "/images/%s/%s" % (topic, f), "w": w, "h": h}
for e in manifest.values():
    e["webp"].sort()
with open(os.path.join(SITE, "lib", "images.manifest.json"), "w") as fh:
    json.dump(manifest, fh, indent=1)
print(len(manifest), "images in the manifest")
