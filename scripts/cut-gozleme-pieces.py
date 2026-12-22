# Cuts the gozleme pieces for the menu scroll scene out of Mert's photo
# 2020-10-22_gozleme-2020-10.jpeg. Usage: python3 scripts/cut-gozleme-pieces.py <photo> <out-dir>
# Piece outlines are drawn by hand; outer edges are snapped to the bread against the white plate.
import sys, json
from PIL import Image, ImageDraw, ImageFilter, ImageChops, ImageEnhance
import colorsys
src, outdir = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")
W, H = im.size
OY = 380  # polygons below are in crop coords (y offset 380)
PIECES = {
  "piece-1": [(0,356),(150,342),(330,355),(540,385),(530,470),(518,592),(300,548),(140,520),(0,505)],
  "piece-2": [(0,512),(140,522),(300,552),(518,594),(596,610),(602,700),(585,772),(450,762),(300,742),(180,692),(60,652),(0,622)],
  "piece-3": [(543,380),(700,345),(950,262),(960,265),(960,505),(830,528),(680,570),(592,575),(562,470)],
}
# plate/background test: bright, low saturation, not green
px = im.load()
def is_plate(r,g,b):
    h,s,v = colorsys.rgb_to_hsv(r/255,g/255,b/255)
    return s < 0.10 and v > 0.55
plate = Image.new("L",(W,H),0); pp = plate.load()
for y in range(OY, min(H, OY+860)):
    for x in range(W):
        r,g,b = px[x,y]
        if is_plate(r,g,b): pp[x,y]=255
plate = plate.filter(ImageFilter.MedianFilter(5))
def grade(img):
    img = ImageEnhance.Color(img).enhance(1.12)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    r,g,b = img.split()
    r = r.point(lambda v: min(255, int(v*1.04)))
    b = b.point(lambda v: int(v*0.94))
    return Image.merge("RGB",(r,g,b))
graded = grade(im)
pos = {}
for name, poly in PIECES.items():
    poly = [(x, y+OY) for x,y in poly]
    m = Image.new("L",(W,H),0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    # snap the outer edges to the bread: drop plate pixels inside the polygon
    m = ImageChops.subtract(m, plate)
    m = m.filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    m = m.filter(ImageFilter.GaussianBlur(1.2))
    bbox = m.getbbox()
    piece = graded.copy(); piece.putalpha(m)
    piece = piece.crop(bbox)
    # soft natural shadow
    pad = 30
    canvas = Image.new("RGBA",(piece.width+pad*2, piece.height+pad*2),(0,0,0,0))
    sh = Image.new("RGBA", piece.size, (40,25,10,0))
    sh.putalpha(piece.split()[3].point(lambda a: int(a*0.45)))
    sh_c = Image.new("RGBA", canvas.size, (0,0,0,0)); sh_c.paste(sh,(pad+6,pad+10),sh)
    sh_c = sh_c.filter(ImageFilter.GaussianBlur(9))
    canvas.alpha_composite(sh_c); canvas.alpha_composite(piece,(pad,pad))
    canvas.save(f"{outdir}/gozleme-{name}.png", optimize=True)
    canvas.save(f"{outdir}/gozleme-{name}.webp", quality=88, method=6)
    pos[name] = {"x": bbox[0]-pad, "y": bbox[1]-pad, "w": canvas.width, "h": canvas.height}
    print(name, canvas.size)

json.dump({"source": [W, H], "pieces": pos}, open(f"{outdir}/positions.json","w"), indent=1)
