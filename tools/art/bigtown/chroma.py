import numpy as np, sys
from PIL import Image
from skimage import color
def transfer(edit_p, orig_p, out_p, sat=0.85, lmix=0.0, blur=1.0):
    e=np.asarray(Image.open(edit_p).convert("RGB"),dtype=np.float64)/255
    o=Image.open(orig_p).convert("RGB").resize((e.shape[1],e.shape[0]),Image.NEAREST)
    o=np.asarray(o,dtype=np.float64)/255
    le=color.rgb2lab(e); lo=color.rgb2lab(o)
    from scipy.ndimage import gaussian_filter
    ab=np.stack([gaussian_filter(lo[...,i],blur) for i in (1,2)],-1)*sat
    L=le[...,0]*(1-lmix)+lo[...,0]*lmix
    out=color.lab2rgb(np.dstack([L,ab]))
    img=Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
    img=img.quantize(colors=48,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE).convert("RGB")
    img.save(out_p); return img
if __name__=="__main__":
    transfer(sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4]),float(sys.argv[5]))
