# Central Station: the river, the street up the hill, the station, the shop, the score tower.
import random, json, sys, numpy as np
from geo import *; from houses import *
def ss(a,b,x): t=np.clip((np.asarray(x,float)-a)/(b-a),0,1); return t*t*(3-2*t)
def cx(z): return 5*np.sin((np.asarray(z,float)+8)/24)
def H(z): return 7*ss(-30,-112,z)
def qx(z): return -27+10.5*ss(31,44,z)   # the river wall
YT=5.2; XT=21.5; XE=38; ZS=66; ZN=-130; WB=-60
g=Geo(); col=[]; fl=[]; rnd=random.Random(11); marks={}
def B(x,z,hw,hd,ry=0,y0=-9,y1=99): col.append(['b',x,z,hw,hd,ry,y0,y1])
def C(t): x,z,r,y0,y1=t; col.append(['c',x,z,r,y0,y1])
def floor(kind,pts,y=0,**k): fl.append(dict(k=kind,p=[[float(a),float(b)] for a,b in pts],y=y,**k))
def ground(mat,f0,f1,za,zb,c='#ffffff',dz=.5,dt=.6,y=None,uvs=None,lift=0,rotuv=0):
    n=max(1,round(abs(za-zb)/dz)); z=np.linspace(za,zb,n+1); a=f0(z)*np.ones_like(z); b=f1(z)*np.ones_like(z); m=max(1,round(np.max(b-a)/dt)); t=np.linspace(0,1,m+1); X=a[:,None]*(1-t)+b[:,None]*t; Z=np.repeat(z[:,None],m+1,1); Y=(H(Z) if y is None else np.full_like(Z,y))+lift
    s=SIZE[mat]; U=np.stack([(X-(cx(Z) if rotuv else 0))/s,-Z/s],-1); P=np.stack([X,Y,Z],-1).reshape(-1,3); dy=(H(Z-.1)-H(Z+.1))/.2 if y is None else np.zeros_like(Z); N=np.stack([np.zeros_like(Z),np.ones_like(Z),dy],-1).reshape(-1,3)
    i=(np.arange(n)[:,None]*(m+1)+np.arange(m)).ravel(); F=np.concatenate([np.stack([i,i+1,i+m+2],1),np.stack([i,i+m+2,i+m+1],1)]); g.add(mat,P,N,U.reshape(-1,2),F,c,2)
# ================= the street
trk=2.35; E=lambda z:cx(z)+8; 
ground('cobble',lambda z:qx(z),lambda z:cx(z)-trk,ZS,-99,'#f3e6d4')
ground('cobble',lambda z:cx(z)+trk,lambda z:E(z)-1.35,ZS,-99,'#f3e6d4'); ground('slabs',lambda z:E(z)-1.35,lambda z:E(z)+1.2,ZS,-99,'#e9ddc6')
ground('pave',lambda z:cx(z)-trk,lambda z:cx(z)+trk,ZS,-99,'#d8694c',rotuv=1)
ground('cobble',lambda z:0*z-27,lambda z:0*z+24,-99,ZN,'#f3e6d4')
for s in(-1,1): ground('stone',lambda z:cx(z)+s*trk-.13,lambda z:cx(z)+s*trk+.13,ZS,-99,'#e8d8b8',lift=.012)
branch=lambda z:-20+(cx(z)+20)*ss(8,46,z)
for s in(-.74,.74):
    for q,c,l in((.075,'#3a3432',.014),(.036,'#c9ced2',.026)):
        ground('metal' if q<.05 else 'plain',lambda z:cx(z)+s-q,lambda z:cx(z)+s+q,52,-98,c,dt=9,lift=l,dz=1)
        n=60; z=np.linspace(47,-35,83); 
        P=np.stack([branch(z)+s,H(z)+l-.004,z],1); tv=np.gradient(P,axis=0); tv/=np.linalg.norm(tv,axis=1)[:,None]; sd=np.stack([-tv[:,2],0*z,tv[:,0]],1); A=P-sd*q;Bb=P+sd*q
        PP=np.concatenate([A,Bb]); k=len(z); F=[t for i in range(k-1) for t in((i,k+i,k+i+1),(i,k+i+1,i+1))]
        nn=np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]]); F=[(a,c2,b) for a,b,c2 in F] if nn[1]<0 else F
        g.add('metal' if q<.05 else 'plain',PP,[(0,1,0)]*(2*k),[(0,0)]*(2*k),F,c,2)
zz=np.linspace(44,7,75); P=[];k=len(zz)
for s in(-1.45,1.45): P+=[(branch(z)+s,H(z)+.008,z) for z in zz]
F=[t for i in range(k-1) for t in((i,i+1,k+i+1),(i,k+i+1,k+i))]; g.add('pave',P,[(0,1,0)]*(2*k),[((-.72 if j<k else .72)/1.0,-P[j][2]/2.2) for j in range(2*k)],F if 0 else [(a,c2,b) for a,b,c2 in F] if np.cross(np.subtract(P[F[0][1]],P[F[0][0]]),np.subtract(P[F[0][2]],P[F[0][0]]))[1]<0 else F,'#d8694c',2)
fl.append(dict(k='street')); 
# ================= the river wall with its stone posts, lamps and flowers
def parapet(pts,h=1.0,w=.5,posts=5.5,y=None,lampe=2,pl=0,mat='rough',seed=1,deep=-5):
    r=random.Random(seed); P=[np.array([p[0],0,p[1]],float) for p in pts]; 
    for a,b in zip(P,P[1:]):
        l=np.linalg.norm(b-a); ry=np.arctan2(-(b-a)[2],(b-a)[0]); m=(a+b)/2; ya=(y if y is not None else float(min(H(a[2]),H(b[2])))); yb=(y if y is not None else float(max(H(a[2]),H(b[2]))))
        with g.push(m[0],0,m[2],ry): g.box(mat,0,ya+deep,0,l+.02,yb-ya+h-deep,w,'#ecdcb8',skip='u');g.box('stone',0,yb+h,0,l+.04,.14,w+.16,STONE)
        B(m[0],m[2],l/2,w/2,ry,ya+max(-6,deep-.2),yb+h)
def post(x,z,y,lamp=1,s=.8,h=1.35):
    g.box('stone',x,y-.1,z,s,h+.1,s,STONE,skip='u');g.box('stone',x,y+h,z,s+.18,.16,s+.18,STONE); B(x,z,s/2,s/2,0,y-1,y+3)
    if lamp: lantern(g,x,y+h+.16,z,.86); marks.setdefault('lamps',[]).append([x,y+h+3.0,z])
W=[(float(qx(z)),z) for z in np.arange(ZS,28.5,-3.2)]; parapet(W[:-1]+[(-27,29.6)]); 
for i in range(0,len(W)-1,3): post(W[i][0],W[i][1],0,1)
for i in range(1,len(W)-1,3): 
    if i%2: trough(g,W[i][0],1.14,W[i][1]-1.4,1.3,[6,6,7] if i%4==1 else [7,8],rnd,np.arctan2(W[i+1][0]-W[i][0],W[i+1][1]-W[i][1])+pi/2)
post(-27,29.4,0,1);
# steps down to the water, and the path along it
nst=13; 
for i in range(nst): g.box('stone',-28.7,-2.6-.6,27.3-i*.5-.25,3.0,2.6-.2*(i+1)+.6+.0,.5,'#efe0c0',skip='u',sub=.8)
floor('ramp',[(-30.2,27.3),(-27.2,27.3),(-27.2,20.8),(-30.2,20.8)],0,z0=27.3,z1=20.8,y0=0,y1=-2.6); g.box('slabs',-28.7,-.5,28.4,3.0,.5,2.2,'#efe2c8',skip='u'); floor('flat',[(-30.2,29.6),(-27,29.6),(-27,27.2),(-30.2,27.2)],0)
g.box('rough',-28.75,-6,-10,3.5,3.4,61.6,'#dccaa4',skip='u',sub=.9); g.quad('slabs',(-30.5,-2.58,20.8),(-27,-2.58,20.8),(-27,-2.58,-40.8),(-30.5,-2.58,-40.8),'#d8ccb4',sub=.9); floor('flat',[(-30.5,20.9),(-27,20.9),(-27,-50),(-30.5,-50)],-2.6)
g.quad('slabs',(-30.5,-2.58,-40.7),(-27,-2.58,-40.7),(-27,-2.58,-50),(-30.5,-2.58,-50),'#d8ccb4',sub=.9); g.box('rough',-28.75,-6,-45.3,3.5,3.4,9.4,'#dccaa4',skip='u')
parapet([(-30.35,29.5),(-30.35,27.2)],1,.3,y=0,deep=-6); 
for z0,z1,ya,yb in((27.2,20.8,0,-2.6),): rail(g,[(-30.3,ya,z0),(-30.3,(ya+yb)/2,(z0+z1)/2),(-30.3,yb,z1)],1,.2);B(-30.4,24,.12,3.3,0,-6,1.1)
rail(g,[(-30.35,-2.6,20.8-i*8.9) for i in range(8)],1,.22);B(-30.42,-14.6,.1,35.5,0,-6,-1.4); g.box('rough',-28.7,-6,-50.3,3.6,6.1,.7,'#ecdcb8',skip='u');B(-28.7,-50.4,2,.4,0,-6,-.2)
# the big wall itself, from the water up to the street
for a,b in((29.6,6.5),(6.5,-39.6),(-48.4,-126)): 
    n=6; Z=np.linspace(a,b,n+1)
    for i in range(n): g.quad('rough',(-27,-6,Z[i+1]),(-27,-6,Z[i]),(-27,float(H(Z[i])),Z[i]),(-27,float(H(Z[i+1])),Z[i+1]),'#ecdcb8',sub=.9)
B(-26.8,5,.25,22.2,0,-6,-.3); B(-26.9,-50,.25,1.6,0,-6,-.3)
parapet([(-27,20.6),(-27,14),(-27,8),(-27,6.6)]);
for z in(20.6,13.8,6.9): post(-27,z,0,1)
trough(g,-27,1.14,17.2,2.2,[6,7],rnd,pi/2);trough(g,-27,1.14,10.4,2.2,[8,4],rnd,pi/2)
parapet([(-27,z) for z in(-48.6,-54,-60)]); parapet([(-27,z) for z in np.arange(-60,-127,-6.6)]);post(-27,-48.6,.2,1)
# ================= the station
def station(X,Zf,Wd,Ln,hw=5.6):
    r=random.Random(5); GR='#1d4a3a'; R=Wd/2-.55; rise=4.7; q=5; bay=(Ln-1.4)/q; ap=[]
    with g.push(X,0,Zf):
        w2=Wd/2
        # front: three arches
        ho=[(-2.3,0,2.3,4.55),(-w2+.95,0,-3.05,3.75),(3.05,0,w2-.95,3.75)]
        for z,s in((0,1),(-.7,-1)):
            with g.push(0,0,z,0 if s>0 else pi):
                hh=[(-a[2]*1,a[1],-a[0],a[3]) if s<0 else a for a in ho]; g.wall('brick',-w2,0,w2,hw,0,hh,'#f0c8a8',sub=.8)
                for a in hh:
                    c=(a[0]+a[2])/2;ra=(a[2]-a[0])/2;cy=a[3]-ra*.92; g.spandrel('brick',c,cy,ra,a[3]+.0,.0,12,'#f0c8a8',ry=.92)
                    if s>0: g.arch('stone',c,cy,ra-.02,ra+.42,-.7,.12,n=14,col=STONE,ry=.92,key=1.2);[g.box('stone',c+t*(ra+.20),0,-.29,.44,cy,.84,STONE,sub=.9) for t in(-1,1)];[g.box('stone',c+t*(ra+.20),cy-.08,-.29,.56,.2,.98,STONE,sub=9) for t in(-1,1)]
        for x in(-w2+.35,w2-.35): g.box('stone',x,0,-.35,1.15,hw,1.15,STONE,skip='u',sub=.9);g.box('stone',x,0,-.35,1.35,.95,1.35,STONE,skip='u',sub=.9);g.box('stone',x,hw-.4,-.35,1.45,.4,1.45,STONE,sub=.9);g.box('stone',x,hw,-.35,1.0,.5,1.0,'#a9a295',sub=9)
        g.box('stone',0,hw-.62,-.35,Wd-1,.62,.95,STONE,skip='u',sub=.9);g.box('stone',0,hw,-.35,Wd+.1,.22,1.15,STONE,sub=.9)
        # sides
        for s in(-1,1):
            with g.push(s*w2,0,-Ln/2,s*pi/2):   # local x along the wall, +z outward
                L2=Ln/2; hs=[]
                for i in range(q): c=-L2+.7+bay*(i+.5); door=(i in(1,3) and s>0); hs.append((c-1.2,0 if door else 1.25,c+1.2,4.35))
                for z,o in((0,1),(-.5,-1)):
                    with g.push(0,0,z,0 if o>0 else pi):
                        hh=[(-a[2],a[1],-a[0],a[3]) if o<0 else a for a in hs]; g.wall('brick',-L2,1.05,L2,hw,0,hh,'#f0c8a8',sub=.85)
                        lo=[a for a in hh if a[1]==0]; g.wall('stone',-L2,-1,L2,1.05,.0,[(a[0],-1,a[2],1.06) for a in lo],STONE,sub=.85)
                        for a in hh: c=(a[0]+a[2])/2; g.spandrel('brick',c,3.15,1.2,4.36,0,10,'#f0c8a8')
                for i,a in enumerate(hs):
                    c=(a[0]+a[2])/2; g.arch('stone',c,3.15,1.18,1.5,-.5,.11,n=12,col=STONE,key=1);[g.box('stone',c+t*1.33,a[1],-.2,.30,3.15-a[1],.62,STONE,sub=.9) for t in(-1,1)]
                    if a[1]>0:
                        g.box('stone',c,1.05,-.2,3.0,.2,.8,STONE,sub=.9); z=-.25
                        for k in range(5): x=c-1.12+k*.56;top=3.15+math.sqrt(max(0,1.18**2-(x-c)**2));g.box('plain',x,1.25,z,.07,top-1.25,.07,GR,skip='u',sub=1.2)
                        for y in(1.29,2.0,2.7,3.2): g.box('plain',c,y,z,2.36,.06,.07,GR,sub=1.2)
                        g.arch('plain',c,3.15,1.06,1.2,z-.05,z+.05,n=12,col=GR);g.arch('plain',c,3.15,.5,.56,z-.03,z+.03,n=8,col=GR); g.quad('glass',(c-1.16,1.25,z),(c+1.16,1.25,z),(c+1.16,4.3,z),(c-1.16,4.3,z),sub=9)
                    else: ap.append(((c),s))
                for i in range(q+1): x=-L2+.35+(Ln-.7)/q*i; g.box('stone',x,0,.09,.72,hw,.34,STONE,skip='ub',sub=.9);g.box('stone',x,0,.13,.86,1.05,.42,STONE,skip='ub',sub=.9);g.box('stone',x,hw-.42,.14,.9,.42,.46,STONE,skip='b',sub=9)
                g.box('stone',0,hw-.05,-.12,Ln+.1,.3,1.0,STONE,sub=.9);g.box('stone',0,1.02,.06,Ln,.14,.24,STONE,skip='b',sub=.9)
        # the glass roof on green ribs
        A=np.linspace(0,pi,15); pt=lambda a,k=1:(R*k*cos(a),hw+.22+rise*k*sin(a))
        nr=2*q+1
        for i in range(nr):
            z=-.35-(Ln-.7)*i/(nr-1); big=i%2==0; w=.26 if big else .12; P=[(*pt(a),z) for a in A]
            for a,b in zip(P,P[1:]): g.bar('plain',a,b,w,w*1.1,GR,up=(0,0,1))
        for a in A[1:-1]: g.bar('plain',(*pt(a),-.35),(*pt(a),-Ln+.35),.07,.09,GR)
        for i in range(14):
            a,b=pt(A[i],.985),pt(A[i+1],.985)
            for k in range(q): z0=-.35-(Ln-.7)*k/q;z1=-.35-(Ln-.7)*(k+1)/q; g.quad('glass',(*a,z0),(*a,z1),(*b,z1),(*b,z0),sub=9)
        # the fans at both ends
        for z in(-.3,-Ln+.35):
            g.arch('plain',0,hw+.22,R-.22,R+.12,z-.18,z+.18,n=20,col=GR,ry=rise/R); 
            for k in(.30,.58,.82): g.arch('plain',0,hw+.22,R*k,R*k+.09,z-.05,z+.05,n=16,col=GR,ry=rise/R)
            for a in np.linspace(0,pi,13): g.bar('plain',(*pt(a,.30 if 0 else .02),z),(*pt(a),z),.07,.08,GR,up=(0,0,1))
            g.box('plain',0,hw+.18,z,2*R,.16,.3,GR,sub=.9); q0=[(0,hw+.22,z)]+[(*pt(a,.98),z) for a in np.linspace(0,pi,17)]; g.add('glass',q0,[(0,0,1)]*18,[(0,0)]*18,[(0,i,i+1) for i in range(1,17)])
        # back wall: windows of glass between posts of brick
        with g.push(0,0,-Ln,pi):
            ho=[(-w2+1.0,.8,-2.6,4.5),(-2.1,.8,2.1,4.5),(2.6,.8,w2-1.0,4.5)]
            for z,o in((0,1),(-.5,-1)):
                with g.push(0,0,z,0 if o>0 else pi): g.wall('brick',-w2,-1,w2,hw,0,[(-a[2],a[1],-a[0],a[3]) if o<0 else a for a in ho],'#f0c8a8',sub=.9)
            for a in ho:
                n=max(3,round((a[2]-a[0])/.62)); 
                for k in range(n+1): g.box('plain',a[0]+(a[2]-a[0])*k/n,a[1],-.25,.07,a[3]-a[1],.07,GR,sub=1.5)
                for y in np.linspace(a[1],a[3],6): g.box('plain',(a[0]+a[2])/2,y-.03,-.25,a[2]-a[0],.07,.07,GR,sub=1.5)
                g.quad('glass',(a[0],a[1],-.25),(a[2],a[1],-.25),(a[2],a[3],-.25),(a[0],a[3],-.25),sub=9)
            g.box('stone',0,hw-.62,-.25,Wd,.9,.8,STONE,sub=.9)
            for x in(-w2+.35,w2-.35): g.box('stone',x,-1,-.35,1.15,hw+1.4,1.15,STONE,sub=.9)
        # inside: platforms on both sides of the rails, floor between them
        for s in(-1,1): g.box('slabs',s*(1.62+(w2-.5-1.62)/2),0,-Ln/2-1.2,w2-.5-1.62,.34,Ln-3.6,'#e6dcc8',skip='u',sub=.8,);g.box('stone',s*1.72,.30,-Ln/2-1.2,.26,.06,Ln-3.6,'#f2d27a',skip='u',sub=.9)
        g.quad('cobble',(-w2+.4,.005,.4),(w2-.4,.005,.4),(w2-.4,.005,-Ln+.4),(-w2+.4,.005,-Ln+.4),'#cfc2ac',sub=.8)
        for s in(-1,1):
            for z in(-8,-17,-26): bench(g,s*4.9,.34,z,-s*pi/2)
            for z in(-12.5,-21.5): g.lathe('metal',s*3.4,.34,z,[(.16,0),(.10,.2),(.07,.5),(.06,3.6)],8,GR);C((X+s*3.4,Zf+z,.16,0,4)); g.lathe('lamp',s*3.4,3.95,z,[(.001,0),(.2,.12),(.24,.3),(.16,.5),(.001,.56)],10,'#ffe9b8')
            for z in(-4.6,-30): C(tuple(np.add(pot(g,s*5,.34,z,1,'ball',[10,2],r),(X,Zf,0,0,0))))
    B(X-w2,Zf-Ln/2,.35,Ln/2);B(X,Zf-Ln,w2,.4)
    for a,b in((-w2+.9,-w2-.3),(-3.05,-2.3),(2.3,3.05),(w2-.9,w2+.3)): B(X+(a+b)/2,Zf-.35,abs(b-a)/2,.5)
    ds=sorted(Zf-Ln/2-c for c,s in ap); z=Zf
    for d in ds[::-1]: B(X+w2,(z+d+1.2)/2,.35,(z-d-1.2)/2); z=d-1.2
    B(X+w2,(z+Zf-Ln)/2,.35,(z-Zf+Ln)/2)
    for s in(-1,1): xa,xb=X+s*1.62,X+s*(w2-.5); floor('flat',[(xa,Zf-1.2),(xb,Zf-1.2),(xb,Zf-Ln+.6),(xa,Zf-Ln+.6)],.34)
    marks['doors']=ds
    for d in ds: # steps at the side doors and pots beside them
        for t in(-1,1): C(tuple(pot(g,X+w2+.95,0,d+t*2.05,1.1,'ball',[10,2],r)))
    for z in np.linspace(Zf-2.6,Zf-Ln+2.6,q)[[0,2,4]]:  # hanging flowers on the wall to the street
        bush(g,X+w2+.42,3.55,z-2.6 if 0 else z,.5,.42,.75,[4,4,5],46,r); g.bar('metal',(X+w2+.1,4.2,z),(X+w2+.7,4.2,z),.04,col=IRON)
station(-20,5.5,13,40)
# ================= the bridge over the river
def bridge(z0,z1,y):
    x0,x1=-27,WB; L=x0-x1; n=3; w=L/n; zc=(z0+z1)/2; d=z0-z1; bot=-6; spr=-2.4
    for s,z in((1,z0),(-1,z1)):
        with g.push(x1 if s>0 else x0,0,z,0 if s>0 else pi):
            for i in range(n):
                c=(i+.5)*w+(.45 if i==n-1 else 0); r=w/2-1.0+(.45 if i==n-1 else 0); ry=(y-.9-spr)/r*1.0; g.spandrel('rough',c,spr,r,y-.1,0,16,'#ecdcb8',ry=ry); g.arch('stone',c,spr,r-.02,r+.5,-.3,.1,n=20,col=STONE,ry=ry)
                for a,b in((c-w/2,c-r),(c+r,c+w/2)): g.wall('rough',a,bot,b,y-.1,0,(),'#ecdcb8',sub=.9)
            for i in range(n+1): 
                if 0<i<n: g.lathe('stone',i*w,bot,.0,[(1.0,0),(1.0,3.9),(.75,4.3),(.75,y+6-.2)],10,'#e6d5b0',a0=0,a1=pi) if 0 else g.box('stone',i*w,bot,.45,1.7,3.6,.95,'#e6d5b0',skip='bu')
            g.box('stone',L/2,y-.12,.08,L,.22,.4,STONE,skip='b',sub=1)
    for i in range(n):
        c=x1+(i+.5)*w+(.45 if i==n-1 else 0);r=w/2-1.0+(.45 if i==n-1 else 0);ry=(y-.9-spr)/r;A=np.linspace(0,pi,17)
        for a,b in zip(A,A[1:]): P=lambda t:(c+r*cos(t),spr+r*ry*sin(t)); p,q=P(a),P(b); g.quad('rough',(*p,z0),(*q,z0),(*q,z1),(*p,z1),'#dccaa4',sub=1)
        for t in(-1,1): xx=c+t*r; k=[(xx,bot,z0),(xx,bot,z1),(xx,spr,z1),(xx,spr,z0)]; g.quad('rough',*(k if t<0 else k[::-1]),'#dccaa4',sub=1)
    g.quad('cobble',(x1,y,z0),(x0,y,z0),(x0,y,z1),(x1,y,z1),'#f3e6d4',sub=.6); floor('flat',[(x1-.5,z0),(x0+.6,z0),(x0+.6,z1),(x1-.5,z1)],y)
    for z in(z0-.2,z1+.2): parapet([(x0,z),(x0-L/3,z),(x0-2*L/3,z),(x1,z)],.95,.4,y=y,deep=-.2)
    for i in range(n+1):
        for z in(z0-.2,z1+.2): post(x0-i*w+(.3 if i==n else -.3 if i==0 else 0),z,y,i in(0,1,2,3) and (i%2==(z==z0-.2)),.7,1.25)
YB=float(H(-44)); bridge(-40.2,-47.8,YB)
# a hidden door under the first arch
with g.push(-26.95,-2.58,-44,-pi/2): g.arch('stone',0,1.3,.75,1.1,0,.18,n=10,col=STONE,key=1);[g.box('stone',t*.92,0,.09,.34,1.3,.18,STONE,sub=9) for t in(-1,1)];g.box('wood',0,0,.04,1.5,1.35,.08,'#7a4a2a',sub=9);q=[(0,1.3,.09)]+[(.75*cos(a),1.3+.75*sin(a),.09) for a in np.linspace(0,pi,11)];g.add('wood',q,[(0,0,1)]*12,[(p[0],p[1]) for p in q],[(0,i,i+1) for i in range(1,11)],'#7a4a2a');[g.box('metal',0,y,.09,1.4,.07,.03,IRON,sub=9) for y in(.35,1.15)];g.lathe('metal',.5,.85,.12,[(.05,0),(.05,.05)],8,'#c9a24a')
marks['secret']=[-28.3,-2.6,-44]
# ================= houses in a row along a line of points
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
G1,G2=(10.4,14.4),(-66.4,-62.4)
for it in row(E,ZS+1,-119,1,[8.2,6.6,9.0,7.2,8.6],[2,3,2,2,3,2],2,[1,1,1,0,1,1],gaps=(G1,G2,(15,25))): put(it,lambda p,d,l:max(8.2,XT-max(p[0],p[0]+d[0]*l)+.0) if -76<p[1]<26 else 9,2)
for it in row(lambda z:cx(z)-8,-52,-119,-1,[7.6,8.6,6.8,8.0],[2,2,3,2],5,[1,0,1,1]): put(it,9,5)
# ================= the clothes shop with its round front, between two houses
def bend(W,R):
    sag=R-math.sqrt(max(0,R*R-W*W/4)); th=math.asin(W/2/R)
    def f(P,N,Q):
        def m(P):
            a=(P[:,0]-W/2)/(W/2)*th; k=np.clip((P[:,2]+2.2)/2.2,0,1); X=W/2+R*np.sin(a);Z=R*np.cos(a)-R+sag; o=P.copy(); o[:,0]=P[:,0]*(1-k)+(X+np.sin(a)*P[:,2])*k; o[:,2]=P[:,2]*(1-k)+(Z+np.cos(a)*P[:,2])*k; return o
        a=(P[:,0]-W/2)/(W/2)*th; k=np.clip((P[:,2]+2.2)/2.2,0,1); a=a*k; n=N.copy(); n[:,0]=N[:,0]*np.cos(a)+N[:,2]*np.sin(a); n[:,2]=-N[:,0]*np.sin(a)+N[:,2]*np.cos(a); return m(P),n,m(Q)
    return f
a=np.array([float(E(15)),15.]);b=np.array([float(E(25)),25.]);d=b-a;l=float(np.linalg.norm(d));d=d/l
with place(a-np.array([.4,0]),d,0):
    g.fx=[bend(l,7.2)]; Hs=house(g,l,9.5,2,'brick','#f0bfa0',2,seed=11,aw='#b3262c',flat=1,bal=1); g.fx=[]
    sag=7.2-math.sqrt(7.2**2-l*l/4)
    # roof garden behind an iron railing; the small top floor with a roof of clay
    A=[(l/2+7.0*math.sin(t),7.0*math.cos(t)-7.2+sag) for t in np.linspace(-math.asin(l/2/7.2)*.97,math.asin(l/2/7.2)*.97,13)]
    q=[(l/2,Hs+.03,-2)]+[(x,Hs+.03,z) for x,z in A]; g.add('clay',q,[(0,1,0)]*14,[(p[0]/1.2,p[2]/1.2) for p in q],[(0,i,i+1) for i in range(1,13)],'#e0a07c')
    g.quad('clay',(0,Hs+.03,-9.5),(l,Hs+.03,-9.5),(l,Hs+.03,0),(0,Hs+.03,0)[::1],'#e0a07c',sub=1); rail(g,[(x,Hs+.04,z-.1) for x,z in A[::2]],1.0,.17); rail(g,[(l-.12,Hs+.04,-.3),(l-.12,Hs+.04,-4.6)],1,.17)
    with g.push(0,Hs,-4.6): ho=[(1.4,.75,2.5,2.2),(l-3.6,.05,l-2.4,2.25)];g.wall('brick',0,0,l,2.75,0,ho,'#f0bfa0');win(g,1.4,.75,1.1,1.45,0,0);g.quad('door',(l-3.6,.05,-.1),(l-2.4,.05,-.1),(l-2.4,2.25,-.1),(l-3.6,2.25,-.1),uv=(0,0,1,1),sub=1);[g.quad('brick',*(k),'#f0bfa0') for k in(((0,0,-4.9),(0,0,0),(0,2.75,0),(0,2.75,-4.9)),((l,0,0),(l,0,-4.9),(l,2.75,-4.9),(l,2.75,0)),((l,0,-4.9),(0,0,-4.9),(0,2.75,-4.9),(l,2.75,-4.9)))];tileroof(g,l,4.9,2.77,1.5)
    for x in(1.2,2.6,l-1.2): pot(g,x,Hs+.03,-1.2 if x<l-2 else -3.2,.8,'low' if x>2 else 'ball',[7,8] if x>2 else [10,2],rnd)
    # the round sign that hangs over the pavement
    g.bar('metal',(l+.0,3.75,.1),(l+.0,3.75,1.35),.05,col=IRON);g.bar('metal',(l,3.1,.1),(l,3.72,.95),.035,col=IRON)
    with g.push(l,2.95,1.0,pi/2): g.lathe('metal',0,0,0,[(.001,0)],3) if 0 else None;[g.arch('metal',0,.0,.42,.50,-.06,.06,n=18,a0=0,a1=2*pi,col='#c99a3a')];q=[(0,0,.03)]+[(.43*cos(t),.43*sin(t),.03) for t in np.linspace(0,2*pi,19)];g.add('plain',q,[(0,0,1)]*20,[(0,0)]*20,[(0,i,i+1) for i in range(1,19)],'#fff4dc',Q=[(0,0,.6)]*20);q=[(x,y,-z) for x,y,z in q];g.add('plain',q,[(0,0,-1)]*20,[(0,0)]*20,[(0,i+1,i) for i in range(1,19)],'#fff4dc',Q=[(0,0,-.6)]*20)
c0=(a+b)/2+np.array([d[1],-d[0]])*(4.7-.4);B(float(c0[0]),float(c0[1]),l/2,4.9,float(np.arctan2(-d[1],d[0])),-9,30); B(float((a+b)[0]/2-1.2*d[1]*1),float((a+b)[1]/2),3.2,.9,float(np.arctan2(-d[1],d[0])),-9,30) if 0 else C((float(a[0]+b[0])/2+5.3,20.0,7.1-.4,-9,30)); marks['shop']=[float(a[0]+b[0])/2-2.6,0,20.4]
# ================= the terrace behind the houses, and the two stairs that lead there
def slab(z0,z1,x0): g.quad('slabs',(x0,YT,z0),(XE,YT,z0),(XE,YT,z1),(x0,YT,z1),'#eadfc9',sub=.7); g.p[-1]['k']=2; floor('flat',[(x0,z0),(XE,z0),(XE,z1),(x0,z1)],YT)
def stairs(z0,z1,rise,y0,seed):
    x0=float(max(E(z0),E(z1)))+.6; n=round(rise/.2); run=.36; x1=x0+n*run; zc=(z0+z1)/2; w=z1-z0-.7; r=random.Random(seed)
    for i in range(n): g.box('stone',x0+i*run+run/2,y0-.4,zc,run,.2*(i+1)+.4,w,'#efe0c0',skip='urb',sub=.8)
    floor('rampx',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],0,x0=x0,x1=x1,y0=y0,y1=y0+rise)
    for z,s in((z0,1),(z1,-1)): B((x0+x1)/2+1,z+s*.12,(x1-x0)/2+1.6,.22,0,-9,YT+3); g.box('rough',(x0+x1)/2,y0-1,z+s*.12,x1-x0+1.2,rise+2,.24,'#ecdcb8',skip='u',sub=.9)
    rail(g,[(x0+.1,y0+.2,z0+.45),((x0+x1)/2,y0+rise/2+.1,z0+.45),(x1,y0+rise,z0+.45)],.95,.2);rail(g,[(x0+.1,y0+.2,z1-.45),((x0+x1)/2,y0+rise/2+.1,z1-.45),(x1,y0+rise,z1-.45)],.95,.2)
    for i in range(3): pot(g,x0+1+i*2.6,y0+(1+i*2.6)/run*.2+.02,z1-.75,.62,'low',[[6],[8,7],[14,4]][i],r)
    # flowers that fall over the wall
    with g.push(0,0,z0+.24,0): climber(g,[(x0+1.2,y0+3.2),(x0+3.5,y0+4.6),(x0+6.5,y0+5.8)],0,r,(4,4,5,10),110,1.1)
    return x1
x1=stairs(*G1,YT,0,1); y2=float(H(-64.4)); x2=stairs(*G2,YT-y2,y2,2)
slab(26,G1[1],12);slab(G1[1],G1[0],x1);slab(G1[0],G2[1],12);slab(G2[1],G2[0],x2);slab(G2[0],-77,12)
g.quad('rough',(12,-1,26),(XE,-1,26),(XE,YT,26),(12,YT,26),'#ecdcb8',sub=1);g.quad('rough',(XE,-1,-77),(12,-1,-77),(12,YT,-77),(XE,YT,-77),'#ecdcb8',sub=1)
parapet([(XT-1,25.8),(30,25.8),(XE,25.8)],.95,.4,y=YT,deep=-.2);parapet([(16,-76.8),(27,-76.8),(XE,-76.8)],.95,.4,y=YT,deep=-.2)
for i in range(13): z=26-i*8;g.box('rough',XE+.3,YT-1,z-4,.7,3.6,8.02,'#ecdcb8',skip='u',sub=.9);g.box('stone',XE+.3,YT+2.6,z-4,.9,.16,8.04,STONE)
B(XE+.3,-26,.4,54)
r=random.Random(3)
def tree(x,y,z,h,rad,ti,n=130,shape='round'): leaftree(g,x,y,z,h,rad,ti,r,n,shape=shape); C((x,z,.3 if shape=='round' else .5,y-1,y+4))
def bed(x,z,w,d,y=YT,ti=(10,12)): 
    g.box('stone',x,y-.05,z,w,.42,d,STONE,skip='u',sub=.8); g.box('grass',x,y+.30,z,w-.3,.12,d-.3,'#ffffff',skip='ublrf',sub=.7); B(x,z,w/2,d/2,0,y-1,y+.37); floor('flat',[(x-w/2,z+d/2),(x+w/2,z+d/2),(x+w/2,z-d/2),(x-w/2,z-d/2)],y+.42)
for z in(20,2,-14,-32,-50,-70):
    bed(33,z,5.4,7.5); tree(33.3,YT+.4,z+.4,6.6+r.random(),2.9,[0,1,0] if z%4 else [0,10],150); [bush(g,33+r.uniform(-2,2),YT+.62,z+r.uniform(-3,3),.6,.32,.6,r.choice([[6],[8],[7],[14],[9]]),20,r) for _ in range(6)]
for z in(11,-6,-23,-41,-60): bench(g,35.6,YT,z,-pi/2);B(35.6,z,.35,.9,0,YT-1,YT+1);tree(36.9,YT,z+2.6,6.4,.95,3,90,'cypress')
# the fountain
fx,fz=27,-24; g.lathe('stone',fx,YT,fz,[(2.6,0),(2.6,.55),(2.75,.58),(2.75,.72),(2.3,.72),(2.3,.35)],24,STONE,uvs=6);g.lathe('stone',fx,YT,fz,[(.42,.2),(.30,.6),(.24,1.3),(.5,1.5),(1.15,1.75),(1.2,1.86),(1.05,1.84),(.3,1.7),(.16,1.75),(.14,2.3),(.42,2.5),(.46,2.58),(.1,2.52),(.08,2.8),(.001,2.95)],16,STONE,uvs=3); C((fx,fz,2.8,YT-1,YT+3)); marks['fountain']=[fx,YT+.5,fz]
for a in range(8): x,z=fx+cos(a*pi/4+.4)*4.6,fz+sin(a*pi/4+.4)*4.6; C(tuple(pot(g,x,YT,z,.95,'low' if a%2 else 'ball',[[6],[10,2],[8],[10,2],[7],[2],[14],[10]][a],r)))
# a wooden roof with flowers, to look over the city
for z in(14.8+3,14.8+9):
    pass
# ================= trees, pots, lamps, benches on the street
tree(-12.8,0,41,9.4,4.6,[0,1,1],330); bed(-12.8,41,2.6,2.6,0); tree(-22.5,0,18,7.6,3.3,[0,1],190);bed(-22.5,18,2.2,2.2,0)
for z,s in((56,1),(33,1),(8.6,1),(-9,1),(-26,1),(-44,1),(-59,1),(-75,1),(-92,1),(-62,-1),(-79,-1),(-95,-1),(-3,-1),(-19,-1),(-35,-1)):
    x=float(cx(z))+s*(5.5 if s>0 else 5.2); x=max(x,-12.6) if z>-40 else x; y=float(H(z)); C(lantern(g,x,y,z,1.02)); marks.setdefault('lamps',[]).append([x,y+3.1,z])
tl=[[6],[8,7],[14],[7],[4,5],[9],[10,2]]; 
for h in hd:
    r2=random.Random(int(h['p'][1]*13)); n=2 if h['l']>7 else 1
    for k in range(n+1):
        if r2.random()<.86:
            u=h['l']*(k/ n) if n else 0; u=min(max(u,.35),h['l']-.35); x=h['p'][0]+h['d'][0]*u-h['d'][1]*.55; z=h['p'][1]+h['d'][1]*u+h['d'][0]*.55; C(tuple(pot(g,x,float(H(z)),z,r2.uniform(.8,1.1),r2.choice(['ball','low','low']),r2.choice(tl),r2)))
    if r2.random()<.42: # climbing flowers on a corner
        with place(np.array(h['p']),h['d'],h['y']): u=r2.choice([.45,h['l']-.45]);climber(g,[(u,.6),(u+r2.uniform(-.3,.3),2.6),(u+r2.uniform(-.5,.5),4.6),(u+r2.uniform(-.8,.8),6.6)],.1,r2,r2.choice([(4,4,5),(5,10,10),(10,2,2)]),70,.55)
for x,z,ry in((-15.5,-46.5+9.6-.0,0),(-14.4,30,-pi/2),(-15.8,52,pi/2),(-22,24,pi)): bench(g,x,float(H(z)),z,ry);B(x,z,.9 if ry in(0,pi) else .35,.35 if ry in(0,pi) else .9,0,-1,H(z)+1)
# ================= the score tower
def tower(X,Z,y,w=5.6):
    S='#f3dfb2'
    with g.push(X,y,Z):
        h=w/2; ho=[(-1.6,0,1.6,5.4)]
        for k in range(4):
            with g.push(0,0,0,k*pi/2):
                op=k%2==0
                with g.push(0,0,h):
                    g.wall('stone',-h,0,h,8.0,0,ho if op else [(-.35,3.0,.35,4.9)],S,sub=.75)
                    if op: g.spandrel('stone',0,3.8,1.6,5.41,0,12,S);g.arch('stone',0,3.8,1.58,2.1,-.9,.14,n=14,col=S,key=1.6);[g.box('stone',t*1.84,0,-.38,.52,3.8,1.04,S,sub=.8) for t in(-1,1)];[g.box('stone',t*1.86,3.62,-.38,.72,.24,1.2,S,sub=9) for t in(-1,1)]
                    else: g.quad('plain',(-.35,3,-.3),(.35,3,-.3),(.35,4.9,-.3),(-.35,4.9,-.3),'#3a3128');g.arch('stone',0,4.65,.36,.56,-.3,.08,n=8,col=S)
                    for t in(-1,1): g.box('stone',t*(h-.34),0,.05,.8,8,.24,S,skip='b',sub=1);g.box('stone',t*(h-.34),0,.12,1.0,1.1,.4,S,skip='b',sub=1)
                    g.box('stone',0,7.75,.1,w+.5,.42,.5,S,skip='b',sub=1)
                    # the screen that goes all round
                    g.box('metal',0,8.2,.02,w+.14,.18,.2,'#8a6238',skip='b',sub=1);g.box('metal',0,11.5,.02,w+.14,.18,.2,'#8a6238',skip='b',sub=1); g.quad('screen',(-h,8.38,.0),(h,8.38,.0),(h,11.5,.0),(-h,11.5,.0),uv=(0,0,1,1),sub=9)
                    g.box('stone',0,11.68,.1,w+.4,.36,.46,S,skip='b',sub=1); g.wall('stone',-h,12.0,h,17.2,0,[(-.4,13.2,.4,15.6)] if not op else (),S,sub=.75)
                    if op: g.arch('metal',0,14.6,1.72,1.9,.02,.16,n=26,a0=0,a1=2*pi,col='#8a6238');q=[(0,14.6,.08)]+[(1.75*cos(t),14.6+1.75*sin(t),.08) for t in np.linspace(0,2*pi,27)];g.add('clock',q,[(0,0,1)]*28,[(.5+.493*(p[0])/1.75,.5+.493*(p[1]-14.6)/1.75) for p in q],[(0,i,i+1) for i in range(1,27)])
                    else: g.quad('shutter',(-.4,13.2,-.12),(.4,13.2,-.12),(.4,15.6,-.12),(-.4,15.6,-.12),'#d89a6a',uv=(0,0,1,1));g.arch('stone',0,15.3,.42,.66,-.2,.1,n=9,col=S)
                    for t in(-1,1):
                        for j in range(12): ww=.6 if j%2 else .4;g.box('stone',t*(h-ww/2+.03),12.05+j*.43,.0,ww,.40,.12,S,skip='b',sub=9)
                    g.box('stone',0,17.1,.12,w+.6,.4,.6,S,skip='b',sub=1)
                # the bell room
                b=h-.35
                with g.push(0,17.4,b):
                    g.wall('stone',-b,0,b,5.6,0,[(-1.35,1.05,1.35,4.7)],S,sub=.8);g.spandrel('stone',0,3.35,1.35,4.71,0,12,S);g.arch('stone',0,3.35,1.33,1.7,-.5,.1,n=12,col=S,key=1)
                    for t in(-1,1): g.box('stone',t*(b-.4),0,.03,.85,5.6,.22,S,skip='b',sub=1);g.quad('stone',*[(t*1.35,yy,zz) for yy,zz in(((1.05,-.5),(1.05,0),(4,0),(4,-.5)) if t>0 else((1.05,0),(1.05,-.5),(4,-.5),(4,0)))],S)
                    g.box('stone',0,1.0,-.15,2.7,.14,.42,S,sub=9);g.box('stone',0,1.75,-.15,2.7,.14,.36,S,sub=9)
                    for j in range(6): g.lathe('stone',-1.1+j*.44,1.12,-.15,[(.09,0),(.06,.08),(.12,.25),(.06,.5),(.09,.62)],7,S)
                    g.box('stone',0,5.5,.12,2*b+.7,.4,.6,S,skip='b',sub=1)
        g.quad('stone',(-h+.4,17.42,h-.4),(h-.4,17.42,h-.4),(h-.4,17.42,-h+.4),(-h+.4,17.42,-h+.4),'#b9a27a'); e=h+.25
        for k in range(4):
            with g.push(0,23.3,0,k*pi/2): g.quad('copper',(-e,-.0,e),(e,0,e),(0,3.4,0),(0,3.4,0),sub=.9);g.tube('metal',[(-e,.02,e),(-e/2,1.72,e/2),(0,3.42,0)],.08,6,'#a8683c');g.quad('plain',(-e,-.02,-e),(e,-.02,-e),(e*.0,-.02,0),(0,-.02,0),'#7a5a3a')
        g.lathe('metal',0,26.6,0,[(.34,0),(.36,.2),(.16,.36),(.14,.6),(.34,.85),(.34,1.05),(.12,1.3),(.10,1.7),(.04,2.6),(.001,3.6)],12,'#b98440')
        g.lathe('metal',0,19.2,0,[(1.0,0),(.92,.1),(.72,.5),(.62,1.1),(.42,1.45),(.001,1.55)],18,'#b07a34');g.bar('wood',(-2.2,21.0,0),(2.2,21.0,0),.24,.26,'#6a4426');g.bar('metal',(0,20.7,0),(0,21,0),.2,col=IRON)
        for t in(-1,1): g.quad('stone',*([(t*1.6,0,h),(t*1.6,0,-h),(t*1.6,5.4,-h),(t*1.6,5.4,h)] if t<0 else [(t*1.6,0,-h),(t*1.6,0,h),(t*1.6,5.4,h),(t*1.6,5.4,-h)]),S,sub=.8)
        A=np.linspace(0,pi,13)
        for a0,a1 in zip(A,A[1:]): p=lambda a:(1.6*cos(a),3.8+1.6*sin(a));g.quad('stone',(*p(a0),h),(*p(a1),h),(*p(a1),-h),(*p(a0),-h),S,sub=.8)
    for t in(-1,1): B(X+t*(w/2-.6+.1),Z,.72,w/2+.1)
    marks['tower']=[X,y,Z]
tower(float(cx(-110)),-110,float(H(-110)))
# ================= the ends: gates to the next parts of the city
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
gate(float(cx(-126)) if 0 else 0,-126,7,34,0,1); gate(-4,ZS-1,0,27,pi,2); marks['gates']=[[0,7,-124.6,'Stadium Heights'],[-4,0,ZS-2.6,'Blue Bay']]
B(-22,-124,6,3);B(21,-122,6,5)
for x,z in((-18,-122),(17,-121),(-13,-104),(14,-119)): tree(x,7*1.0 if z<-111 else float(H(z)),z,7.2,2.7,[0,1],130)
# ================= the other bank
g.quad('cobble',(-74,YB,30),(WB,YB,30),(WB,YB,-96),(-74,YB,-96),'#f3e6d4',sub=1.0); floor('flat',[(-74,30),(WB,30),(WB,-96),(-74,-96)],YB); g.quad('rough',(WB,-6,30),(WB,-6,-40.2),(WB,YB,-40.2),(WB,YB,30),'#ecdcb8',sub=1.2);g.quad('rough',(WB,-6,-47.8),(WB,-6,-96),(WB,YB,-96),(WB,YB,-47.8),'#ecdcb8',sub=1.2)
parapet([(WB,z) for z in np.linspace(30,-39.9,10)],y=YB,deep=-.2,h=.95,w=.4);parapet([(WB,z) for z in np.linspace(-48.1,-96,7)],y=YB,deep=-.2,h=.95,w=.4)
for it in row(lambda z:0*z-71.5,34,-100,-1,[7.4,8.4,6.8,9.0],[2,2,3,2,2],3,[1,0,1,0,0]): put((*it[:4],YB,*it[5:]),8,13)
B(-66,30.5,9,.6);B(-66,-96.5,9,.6); g.box('rough',-66,-1,30.4,13,3.4,.6,'#ecdcb8',sub=1.2);g.box('rough',-66,-1,-96.4,13,3.4,.6,'#ecdcb8',sub=1.2)
for i,z in enumerate((22,9,-6,-21,-34,-54,-68,-84)):
    if i%2: C(lantern(g,-62,YB,z,1.02)); marks['lamps'].append([-62,YB+3.1,z]);bench(g,-61.4,YB,z+3,pi/2);B(-61.4,z+3,.35,.9,0,-1,2)
    else: tree(-62.8,YB,z,6.8,2.5,[0,1,10],120);bed(-62.8,z,1.9,1.9,YB)
marks['trees']=1
