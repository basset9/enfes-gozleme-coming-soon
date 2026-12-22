# Splits Mert's photo 2020-10-22_gozleme-2020-08.jpeg into the pieces for the menu
# scroll scene: the whole photo shows first, then the gözleme pieces and the lemon
# break apart along their real seams while the background fades.
# Usage: python3 -I scripts/cut-gozleme-plate.py <photo> <out-dir>
# Writes plate-base.webp, plate-<name>.webp and plate-pieces.json (positions in %). The pieces sit on
# white: the dark festival background behind the plate is removed.
import colorsys
import json
import math
import sys

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

src, outdir = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
W, H = im.size

# Warm, consistent grade for the whole photo, so the pieces match the background.
im = ImageEnhance.Color(im).enhance(1.1)
im = ImageEnhance.Contrast(im).enhance(1.05)
r, g, b = im.split()
im = Image.merge("RGB", (r.point(lambda v: min(255, int(v * 1.03))), g, b.point(lambda v: int(v * 0.95))))

# Hand-drawn outlines along the seams between pieces, in source pixels (960 x 1280).
# Drawn in order: later shapes sit on top of earlier ones.
PIECES = [
    ("back-left", [(200, 335), (300, 228), (500, 238), (670, 282), (690, 330), (545, 360), (512, 420), (480, 478), (300, 455), (170, 445), (160, 400)]),
    ("back-right", [(665, 280), (820, 245), (960, 222), (960, 362), (800, 346), (690, 332)]),
    ("middle", [(0, 455), (100, 440), (250, 448), (420, 478), (540, 518), (600, 568), (615, 632), (560, 694), (400, 680), (200, 655), (0, 648)]),
    ("under", [(0, 648), (200, 655), (400, 680), (560, 694), (520, 760), (500, 800), (420, 820), (250, 790), (100, 735), (0, 700)]),
    ("front-left", [(0, 700), (100, 735), (250, 790), (420, 822), (495, 800), (505, 868), (600, 918), (560, 1080), (520, 1280), (0, 1280)]),
    ("right", [(560, 694), (620, 640), (800, 640), (960, 655), (960, 845), (850, 832), (700, 875), (600, 900), (500, 868), (495, 800), (520, 760)]),
    ("front-right", [(600, 900), (700, 875), (850, 832), (960, 845), (960, 1280), (520, 1280), (560, 1080)]),
    ("lemon", [(510, 405), (545, 352), (650, 335), (800, 342), (905, 352), (938, 385), (950, 470), (944, 570), (915, 630), (800, 638), (700, 614), (620, 582), (565, 532), (525, 472)]),
]

# The dark grass and festival behind the plate: dark or green pixels connected to the top
# edge of the photo. They are taken out of every piece, so the food sits on white.
dark = Image.new("L", (W, H), 0)
dp, px = dark.load(), im.load()
for y in range(0, 560):
    for x in range(W):
        r_, g_, b_ = px[x, y]
        h, s_, v = colorsys.rgb_to_hsv(r_ / 255, g_ / 255, b_ / 255)
        if v < 0.42 or (0.17 < h < 0.45 and s_ > 0.25 and v < 0.75):
            dp[x, y] = 255
dark = dark.filter(ImageFilter.MedianFilter(5))
for seed in [(x, 3) for x in range(0, W, 40)]:
    if dark.getpixel(seed) == 255:
        ImageDraw.floodfill(dark, seed, 128)
behind = dark.point(lambda v: 255 if v == 128 else 0).filter(ImageFilter.MaxFilter(3))

# --- Natural outlines -------------------------------------------------------------
# The hand-drawn outlines are straight lines. To look like torn and cut bread, each edge
# is split into short steps with a little wobble, and corners are rounded. The wobble
# depends only on where a point is, so two pieces that share a seam get the same wobble
# and still fit together at the start. Edges on the photo's border are pulled inward,
# so no piece keeps a straight cut where the photo ends.
EDGE_PULL = 26


def wobble(x, y, amp):
    v = math.sin(x * 0.019 + y * 0.015) * 0.55 + math.sin(x * 0.043 - y * 0.037 + 1.7) * 0.3
    v += math.sin(x * 0.09 + y * 0.07 + 0.6) * 0.15
    return v * amp


def pull_in(p):
    x, y = p
    j = wobble(x, y, 8)
    if x <= 0:
        x = EDGE_PULL + j
    if x >= W:
        x = W - EDGE_PULL + j
    if y >= H:
        y = H - EDGE_PULL + j
    return (x, y)


def on_border(a, b):
    return (a[0] == b[0] and a[0] in (0, W)) or (a[1] == b[1] and a[1] == H)


def natural(poly):
    pts = []
    n = len(poly)
    for i in range(n):
        a, b = poly[i], poly[(i + 1) % n]
        border = on_border(a, b)
        a2, b2 = pull_in(a), pull_in(b)
        c0, c1 = (a2, b2) if a2 <= b2 else (b2, a2)
        length = math.dist(c0, c1)
        steps = max(1, int(length / 10))
        nx, ny = (-(c1[1] - c0[1]) / (length or 1), (c1[0] - c0[0]) / (length or 1))
        seg = []
        for k in range(steps):
            t = k / steps
            x = c0[0] + (c1[0] - c0[0]) * t
            y = c0[1] + (c1[1] - c0[1]) * t
            amp = 14 if border else 5
            w = wobble(x, y, amp) * math.sin(math.pi * t) if k else 0
            seg.append((x + nx * w, y + ny * w))
        seg.append(c1)
        if (a2, b2) != (c0, c1):
            seg = seg[::-1]
        pts.extend(seg[:-1])
    # Chaikin smoothing: rounds the corners
    for _ in range(2):
        sm = []
        for i in range(len(pts)):
            p, q = pts[i], pts[(i + 1) % len(pts)]
            sm.append((p[0] * 0.75 + q[0] * 0.25, p[1] * 0.75 + q[1] * 0.25))
            sm.append((p[0] * 0.25 + q[0] * 0.75, p[1] * 0.25 + q[1] * 0.75))
        pts = sm
    return pts


out = {"source": [W, H], "pieces": []}
for name, poly in PIECES:
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(natural(poly), fill=255)
    # 1px grow and a soft edge, so neighbouring pieces meet without a visible seam.
    m = ImageChops.subtract(m, behind)
    if name == "lemon":
        # Keep only the lemon itself: yellow flesh and rind, not the bread under it.
        keep = Image.new("L", (W, H), 0)
        kp = keep.load()
        x0, y0, x1, y1 = m.getbbox()
        for yy in range(y0, y1):
            for xx in range(x0, x1):
                r_, g_, b_ = px[xx, yy]
                h, s_, v = colorsys.rgb_to_hsv(r_ / 255, g_ / 255, b_ / 255)
                if (0.09 < h < 0.2 and s_ > 0.33 and v > 0.55) or (v > 0.93 and s_ < 0.3):
                    kp[xx, yy] = 255
        keep = keep.filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))
        m = ImageChops.multiply(m, keep)
    m = m.filter(ImageFilter.MedianFilter(5))
    m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    box = m.getbbox()
    piece = im.copy()
    piece.putalpha(m)
    piece = piece.crop(box)
    piece.save(f"{outdir}/plate-{name}.webp", quality=86, method=6)
    xs = [p[0] for p in poly]
    ys = [p[1] for p in poly]
    out["pieces"].append(
        {
            "name": name,
            "src": f"plate-{name}.webp",
            "left": round(box[0] / W * 100, 2),
            "top": round(box[1] / H * 100, 2),
            "width": round((box[2] - box[0]) / W * 100, 2),
            "cx": round(sum(xs) / len(xs) / W * 100, 1),
            "cy": round(sum(ys) / len(ys) / H * 100, 1),
        }
    )
# The base: the whole food area as one image, under the pieces. It fills the small cracks
# between pieces at the start, then fades as the pieces move apart. Transparent outside.
base = Image.new("L", (W, H), 0)
bd = ImageDraw.Draw(base)
for _, poly in PIECES:
    bd.polygon(natural(poly), fill=255)
base = base.filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.MinFilter(21))
base = ImageChops.subtract(base, behind).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
b_img = im.copy()
b_img.putalpha(base)
bb = base.getbbox()
b_img.crop(bb).save(f"{outdir}/plate-base.webp", quality=84, method=6)
out["base"] = {
    "src": "plate-base.webp",
    "left": round(bb[0] / W * 100, 2),
    "top": round(bb[1] / H * 100, 2),
    "width": round((bb[2] - bb[0]) / W * 100, 2),
}
json.dump(out, open(f"{outdir}/plate-pieces.json", "w"), indent=1)
print(json.dumps(out["pieces"]))
