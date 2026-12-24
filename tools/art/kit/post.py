import json, numpy as np
from PIL import Image
from collections import deque
P=json.load(open('plans.json'))
res={}
for name,p in P.items():
    try: im=Image.open(f'out_{name}.png').convert('RGBA')
    except FileNotFoundError: print('missing',name); continue
    a=np.array(im); H,W=a.shape[:2]
    # flood-fill near-white (or already transparent) background from the border
    bg=np.zeros((H,W),bool); white=((a[...,:3].min(-1)>226)|(a[...,3]<20))
    q=deque([(y,x) for y in range(H) for x in (0,W-1)]+[(y,x) for x in range(W) for y in (0,H-1)])
    while q:
        y,x=q.popleft()
        if y<0 or x<0 or y>=H or x>=W or bg[y,x] or not white[y,x]: continue
        bg[y,x]=True; q.extend([(y+1,x),(y-1,x),(y,x+1),(y,x-1)])
    a[bg,3]=0
    # door: darkest column run in the bottom 40 px
    door=None
    if p['door'] is not None:
        sub=a[H-40:H-2,:,:]; dark=((sub[...,:3].astype(int).sum(-1)<200)&(sub[...,3]>0)).sum(0)
        expect=int((p['door']-p['x0']+0.5)*32)
        best=None
        for c in range(6,W-6):
            s=dark[max(0,c-10):c+10].sum() - abs(c-expect)*0.5
            if best is None or s>best[0]: best=(s,c)
        door=best[1]/W
    out=Image.fromarray(a,'RGBA')
    q2=out.quantize(colors=48, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    q2.save(f'/home/claude/elementals-unbound/artpx/kit_{name}.png', optimize=True)
    res[name]=dict(key=p['key'],door=None if door is None else round(door,3),expect=None if p['door'] is None else round((p['door']-p['x0']+0.5)/p['w'],3))
json.dump(res,open('post.json','w'),indent=1)
for k,v in res.items(): print(k,v)
