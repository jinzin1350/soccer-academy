# Pieces that every part of the city uses. A part sets K.H (how high the street is at z) before it builds.
import random, json, sys, numpy as np
from geo import *; from houses import *
def ss(a,b,x): t=np.clip((np.asarray(x,float)-a)/(b-a),0,1); return t*t*(3-2*t)
g=Geo(); col=[]; fl=[]; marks={}; rnd=random.Random(11)
class K: H=staticmethod(lambda z:0*np.asarray(z,float)); cx=staticmethod(lambda z:0*np.asarray(z,float))
H=lambda z:K.H(z); cx=lambda z:K.cx(z)
def B(x,z,hw,hd,ry=0,y0=-9,y1=99): col.append(['b',x,z,hw,hd,ry,y0,y1])
def C(t): x,z,r,y0,y1=t; col.append(['c',x,z,r,y0,y1])
def floor(kind,pts,y=0,**k): fl.append(dict(k=kind,p=[[float(a),float(b)] for a,b in pts],y=y,**k))
def ground(mat,f0,f1,za,zb,c='#ffffff',dz=.5,dt=.6,y=None,uvs=None,lift=0,rotuv=0):
    n=max(1,round(abs(za-zb)/dz)); z=np.linspace(za,zb,n+1); a=f0(z)*np.ones_like(z); b=f1(z)*np.ones_like(z); m=max(1,round(np.max(b-a)/dt)); t=np.linspace(0,1,m+1); X=a[:,None]*(1-t)+b[:,None]*t; Z=np.repeat(z[:,None],m+1,1); Y=(H(Z) if y is None else np.full_like(Z,y))+lift
    s=SIZE[mat]; U=np.stack([(X-(cx(Z) if rotuv else 0))/s,-Z/s],-1); P=np.stack([X,Y,Z],-1).reshape(-1,3); dy=(H(Z-.1)-H(Z+.1))/.2 if y is None else np.zeros_like(Z); N=np.stack([np.zeros_like(Z),np.ones_like(Z),dy],-1).reshape(-1,3)
    i=(np.arange(n)[:,None]*(m+1)+np.arange(m)).ravel(); F=np.concatenate([np.stack([i,i+1,i+m+2],1),np.stack([i,i+m+2,i+m+1],1)]); g.add(mat,P,N,U.reshape(-1,2),F,c,2)
def parapet(pts,h=1.0,w=.5,posts=5.5,y=None,lampe=2,pl=0,mat='rough',seed=1,deep=-5):
    r=random.Random(seed); P=[np.array([p[0],0,p[1]],float) for p in pts]; 
    for a,b in zip(P,P[1:]):
        l=np.linalg.norm(b-a); ry=np.arctan2(-(b-a)[2],(b-a)[0]); m=(a+b)/2; ya=(y if y is not None else float(min(H(a[2]),H(b[2])))); yb=(y if y is not None else float(max(H(a[2]),H(b[2]))))
        with g.push(m[0],0,m[2],ry): g.box(mat,0,ya+deep,0,l+.02,yb-ya+h-deep,w,'#ecdcb8',skip='u');g.box('stone',0,yb+h,0,l+.04,.14,w+.16,STONE)
        B(m[0],m[2],l/2,w/2,ry,ya+max(-6,deep-.2),yb+h)
def post(x,z,y,lamp=1,s=.8,h=1.35):
    g.box('stone',x,y-.1,z,s,h+.1,s,STONE,skip='u');g.box('stone',x,y+h,z,s+.18,.16,s+.18,STONE); B(x,z,s/2,s/2,0,y-1,y+3)
    if lamp: lantern(g,x,y+h+.16,z,.86); marks.setdefault('lamps',[]).append([x,y+h+3.0,z])
KINDS=[('brick','#f3c9ae'),('stone','#f4e2bd'),('plaster','#f2cf86'),('stone','#ead6ae'),('brick','#e8b294'),('plaster','#f0dcb8'),('stone','#f7e8c8'),('plaster','#e8b088')]
def row(F,za,zb,side,wid,fls,seed,shops,D=8.4,gaps=(),deep=None):
    z=za;i=0; sg=-1 if zb<za else 1
    while abs(z-zb)>4:
        w=wid[i%len(wid)]; w=min(w,abs(z-zb))
        if abs(z-zb)-w<4.5: w=abs(z-zb)
        z2=z+sg*w; skip=[q for q in gaps if min(z,z2)<q[1] and max(z,z2)>q[0]]
        if skip:
            q=skip[0]; e=q[1] if sg<0 else q[0]
            if abs(z-e)>4: z2=e
            else: z=q[0] if sg<0 else q[1]; continue
        a=np.array([F(z),z]);b=np.array([F(z2),z2]); p,q=(b,a) if side*sg<0 else (a,b)   # local x: north to south on the east side
        d=q-p; l=np.linalg.norm(d); y=float(max(H(z),H(z2))) ; m,c=KINDS[(i*3+seed)%8]; fln=fls[i%len(fls)]; sh=shops[i%len(shops)]
        yield i,p,d/l,l,y,m,c,fln,sh,z,z2; z=z2;i+=1
def place(p,d,y): return g.push(p[0],y,p[1],ax=((d[0],0,d[1]),(0,1,0),(-d[1],0,d[0])))
hd=[]
def put(it,D,seed,far=0):
    i,p,d,l,y,m,c,f,sh,z,z2=it; dd=D(p,d,l) if callable(D) else D
    with place(p,d,y): h=house(g,l,dd,f,m,c,sh,seed=seed+i,aw=AWN[(i*2+seed)%5] if sh else 0,roof=1.5+.25*(i%3),base=3.4,shut=['#ffffff','#ffffff','#c8dcff','#ffe2c8'][(i+seed)%4],bal=1)
    c0=np.array([p[0],p[1]])+np.array(d)*l/2+np.array([d[1],-d[0]])*dd/2; B(float(c0[0]),float(c0[1]),l/2,dd/2,float(np.arctan2(-d[1],d[0])),-9,y+h); hd.append(dict(y=y,h=h,p=list(map(float,p)),d=list(map(float,d)),l=float(l),D=float(dd),sh=sh)); return h
def bend(W,R):
    sag=R-math.sqrt(max(0,R*R-W*W/4)); th=math.asin(W/2/R)
    def f(P,N,Q):
        def m(P):
            a=(P[:,0]-W/2)/(W/2)*th; k=np.clip((P[:,2]+2.2)/2.2,0,1); X=W/2+R*np.sin(a);Z=R*np.cos(a)-R+sag; o=P.copy(); o[:,0]=P[:,0]*(1-k)+(X+np.sin(a)*P[:,2])*k; o[:,2]=P[:,2]*(1-k)+(Z+np.cos(a)*P[:,2])*k; return o
        a=(P[:,0]-W/2)/(W/2)*th; k=np.clip((P[:,2]+2.2)/2.2,0,1); a=a*k; n=N.copy(); n[:,0]=N[:,0]*np.cos(a)+N[:,2]*np.sin(a); n[:,2]=-N[:,0]*np.sin(a)+N[:,2]*np.cos(a); return m(P),n,m(Q)
    return f
r=random.Random(3)
def tree(x,y,z,h,rad,ti,n=130,shape='round'): leaftree(g,x,y,z,h,rad,ti,r,n,shape=shape); C((x,z,.3 if shape=='round' else .5,y-1,y+4))
def bed(x,z,w,d,y=0,ti=(10,12)): 
    g.box('stone',x,y-.05,z,w,.42,d,STONE,skip='u',sub=.8); g.box('grass',x,y+.30,z,w-.3,.12,d-.3,'#ffffff',skip='ublrf',sub=.7); B(x,z,w/2,d/2,0,y-1,y+.37); floor('flat',[(x-w/2,z+d/2),(x+w/2,z+d/2),(x+w/2,z-d/2),(x-w/2,z-d/2)],y+.42)
def gate(x,z,y,w,ry,seed,hh=7):
    with g.push(x,y,z,ry):
        g.wall('rough',-w/2,-2,w/2,hh,.5,[(-2.6,-2,2.6,5.4)],'#ecdcb8',sub=.9);g.spandrel('rough',0,2.8,2.6,5.41,.5,14,'#ecdcb8');g.arch('stone',0,2.8,2.58,3.2,-.6,.66,n=16,col=STONE,key=1.8);[g.box('stone',t*2.9,0,.02,.66,2.8,1.3,STONE,sub=.9) for t in(-1,1)]
        g.box('stone',0,hh,.2,w+.2,.3,1.1,STONE,sub=1);[g.box('rough',t*(w/2-.9),-1,.4,1.9,hh+2.4,1.4,'#ecdcb8',sub=.9) for t in(-1,1)];[tileroof_small(t*(w/2-.9),hh+1.4) for t in(-1,1)]
        g.quad('plain',(-2.6,0,-.5),(2.6,0,-.5),(2.6,5.4,-.5),(-2.6,5.4,-.5),'#2a3a4a')
        for i in range(21): xx=-2.5+i*.25;top=2.8+math.sqrt(max(0,2.55**2-xx*xx));g.bar('metal',(xx,0,.1),(xx,top,.1),.045,col='#1f2a26')
        for yy in(.4,2.7): g.bar('metal',(-2.6,yy,.1),(2.6,yy,.1),.07,col='#1f2a26')
        r=random.Random(seed);climber(g,[(-w/2+1.4,1),(-w/2+2,4),(-w/2+3,6.4)],.55,r,(5,10,2),80,.8);climber(g,[(w/2-1.4,1),(w/2-2,4),(w/2-3,6.2)],.55,r,(4,4,5),80,.8)
    B(x,z,w/2+1,.9,ry)
def tileroof_small(x,y): 
    for k in range(4):
        with g.push(x,y,.4,k*pi/2): g.quad('roof',(-1.3,0,1.3),(1.3,0,1.3),(0,1.5,0),(0,1.5,0),sub=.8);g.quad('plain',(-1.3,0,-1.3),(1.3,0,-1.3),(0,0,0),(0,0,0),'#9a8c78')
def stairs(z0,z1,rise,y0,seed,X0,YT):
    x0=float(X0); n=round(rise/.2); run=.36; x1=x0+n*run; zc=(z0+z1)/2; w=z1-z0-.7; r=random.Random(seed)
    for i in range(n): g.box('stone',x0+i*run+run/2,y0-.4,zc,run,.2*(i+1)+.4,w,'#efe0c0',skip='urb',sub=.8)
    floor('rampx',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],0,x0=x0,x1=x1,y0=y0,y1=y0+rise)
    for z,s in((z0,1),(z1,-1)): B((x0+x1)/2+1,z+s*.12,(x1-x0)/2+1.6,.22,0,-9,YT+3); g.box('rough',(x0+x1)/2,y0-1,z+s*.12,x1-x0+1.2,rise+2,.24,'#ecdcb8',skip='u',sub=.9)
    rail(g,[(x0+.1,y0+.2,z0+.45),((x0+x1)/2,y0+rise/2+.1,z0+.45),(x1,y0+rise,z0+.45)],.95,.2);rail(g,[(x0+.1,y0+.2,z1-.45),((x0+x1)/2,y0+rise/2+.1,z1-.45),(x1,y0+rise,z1-.45)],.95,.2)
    for i in range(3): pot(g,x0+1+i*2.6,y0+(1+i*2.6)/run*.2+.02,z1-.75,.62,'low',[[6],[8,7],[14,4]][i],r)
    # flowers that fall over the wall
    with g.push(0,0,z0+.24,0): climber(g,[(x0+1.2,y0+3.2),(x0+3.5,y0+4.6),(x0+6.5,y0+5.8)],0,r,(4,4,5,10),110,1.1)
    return x1
