"""Prepare the menu scroll scene's frames from Zine's cut-out photos, full plate to empty.

Usage: python3 -I scripts/prepare-plate-frames.py public/images first.png second.png ...
Each PNG already has a transparent background. The empty space above the food is cropped,
the frames are sized to 1100px wide and saved as plate-eat-N.webp, in the order given.
"""
import sys, numpy as np
from PIL import Image
srcs=sys.argv[2:]; out=sys.argv[1]
TOP=470
for i,s in enumerate(srcs,1):
    im=Image.open(s).convert('RGBA')
    im=im.crop((0,TOP,im.width,im.height))
    w=1100; h=round(im.height*w/im.width)
    im=im.resize((w,h),Image.LANCZOS)
    im.save(f'{out}/plate-eat-{i}.webp','WEBP',quality=80,method=6,alpha_quality=90)
    if i==1:
        a=np.asarray(im).astype(int)
        r,g,b,al=a[...,0],a[...,1],a[...,2],a[...,3]
        m=(al>200)&(r>200)&(g>170)&(b<90)
        ys,xs=np.where(m); print('lemon', xs.mean()/w*100, ys.mean()/h*100, m.sum(), 'size',w,h)
