import numpy as np
from PIL import Image
def scale2x(a):
    H,W=a.shape[:2]; p=np.pad(a,((1,1),(1,1),(0,0)),mode='edge')
    B=p[0:H,1:W+1]; D=p[1:H+1,0:W]; E=p[1:H+1,1:W+1]; F=p[1:H+1,2:W+2]; Hh=p[2:H+2,1:W+1]
    eq=lambda x,y:(x==y).all(-1)
    c=~eq(B,Hh)&~eq(D,F)
    e0=np.where((c&eq(D,B))[...,None],D,E); e1=np.where((c&eq(B,F))[...,None],F,E)
    e2=np.where((c&eq(D,Hh))[...,None],D,E); e3=np.where((c&eq(Hh,F))[...,None],F,E)
    o=np.zeros((H*2,W*2,a.shape[2]),a.dtype); o[0::2,0::2]=e0; o[0::2,1::2]=e1; o[1::2,0::2]=e2; o[1::2,1::2]=e3; return o
def scale3x(a):
    H,W=a.shape[:2]; p=np.pad(a,((1,1),(1,1),(0,0)),mode='edge')
    A=p[0:H,0:W];B=p[0:H,1:W+1];C=p[0:H,2:W+2];D=p[1:H+1,0:W];E=p[1:H+1,1:W+1];F=p[1:H+1,2:W+2];G=p[2:H+2,0:W];Hh=p[2:H+2,1:W+1];I=p[2:H+2,2:W+2]
    eq=lambda x,y:(x==y).all(-1); w=lambda m,x:np.where(m[...,None],x,E)
    c=~eq(B,Hh)&~eq(D,F)
    o=[w(c&eq(D,B),D), w(c&((eq(D,B)&~eq(E,C))|(eq(B,F)&~eq(E,A))),B), w(c&eq(B,F),F),
       w(c&((eq(D,B)&~eq(E,G))|(eq(D,Hh)&~eq(E,A))),D), E, w(c&((eq(B,F)&~eq(E,I))|(eq(Hh,F)&~eq(E,C))),F),
       w(c&eq(D,Hh),D), w(c&((eq(D,Hh)&~eq(E,I))|(eq(Hh,F)&~eq(E,G))),Hh), w(c&eq(Hh,F),F)]
    out=np.zeros((H*3,W*3,a.shape[2]),a.dtype)
    for i in range(9): out[i//3::3,i%3::3]=o[i]
    return out
