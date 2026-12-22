# Splits Mert's photo 2020-10-22_gozleme-2020-08.jpeg into the pieces for the menu
# scroll scene: the whole photo shows first, then the gözleme pieces and the lemon
# break apart along their real seams while the background fades.
# Usage: python3 -I scripts/cut-gozleme-plate.py <photo> <out-dir>
# Writes plate-<name>.webp and plate-pieces.json (positions in %). The pieces sit on
# white: the dark festival background behind the plate is removed.
import colorsys
import json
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
    ("lemon", [(510, 405), (545, 352), (650, 335), (800, 342), (960, 358), (960, 648), (800, 642), (650, 612), (562, 545), (515, 475)]),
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

out = {"source": [W, H], "pieces": []}
for name, poly in PIECES:
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    # 1px grow and a soft edge, so neighbouring pieces meet without a visible seam.
    m = ImageChops.subtract(m, behind)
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
json.dump(out, open(f"{outdir}/plate-pieces.json", "w"), indent=1)
print(json.dumps(out["pieces"]))
