import json, base64, io
from PIL import Image, ImageDraw
B = json.load(open('../bldgs.json'))
THATCH=((214,170,92),(160,112,52)); TILE=((178,74,58),(118,44,36)); SLATE=((96,108,124),(62,70,84)); WOOD=((150,100,58),(96,62,36))
WHITE=(232,224,206); STONE=((168,164,152),(120,116,108)); TIMBER=(92,60,36); DOOR=(70,44,28); WIN=(52,74,110); OUT=(48,30,22)
T={ # id: (name, roof, wall, prompt)
 "75,41":("mill",THATCH,"stone","Calder Mill, a small country watermill with a stone ground floor, a timber upper floor and a thatched roof"),
 "130,48":("east1",TILE,"white","a narrow timber-framed town house with a red tiled roof"),
 "55,49":("weaver",THATCH,"white","the weaver's two-storey timber-framed cottage with a thatched roof"),
 "100,49":("barn",WOOD,"wood","a big wooden barn with wide double doors and a shingled roof"),
 "107,49":("singer",SLATE,"white","a neat cottage with a slate roof and flower boxes"),
 "118,50":("round1",THATCH,"stone","a round stone house with a conical thatched roof"),
 "118,56":("round2",THATCH,"stone","a round stone house with a conical thatched roof and a wooden door"),
 "118,63":("round3",THATCH,"stone","a round stone house with a conical thatched roof"),
 "67,51":("hall",TILE,"wood","the hunters' branch hall, a big two-storey timber hall with a red tiled roof, a green banner over the wide double door"),
 "78,51":("smithy",TILE,"stone","the village smithy, stone walls, a big chimney and a red tiled roof"),
 "83,51":("inn",TILE,"white","the village inn, a two-storey timber-framed building with a red tiled roof and a hanging sign by the door"),
 "130,55":("east2",SLATE,"white","a narrow town house with a slate roof"),
 "55,57":("cat",THATCH,"white","a small thatched cottage"),
 "105,62":("bakery",TILE,"white","the village bakery, a timber-framed shop with a red tiled roof, a striped awning and bread in the window"),
 "55,64":("gatehouse",SLATE,"stone","a small stone gatehouse with a slate roof"),
 "55,70":("tanners",THATCH,"white","the Tanners' modest thatched cottage"),
 "101,70":("granary",WOOD,"wood","a long wooden granary and storehouse with a shingled roof"),
 "75,71":("cott1",THATCH,"white","a thatched cottage"),
 "93,72":("shed",WOOD,"wood","a small wooden shed"),
 "130,72":("east3",TILE,"white","a small town house with a red tiled roof"),
 "119,73":("store",TILE,"stone","a large stone farmhouse with a red tiled roof"),
 "82,74":("notbuying",THATCH,"white","a small thatched cottage"),
 "87,74":("snoring",TILE,"white","a small cottage with a red tiled roof"),
 "64,75":("boots",TILE,"white","a large two-storey timber-framed house with a red tiled roof"),
 "53,76":("cott2",THATCH,"white","a thatched cottage with a vegetable patch wall"),
 "82,78":("burnt",THATCH,"white","a small thatched cottage"),
 "79,104":("pruett",THATCH,"stone","Pruett's farmhouse, stone walls and a thatched roof"),
}
out={}
for b in B:
    key=f'{b["x0"]},{b["y0"]}'; name,roof,wall,prompt=T[key]
    W=b["w"]*32; H=b["h"]*32+16
    im=Image.new('RGB',(W,H),(255,255,255)); d=ImageDraw.Draw(im)
    wallh=min(56, max(40, int(H*0.42)))
    wt=H-wallh
    wc = WHITE if wall=="white" else STONE[0] if wall=="stone" else WOOD[0]
    d.rectangle([2,wt,W-3,H-1],fill=wc,outline=OUT)
    if wall=="white":
        for x in range(2,W-2,24): d.line([x,wt,x,H-1],fill=TIMBER,width=3)
        d.line([2,wt+wallh//2,W-3,wt+wallh//2],fill=TIMBER,width=3)
    # roof: gable seen from above: lighter left half, darker right half
    rt=4; d.polygon([(0,wt+8),(4,rt),(W-5,rt),(W-1,wt+8)],fill=roof[0],outline=OUT)
    d.polygon([(W//2,rt),(W-5,rt),(W-1,wt+8),(W//2,wt+8)],fill=roof[1])
    d.line([W//2,rt,W//2,wt+8],fill=OUT,width=1)
    # windows
    for fx in (0.2,0.8):
        cx=int(W*fx); d.rectangle([cx-6,wt+10,cx+6,wt+22],fill=WIN,outline=OUT)
    if b["door"] is not None:
        cx=int((b["door"]-b["x0"]+0.5)*32); d.rectangle([cx-11,H-38,cx+11,H-1],fill=DOOR,outline=OUT)
    im.save(f'plan_{name}.png')
    q=im.quantize(colors=16, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE); bio=io.BytesIO(); q.save(bio,'PNG',optimize=True)
    s=base64.b64encode(bio.getvalue()).decode(); open(f'plan_{name}.b64','w').write(s)
    out[name]=dict(key=key,W=W,H=H,door=b["door"],x0=b["x0"],w=b["w"],prompt=prompt,b64len=len(s))
json.dump(out,open('plans.json','w'),indent=1)
for k,v in out.items(): print(k,v['W'],v['H'],v['b64len'])
