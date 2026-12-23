# Painted detail in canonical face space: x 0..0.7 (mirrored), y 6.3..7.7. Left half boy, right half girl. R lips, G brows, B lid line and creases.
import numpy as np, cv2
S=731; W=512; H=1024; SS=2
rng=np.random.default_rng(5)
def P(pts): return np.array([[x*S,(7.7-y)*S] for x,y in pts],np.float32)
def smooth(p,n=80):   # Catmull-Rom through the points
    p=np.asarray(p,float); q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); o=[]
    for i in range(1,len(q)-2):
        for t in np.linspace(0,1,n//(len(p)-1),endpoint=False):
            a,b,c,d=q[i-1:i+3]; o.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
    return np.array(o+[p[-1]])
def poly(im,pts,v=255): cv2.fillPoly(im,[np.round(P(pts)*SS*16).astype(np.int32)],v,cv2.LINE_AA,4)
def line(im,pts,w0,w1,v=255):
    p=P(pts)*SS; n=len(p)
    for i in range(n-1): w=w0+(w1-w0)*i/(n-1); cv2.line(im,tuple(np.round(p[i]*16).astype(int).tolist()),tuple(np.round(p[i+1]*16).astype(int).tolist()),v,max(1,int(round(w*SS))),cv2.LINE_AA,4)
def half(girl):
    z=lambda:np.zeros((H*SS,W*SS),np.uint8); L,B,D=z(),z(),z()
    up=smooth([(-.01,6.680),(.035,6.690),(.075,6.702),(.13,6.690),(.20,6.660),(.25,6.630),(.274,6.611)]); lo=smooth([(.274,6.609),(.24,6.575),(.19,6.548),(.12,6.533),(.05,6.527),(-.01,6.526)])
    poly(L,np.vstack([up,lo])); L=cv2.GaussianBlur(L,(0,0),6*SS)
    c=smooth([(.105,7.474),(.18,7.497),(.28,7.520),(.38,7.528),(.47,7.505),(.550,7.452)],200) if not girl else smooth([(.115,7.480),(.18,7.503),(.28,7.532),(.385,7.543),(.47,7.515),(.550,7.456)],200)
    n=900 if not girl else 620; th=.030 if not girl else .018
    for k in range(n):       # brow hairs, one by one
        t=rng.random()**1.05; i=min(len(c)-2,int(t*(len(c)-1))); a=c[i]; d=c[i+1]-c[i]; d/=np.linalg.norm(d); nn=np.array([-d[1],d[0]]); w=th*(.62+.75*np.sin(min(1,t*1.7+.12)*np.pi*.62))*(1-.80*max(0,t-.45)/.55)
        o=(rng.random()-.5)*w*1.15; ang=(.85*(1-t)**1.6+.10)-(.55 if o>0 else -.12)*t; dr=d*np.cos(ang)+nn*np.sin(ang); l=.036*(1-.35*t)*(.7+.6*rng.random()); p0=a+nn*o-dr*l*.4
        line(B,[p0,p0+dr*l*.55+d*l*.04,p0+dr*l+d*l*.12],1.7,.8,int(120+110*rng.random()))
    s=cv2.GaussianBlur(B,(0,0),4*SS); B=np.clip(B.astype(float)*.75+s*.75,0,255).astype(np.uint8)
    lid=smooth([(.163,7.266),(.20,7.298),(.26,7.327),(.34,7.337),(.40,7.326),(.437,7.303),(.450,7.290)]); line(D,lid,7 if not girl else 9,11 if not girl else 17,255)
    if girl: line(D,smooth([(.43,7.308),(.455,7.303),(.482,7.318)],30),12,2,255)
    line(D,smooth([(.17,7.258),(.23,7.243),(.31,7.236),(.40,7.250),(.445,7.285)]),3,6,110); D=cv2.GaussianBlur(D,(0,0),1.6*SS)
    E=z(); line(E,smooth([(.185,7.315),(.24,7.360),(.33,7.383),(.42,7.365),(.485,7.312)]),4,5,120); E=cv2.GaussianBlur(E,(0,0),3.2*SS); D=np.maximum(D,E)
    line(M:=z(),smooth([(-.01,6.608),(.10,6.610),(.20,6.612),(.272,6.609)]),5,4,170); D=np.maximum(D,cv2.GaussianBlur(M,(0,0),2*SS))
    return [cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA) for a in (L,B,D)]
def png():
    a,b=half(0),half(1); im=np.stack([np.hstack([a[k],b[k]]) for k in (2,1,0)],-1); cv2.imwrite('shots/mask.png',im); return cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88])[1].tobytes()
if __name__=='__main__': print(len(png()))
