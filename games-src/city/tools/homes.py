# Home Hills: the cabin with moss on its roof, houses in a very old oak, the round tower, the champion's house, and the rooms in them.
import sport; from sport import *
rnd=random.Random(5); r=random.Random(23); WW=4.; Y1=1.2; Y2=4.6; Y3=9.
def cr(z): return 4*np.sin((58-np.clip(np.asarray(z,float),-60,66))/40)
K.H=staticmethod(lambda z:0*np.asarray(z,float));K.cx=staticmethod(cr);C0=lambda z:float(cr(z));W0=lambda z:C0(z)-WW;E0=lambda z:C0(z)+WW
marks.update(cell=34,mid=[2,0],farat=130,spawn=[0,0,58,pi],name='Home Hills');SUN=[.72,.50,.34];SUNC=[1.12,.84,.60];SKY=[.74,.84,1.12];HOR=[1.16,.96,.86]
DK='#2a2522';WD='#b07038';WD2='#8a5228';WL_='#e2b06a';CO='#efe6d6';ST='#ffeed8';WHT='#fbeee2'
exec(open('/home/claude/world/tools/hoop.py').read().split('def hoopm')[1].join(['def hoopm','']).split('def tank')[0]) if 0 else None
_h=open('/home/claude/world/tools/hoop.py').read();OR='#ee6a1c';exec('def hoopm'+_h.split('def hoopm')[1].split('def tank')[0])
def strip(za,zb,x0,x1,y): zs=np.arange(za,zb-.5,-1.);fl.append(dict(k='strip',z0=za,st=-1.,x0=[round(x0(z),2) for z in zs],x1=[round(x1(z),2) for z in zs],y=[y(z) for z in zs]))
# ================= the way
ground('cobble',lambda z:cr(z)-WW+.3,lambda z:cr(z)+WW-.3,66,-52,'#ffdcb8')
for s in(-1,1):
    zz=np.linspace(66,-52,60)
    for a,b in zip(zz,zz[1:]): g.bar('stone',(C0(a)+s*(WW-.12),.02,a),(C0(b)+s*(WW-.12),.02,b),.36,.22,'#e8d2b4')
ground('stone',lambda z:cr(z)-WW-.62,lambda z:cr(z)-WW+.1,66,-17,'#dcc8ac',lift=-.012);ground('stone',lambda z:cr(z)+WW-.1,lambda z:cr(z)+WW+.6,66,-50,'#dcc8ac',lift=-.006)
strip(66.,-52,lambda z:W0(z)-.05,lambda z:E0(z)+.05,lambda z:0.)
# ================= small helpers
def bx(mat,x,y,z,w,h,d,c='#ffffff',**k): g.box(mat,x,y,z,w,h,d,c,**k)
def beam(a,b,w=.2,h=None,c=WD): g.bar('wood',a,b,w,h,c)
def swall(pts,y=0,h=1.,deep=-1.,w=.55,cap=1,coll=1,c=ST):   # field stones
    for a,b in zip(pts,pts[1:]):
        a,b=np.array([a[0],0,a[1]],float),np.array([b[0],0,b[1]],float);l=float(np.linalg.norm(b-a));m=(a+b)/2;ry=float(np.arctan2(-(b-a)[2],(b-a)[0]))
        with g.push(m[0],y,m[2],ry): bx('cstone',0,deep,0,l+.1,h-deep,w,c,skip='u',sub=1.);cap and bx('stone',0,h,0,l+.14,.12,w+.14,'#e4d2b8',sub=1.2)
        if coll: B(float(m[0]),float(m[2]),l/2+.05,w/2,ry,y+deep,y+h)
def picket(pts,y=0,h=.95,gap=None):   # a low fence of boards
    for a,b in zip(pts,pts[1:]):
        a,b=np.array([a[0],y,a[1]],float),np.array([b[0],y,b[1]],float);l=float(np.linalg.norm(b-a));t=(b-a)/l;n=max(2,round(l/.24));ry=float(np.arctan2(-t[2],t[0]))
        for yy in(.25,.68): beam(a+[0,yy,0],b+[0,yy,0],.05,.09,'#c89058')
        for i in range(n+1):
            p=a+(b-a)*i/n
            with g.push(p[0],y,p[2],ry): bx('wood',0,.04,.03,.13,h-.10,.035,'#d8a468',skip='u',sub=9);g.tri('wood',(-.065,h-.06,.048),(.065,h-.06,.048),(0,h+.05,.048),'#d8a468');g.tri('wood',(.065,h-.06,.012),(-.065,h-.06,.012),(0,h+.05,.012),'#d8a468')
        m=(a+b)/2;B(float(m[0]),float(m[2]),l/2,.07,ry,y-1,y+h)
def wrail(a,b,h=1.,step=.42,c=WD,coll=1):   # a rail of beams
    a,b=np.array(a,float),np.array(b,float);l=float(np.linalg.norm(b-a));up=np.array([0,1,0.]);beam(a+up*h,b+up*h,.13,.10,c);beam(a+up*.16,b+up*.16,.10,.10,c);n=max(1,round(l/step))
    for i in range(1,n): p=a+(b-a)*i/n;bx('wood',p[0],p[1]+.18,p[2],.085,h-.2,.085,c,skip='tu',sub=9)
    for p in(a,b): bx('wood',p[0],p[1]-.05,p[2],.18,h+.2,.18,c,sub=9);bx('wood',p[0],p[1]+h+.15,p[2],.24,.07,.24,WD2,sub=9)
    if coll: m=(a+b)/2;B(float(m[0]),float(m[2]),float(np.hypot(*(b-a)[[0,2]]))/2,.08,float(np.arctan2(-(b-a)[2],(b-a)[0])),min(a[1],b[1])-.6,max(a[1],b[1])+h)
def hang(x,y,z,k=1.,arm=0):   # a lantern that hangs or stands
    g.lathe('lamp',x,y,z,[(.10*k,0),(.15*k,.34*k)],6,'#ffdc96',sm=0);g.lathe('metal',x,y+.34*k,z,[(.21*k,0),(.17*k,.06*k),(.05*k,.18*k),(.02*k,.26*k)],6,DK,sm=0);g.lathe('metal',x,y-.05*k,z,[(.001,0),(.13*k,.0),(.13*k,.05*k)],6,DK,sm=0);[g.bar('metal',(x+.105*k*cos(a),y,z+.105*k*sin(a)),(x+.155*k*cos(a),y+.34*k,z+.155*k*sin(a)),.018*k,col=DK) for a in np.arange(6)*pi/3]
def wlamp(x,y,z): g.tube('metal',[(x,y+.5,z),(x,y+.72,z+.14),(x,y+.66,z+.34),(x,y+.56,z+.36)],.028,6,DK);hang(x,y+.05,z+.36,1.)
def disc(mat,x,y,z,rr,uv=1,n=26,c='#ffffff'): V=[(x,y,z)]+[(x+rr*cos(t),y+rr*sin(t),z) for t in np.linspace(0,2*pi,n+1)];g.add(mat,V,[(0,0,1)]*len(V),[(.5,.5)]+[(.5+.47*cos(t),.5+.47*sin(t)) for t in np.linspace(0,2*pi,n+1)],[(0,i,i+1) for i in range(1,n+1)],c,Q=[(x,y,z+.35)]*len(V))
def rwindow(x,y,z,rr=.85): disc('rwin',x,y,z+.05,rr);g.tube('wood',[(x+rr*.97*cos(t),y+rr*.97*sin(t),z+.05) for t in np.linspace(0,2*pi,25)],.085,7,WD)
def qwin(x,y,z,w=1.15,h=1.35,sh='#5a94c8',fr=WD):   # a window with shutters
    g.quad('cwin',(x-w/2,y,z+.03),(x+w/2,y,z+.03),(x+w/2,y+h,z+.03),(x-w/2,y+h,z+.03),uv=(.0,.01,1,.99),sub=1);bx('wood',x,y-.14,z+.06,w+.4,.16,.18,fr,skip='b',sub=2);bx('wood',x,y+h,z+.06,w+.4,.18,.14,fr,skip='b',sub=2);[bx('wood',x+s*(w/2+.05),y,z+.05,.12,h,.10,fr,skip='b',sub=2) for s in(-1,1)]
    if sh:
        for s in(-1,1): xx=x+s*(w/2+.36);bx('plain',xx,y-.03,z+.05,.46,h+.06,.06,sh,skip='b',sub=2);[bx('plain',xx+t,y-.02,z+.082,.02,h+.04,.006,'#35648e',sub=9) for t in(-.08,.08)];[bx('metal',xx,y+q*h,z+.09,.40,.06,.02,DK,sub=9) for q in(.18,.78)]
def adoor(x,y,z,w=1.25,h=2.3,mat='bdoor',c='#ffffff',fr=WD):   # a door with a round top
    hs=h-w/2;n=10;P=[(x-w/2,y)]+[(x-w/2*cos(t),y+hs+w/2*sin(t)*.86) for t in np.linspace(0,pi,n+1)]+[(x+w/2,y)];top=max(p[1] for p in P);V=[(p[0],p[1],z+.05) for p in P];g.add(mat,V,[(0,0,1)]*len(V),[((p[0]-x)/w+.5,(p[1]-y)/(top-y)) for p in P],[(0,i+1,i) for i in range(1,len(P)-1)],c,Q=[(p[0],p[1],z+.3) for p in P])
    O=[(x-w/2-.10,y)]+[(x-(w/2+.10)*cos(t),y+hs+(w/2+.10)*sin(t)*.9) for t in np.linspace(0,pi,n+1)]+[(x+w/2+.10,y)];[g.bar('wood',(*a,z+.05),(*b,z+.05),.16,.2,fr) for a,b in zip(O,O[1:])]
def tufts(pts,s=.5,n=1,ti=(10,10,2),c='#e2ff9a'):   # moss that stands up a little
    for p in pts: g.card(p[0],p[1]+.10,p[2],s*r.uniform(.8,1.4),s*r.uniform(.6,1.),r.uniform(0,6.28),r.uniform(.2,1.2),r.choice(ti),lin(hexc(c))[None]*r.uniform(.75,1.),nrm=(r.uniform(-.3,.3),1,r.uniform(-.3,.3)),roll=r.uniform(-3,3))
def roofside(mat,a,b,c,d,col='#ffffff',t=.22,edge=WD,sub=.8):   # one half of a roof with a thickness: a,b below, c,d on the ridge
    if np.cross(np.subtract(b,a),np.subtract(d,a))[1]<0: a,b,c,d=b,a,d,c
    g.quad(mat,a,b,c,d,col,sub=sub);dn=np.array([0,-t,0]);a,b,c,d=[np.array(q,float) for q in(a,b,c,d)];g.quad('wood',b+dn,a+dn,d+dn,c+dn,WD2,sub=1.5);g.bar('wood',a+dn/2,b+dn/2,.10,t+.04,edge)
    for p,q in((a,d),(b,c)): g.bar('wood',p+dn*.6,q+dn*.6,.16,t*1.7,edge)
# ================= first terrace: the garden of the cabin
def terrace(pts,y,c='#cfe08a',sub=1.): g.quad('grass',*[(p[0],y-.01,p[1]) for p in pts],c,sub=sub);g.p[-1]['k']=2;floor('flat',pts,y)
TX0=-27.;TZ0,TZ1=64.6,19.4
GZ_=39.6
for a_,b_,k_ in((TZ0,GZ_+1.5,.55),(GZ_+1.5,GZ_-1.5,2.35),(GZ_-1.5,TZ1,.55)): ground('grass',lambda z:0*z+TX0,lambda z:cr(z)-WW-k_,a_,b_,'#cfe08a',y=Y1,dt=1.,dz=1.)
strip(TZ0,GZ_+1.4,lambda z:TX0,lambda z:W0(z)-.4,lambda z:Y1);strip(GZ_+1.6,GZ_-1.6,lambda z:TX0,lambda z:W0(z)-2.3,lambda z:Y1);strip(GZ_-1.4,TZ1-.4,lambda z:TX0,lambda z:W0(z)-.4,lambda z:Y1)   # the way in: three steps
wz=lambda a,b,n:[(W0(z)-.42,z) for z in np.linspace(a,b,n)]
swall(wz(TZ0,GZ_+1.5,8),0,Y1+.12);swall(wz(GZ_-1.5,TZ1,9),0,Y1+.12);swall([(TX0,TZ0),(W0(TZ0)-.42,TZ0)],0,Y1+.12,cap=1)
picket(wz(TZ0-.2,GZ_+1.6,7),Y1+.22);picket(wz(GZ_-1.6,TZ1+.3,8),Y1+.22)
xg=W0(GZ_)-.3
for i in range(6): bx('stone',xg-.17-.34*i,-.5,GZ_,.35,.5+.2*(i+1),3.0,'#e8d8be',skip='u',sub=1.)
for s in(-1,1): bx('cstone',xg-1.05,-.5,GZ_+s*1.62,2.3,1.85,.34,ST,skip='u',sub=1.);bx('stone',xg-1.05,1.35,GZ_+s*1.62,2.4,.12,.48,'#e4d2b8',sub=1.2);B(xg-1.05,GZ_+s*1.62,1.15,.17,0,-1,1.5)
floor('rampx',[(xg-2.3,GZ_+1.42),(xg+.7,GZ_+1.42),(xg+.7,GZ_-1.42),(xg-2.3,GZ_-1.42)],0,x0=xg+.0,x1=xg-2.0,y0=.0,y1=Y1)
CX,CZ=-16.4,27.6;CW,CD=8.6,9.4;PH=.62;EH=3.1;RH=3.0   # the cabin
def flagst(pts,y,w=1.5,c='#e8d6bc'):
    for i,(x,z) in enumerate(pts): n=9;R_=[w*.5*r.uniform(.78,1.1) for _ in range(n)];a0=r.random();V=[(x,y+.03,z)]+[(x+R_[k%n]*cos(2*pi*k/n+a0),y+.03,z+R_[k%n]*sin(2*pi*k/n+a0)*.8) for k in range(n+1)];g.add('slabs',V,[(0,1,0)]*len(V),[(p[0]/2.4+i*.3,-p[2]/2.4) for p in V],[(0,k+1,k) for k in range(1,n+1)],c,2)
def cabin(x,z,y):
    x0,x1,z0,z1=-CW/2,CW/2,CD/2,-CD/2
    with g.push(x,y,z):
        for(ax,az,ry,L_) in((x0,z0,0,CW),(x1,z0,pi/2,CD),(x1,z1,pi,CW),(x0,z1,-pi/2,CD)):
            with g.push(ax,0,az,ry):
                g.quad('lap',(0,PH,0),(L_,PH,0),(L_,PH+EH,0),(0,PH+EH,0),'#ffd890',sub=.9);bx('cstone',L_/2,-.6,.08,L_+.3,.6+PH,.3,ST,sub=.9)
                if ry in(0,pi): g.tri('lap',(0,PH+EH,0),(L_,PH+EH,0),(L_/2,PH+EH+RH,0),'#ffd890')
                for t in(.12,L_-.12): bx('wood',t,PH,.06,.36,EH+.1,.30,WD,skip='bu',sub=1.4);bx('wood',t,PH,.09,.5,.42,.40,WD,skip='bu',sub=2)
        o=.75;ry_=PH+EH+RH;e=PH+EH-o*RH/(CW/2);A=[(x0-o,e,z0+2.5),(x0-o,e,z1-.7),(0,ry_,z1-.7),(0,ry_,z0+2.5)];Bq=[(x1+o,e,z1-.7),(x1+o,e,z0+2.5),(0,ry_,z0+2.5),(0,ry_,z1-.7)]
        for q in(A,Bq): roofside('sedum',*[(p[0],p[1]+.28,p[2]) for p in q],col='#ffffff',t=.30)
        for q in(A,Bq):
            q=[np.array(p) for p in q]
            for i in range(150): u,v=r.random(),r.random()**1.1;p=(q[0]*(1-u)+q[1]*u)*(1-v)+(q[3]*(1-u)+q[2]*u)*v;tufts([p+[0,.26,0]],.62)
        for s in(-1,1): [beam((s*(x1+.05),PH+EH-.32,zz),(s*(x1+.62),PH+EH-.32-.05,zz),.16,.2,WD2) for zz in np.linspace(z0-.6,z1+.5,7)]
        for k in(0,.38,.72): [beam((s*(CW/2+.4)*(1-k),PH+EH+RH*k-.35,z0+.0),(s*(CW/2+.4)*(1-k),PH+EH+RH*k-.35,z0+.6),.2,.24,WD2) for s in(-1,1)]
        # the front: a porch, a blue door, a round window
        pz=z0+2.2;bx('wood',0,PH-.14,z0+1.12,CW-.2,.14,2.3,'#a06a3c',sub=1.);bx('cstone',0,-.6,z0+1.1,CW-.3,PH+.46,2.1,ST,skip='tub',sub=.9)
        with g.push(0,0,z0,0):
            adoor(-1.7,PH,.02,1.4,2.45);rwindow(1.35,PH+1.55,.02,.92);wlamp(-.25,PH+1.75,.04)
        for xx in(x0+.35,-.35,x1-.35): bx('wood',xx,PH,pz-.2,.30,2.75,.30,WD,skip='u',sub=1.4);bx('wood',xx,PH+.95,pz-.2,.42,.26,.42,WD2,sub=2);[beam((xx,PH+2.1,pz-.2),(xx+s*.6,PH+2.75,pz-.2),.12,.14,WD) for s in(-1,1) if abs(xx+s*.6)<x1]
        beam((x0+.1,PH+2.84,pz-.2),(x1-.1,PH+2.84,pz-.2),.26,.24,WD);roofside('sedum',(x0-.1,PH+2.95,pz+.35),(x1+.1,PH+2.95,pz+.35),(x1+.1,PH+3.45,z0+.0),(x0-.1,PH+3.45,z0+.0),t=.14);tufts([(r.uniform(x0,x1),PH+3.05+.45*t,pz+.3-2.3*t) for t in [r.random() for _ in range(46)]],.42)
        wrail((x0+.3,PH,z0+.2),(x0+.3,PH,pz-.2),.95);wrail((x1-.3,PH,z0+.2),(x1-.3,PH,pz-.2),.95);wrail((-.35,PH,pz-.2),(x1-.35,PH,pz-.2),.95)
        for i in range(3): bx('wood',-2.35,-.4,pz+.2+.34*i,3.0,.4+PH-.155*(i+1),.36,'#a06a3c',skip='u',sub=1.)
        for ax,az,ry,L_ in((x1,z0,pi/2,CD),(x0,z1,-pi/2,CD),(x1,z1,pi,CW)):
            with g.push(ax,0,az,ry): [qwin(L_*q,PH+.95,.02) for q in(.28,.72)] if ry!=pi else rwindow(L_/2,PH+1.6,.02,1.)
        bx('brick',2.2,PH+EH+.6,z1+2.2,1.1,RH+.6,.95,'#ffb898',sub=1.1);bx('stone',2.2,PH+EH+RH+1.2,z1+2.2,1.4,.3,1.25,CO,sub=1.2);g.lathe('clay',2.2,PH+EH+RH+1.5,z1+2.2,[(.30,0),(.28,.55),(.34,.58),(.34,.7),(.001,.66)],12,'#e07048')
    B(x,z,CW/2+.12,CD/2+.12,0,y-2,y+8)
    floor('flat',[(x-CW/2+.1,z+CD/2+2.25),(x+CW/2-.1,z+CD/2+2.25),(x+CW/2-.1,z+CD/2),(x-CW/2+.1,z+CD/2)],y+PH);zz=z+CD/2+2.2;floor('ramp',[(x-3.85,zz+1.1),(x-.85,zz+1.1),(x-.85,zz-.05),(x-3.85,zz-.05)],0,z0=zz+1.08,z1=zz+.0,y0=y,y1=y+PH)
cabin(CX,CZ,Y1);marks['cabin']=[CX-1.7,Y1+PH,CZ+CD/2+.9]
flagst([(W0(GZ_)-3.4,GZ_),(W0(GZ_)-5.,GZ_+.1),(W0(GZ_)-6.6,GZ_-.3),(W0(GZ_)-8.2,GZ_-1.1),(W0(GZ_)-9.8,GZ_-2.),(-15.6,37.),(-17.2,36.6),(-18.4,36.2)],Y1)
# ================= flowers
def hyd(x,z,rx,rz,ti,y,h=.55,s=(.34,.58)): bush(g,x,y+h*.75,z,rx,h,rz,ti,int(26*rx*rz+16),r,s)
def daisy(x,z,y,n=12,ti=7,rx=.8): [g.card(x+r.uniform(-rx,rx),y+.32+r.uniform(-.1,.1),z+r.uniform(-rx,rx),.55,.55,r.uniform(0,6.28),.5,ti,lin(hexc('#ffffff'))[None]*r.uniform(.85,1.),nrm=(0,1,.2),roll=r.uniform(-3,3)) for _ in range(n)];bush(g,x,y+.10,z,rx,.16,rx,[10,12],int(n*1.2),r,(.3,.5))
for z,ti in((48.6,[14,14]),(46.4,[14]),(44.2,[8,14]),(36.6,[7,7]),(34.6,[9,7]),(32.4,[8,8]),(30.2,[7]),(28.,[9]),(26,[14,14]),(23.8,[7,9]),(21.6,[14,8])): x=W0(z)-1.7;hyd(x,z,.85,1.05,ti,Y1,.42)
for x,z,ti in((-21.6,33.6,[14,14]),(-10.9,31.,[14,14]),(-10.9,27.6,[9,7]),(-10.9,24.4,[8,8]),(-21.8,28.,[14]),(-21.8,24.,[7,8]),(-13.,48.6,[14,14]),(-19,48.7,[8]),(-24.8,47,[14,8]),(-25.4,40,[7,9]),(-25.4,33,[14])): hyd(x,z,1.05,1.0,ti,Y1,.6)
for x,z in((-13.4,34.6),(-9.4,34.),(-8.8,45.4),(-15.8,44.6),(-21.4,42.6)): daisy(x,z,Y1,14,r.choice([7,9]),1.1)
# ================= stairs up to the second terrace, the round tower and the house of glass
SA0,SA1=17.6,13.2;xs=W0(15.4)+.2;nA=23;runA=.38
def stairs_w(xs,z0,z1,y0,n,run,skip_wall=()):   # up to the west
    zc=(z0+z1)/2
    for i in range(n): bx('stone',xs-run*(i+.5),y0-1.,zc,run+.02,1.+.2*(i+1),abs(z0-z1),'#ecd8ba',skip='u' ,sub=1.)
    xe=xs-n*run;floor('rampx',[(xe-.4,z0),(xs+.3,z0),(xs+.3,z1),(xe-.4,z1)],0,x0=xs+.05,x1=xe+.05,y0=y0,y1=y0+.2*n);return xe
xA=stairs_w(xs,SA0,SA1,0,nA,runA)
for z in(SA0+.3,SA1-.3):   # stone sides that go up in steps
    for i in range(6): x=xs-.4-i*1.46;h=.2*(1.46*(i+.9)/runA);bx('cstone',x-.55,-1.,z,1.5,1.7+h,.6,ST,skip='u',sub=1.);bx('stone',x-.55,.7+h,z,1.56,.12,.76,'#e4d2b8',sub=1.2);B(x-.55,z,.76,.3,0,-1,.8+h)
T2X0,T2X1,T2Z0,T2Z1=-31.,-9.7,SA0+.8,-15.4
terrace([(T2X0,T2Z0),(xA+.4,T2Z0),(xA+.4,SA1-.6),(T2X0,SA1-.6)],Y2);terrace([(T2X0,SA1-.6),(T2X1,SA1-.6),(T2X1,T2Z1),(T2X0,T2Z1)],Y2)
bx('cstone',(T2X0+xA)/2,-1,T2Z0,xA-T2X0,Y2+1.02,.6,ST,skip='u',sub=1.1);swall([(T2X0,T2Z0),(xA+.3,T2Z0)],Y2,.12,deep=-.2);picket([(-27,T2Z0-.2),(xA,T2Z0-.2)],Y2+.1)
for za,zb in((SA1-.6,6.),(6.,-1.),(-1.,-8.),(-8.,T2Z1)): swall([(T2X1,za),(T2X1,zb)],Y2,.75,deep=-6.)
way_=[(xA-.8,15.4),(-14.6,14.6),(-17,11.6),(-18.4,7.6)]
def pave(pts,y,w=2.,c='#f0d8b8'):
    P=np.array(pts,float);n=36;t=np.linspace(0,1,n);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];d/=d[-1];Q=np.stack([np.interp(t,d,P[:,0]),np.interp(t,d,P[:,1])],1)
    for _ in range(5): Q[1:-1]=(Q[:-2]+Q[1:-1]*2+Q[2:])/4
    T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];S=np.stack([-T[:,1],T[:,0]],1)*w/2
    for i in range(n-1): a,b=Q[i],Q[i+1];q=[(p[0],y+.012,p[1]) for p in(a-S[i],a+S[i],b+S[i+1],b-S[i+1])];q=q if np.cross(np.subtract(q[1],q[0]),np.subtract(q[2],q[0]))[1]>0 else q[::-1];g.add('cobble',q,[(0,1,0)]*4,[(p[0]/2.5,-p[2]/2.5) for p in q],[(0,1,2),(0,2,3)],c,2)
pave(way_+[(-18.9,6.6)],Y2);pave([(-14.6,14.6),(-12.6,10),(-12.6,2),(-13.,-1.4),(-13.4,-3.2)],Y2);pave([(-17,11.6),(-23.4,9.),(-25.2,2),(-25.,-8),(-22.2,-14.4)],Y2)
RX,RZ,RR=-19.,2.4,3.7
def tower(x,z,y):
    n=26;H_=3.5;A=np.linspace(0,2*pi,n+1)
    for a,b in zip(A,A[1:]): p=lambda t,h,k=0:(x+(RR+k)*sin(t),y+h,z+(RR+k)*cos(t));u0,u1=a*RR/2.4,b*RR/2.4;g.quad('cstone',p(a,-.6),p(b,-.6),p(b,H_),p(a,H_),'#ffe2ba',uv=(u0,-.25,u1,H_/2.4),sub=1.);g.quad('stone',p(a,-.6,.14),p(b,-.6,.14),p(b,.35,.14),p(a,.35,.14),CO,sub=2);g.quad('stone',p(a,.35,.14),p(b,.35,.14),p(b,.35),p(a,.35),CO,sub=2)
    g.lathe('slate',x,y+H_-.25,z,[(RR+.75,0),(RR*.62,1.65),(RR*.25,3.05),(.12,3.75)],28,'#ffffff',uvs=9);g.lathe('wood',x,y+H_-.42,z,[(RR+.1,.1),(RR+.80,.05),(RR+.78,.2)],28,WD2);g.lathe('metal',x,y+H_+3.45,z,[(.13,0),(.07,.2),(.12,.32),(.03,.5),(.001,1.)],8,'#5a6a78')
    for a,kind in((.12,'d'),(-1.05,'w'),(1.25,'w'),(2.3,'w'),(-2.2,'w')):
        with g.push(x+RR*sin(a)*.985,y,z+RR*cos(a)*.985,a):
            if kind=='d': adoor(0,.05,.04,1.25,2.3,mat='cdoor',c='#ffcf96');bx('stone',0,-.06,.6,1.9,.14,1.1,CO,sub=1);wlamp(1.05,1.75,.05)
            else:
                w,h=.95,1.5;P=[(-w/2,1.05)]+[(-w/2*cos(t),1.05+h-w/2+w/2*sin(t)) for t in np.linspace(0,pi,9)]+[(w/2,1.05)];V=[(p[0],p[1],.07) for p in P];g.add('cwin',V,[(0,0,1)]*len(V),[(p[0]/w+.5,(p[1]-1.05)/h) for p in P],[(0,i+1,i) for i in range(1,len(P)-1)],'#ffffff',Q=[(p[0],p[1],.4) for p in P]);O=[(-w/2-.12,1.05)]+[(-(w/2+.12)*cos(t),1.05+h-w/2+(w/2+.12)*sin(t)) for t in np.linspace(0,pi,9)]+[(w/2+.12,1.05)];[g.bar('stone',(*p,.06),(*q,.06),.22,.2,CO) for p,q in zip(O,O[1:])];bx('stone',0,.92,.10,1.4,.14,.34,CO,sub=2)
    climber(g,[(-1.4,.4),(-1.2,1.6),(-.7,2.7),(.4,3.2)],0,r,(14,14,4,10),0) if 0 else None
    with g.push(x+RR*sin(-.42),y,z+RR*cos(-.42),-.42): climber(g,[(0,.3),(.1,1.4),(-.1,2.5),(.7,3.1)],.05,r,(14,14,10,4),70,.7)
    C((x,z,RR+.1,y-2,y+6))
tower(RX,RZ,Y2);marks['tower']=[RX+.6,Y2,RZ+RR+1.2]
GX0,GX1,GZ0,GZ1=-17.,-10.7,-4.,-12.6   # the house of glass
def glasshouse(y):
    h=2.7;rh=1.7;xm=(GX0+GX1)/2;WI='#f4f6f4';d0=xm-.75,xm+.75
    def pane(a,b,c,d):
        g.quad('glass',a,b,c,d,sub=9);g.quad('glass',b,a,d,c,sub=9)
    for z,s in((GZ0,1),(GZ1,-1)):
        for x in np.linspace(GX0,GX1,8): g.bar('plain',(x,y,z),(x,y+h+rh*(1-abs(x-xm)/((GX1-GX0)/2)),z),.07,.07,WI)
        for yy in(.0,1.35,h): 
            for a,b in(((GX0,d0[0]),(d0[1],GX1)) if s>0 and yy<2 else ((GX0,GX1),)): g.bar('plain',(a,y+yy+.04,z),(b,y+yy+.04,z),.07,.08,WI)
        for a,b in(((GX0,d0[0]),(d0[1],GX1)) if s>0 else ((GX0,GX1),)): pane((a,y,z),(b,y,z),(b,y+h,z),(a,y+h,z));bx('cstone',(a+b)/2,y-.3,z,b-a,.75,.3,ST,sub=1.2);B((a+b)/2,z,(b-a)/2,.15,0,y-1,y+h)
        P=[(GX0,y+h,z),(GX1,y+h,z),(xm,y+h+rh,z)]
        for q in(P,P[::-1]): n_=(0,0,1) if q is P else(0,0,-1);g.add('glass',q,[n_]*3,[(0,0)]*3,[(0,1,2)])
    for x,s in((GX0,-1),(GX1,1)):
        for z in np.linspace(GZ0,GZ1,8): g.bar('plain',(x,y,z),(x,y+h,z),.07,.07,WI);g.bar('plain',(x,y+h,z),(xm,y+h+rh,z),.06,.08,WI)
        for yy in(1.35,h): g.bar('plain',(x,y+yy+.04,GZ0),(x,y+yy+.04,GZ1),.07,.08,WI)
        pane((x,y,GZ0),(x,y,GZ1),(x,y+h,GZ1),(x,y+h,GZ0));pane((x,y+h,GZ0),(x,y+h,GZ1),(xm,y+h+rh,GZ1),(xm,y+h+rh,GZ0));bx('cstone',x,y-.3,(GZ0+GZ1)/2,.3,.75,GZ0-GZ1,ST,sub=1.2);B(x,(GZ0+GZ1)/2,.15,(GZ0-GZ1)/2,0,y-1,y+h)
    g.bar('plain',(xm,y+h+rh+.04,GZ0),(xm,y+h+rh+.04,GZ1),.12,.12,WI);g.quad('slabs',(GX0,y+.02,GZ0),(GX1,y+.02,GZ0),(GX1,y+.02,GZ1),(GX0,y+.02,GZ1),'#f0dcc0',sub=.9);g.p[-1]['k']=2
    for x in(GX0+.75,GX1-.75):
        bx('wood',x,y+.72,(GZ0+GZ1)/2-.4,.95,.07,6.6,'#c89058',sub=1.);[bx('wood',x+a,y,z,.09,.72,.09,WD2,sub=9) for a in(-.36,.36) for z in np.linspace(GZ0-1.6,GZ1+.8,4)];B(x,(GZ0+GZ1)/2-.4,.5,3.35,0,y-1,y+1.6)
        for i in range(6): pot(g,x+r.uniform(-.15,.15),y+.79,GZ0-1.5-i*1.12,.55,'low',[[6],[14],[9],[7],[8],[4]][(i+int(x))%6],r)
    pot(g,xm,y+.02,GZ1+1.,1.2,'ball',(10,9),r);C((xm,GZ1+1.,.5,y-1,y+2))
glasshouse(Y2);marks['glass']=[(GX0+GX1)/2,Y2,GZ0-3.]
for x,z,ti in((-23.4,12.6,[14,14]),(-20.8,14.6,[8,14]),(-29.6,14,[14]),(-29.8,6,[7,9]),(-29.8,-2,[14,8]),(-15,8.6,[8,8]),(-15.2,5.4,[14]),(-10.8,9.4,[14,8]),(-10.8,4.6,[7,9]),(-10.8,.2,[8,8]),(-20.4,-3.8,[14,14]),(-20.2,-8.,[9,7]),(-28.6,-10,[14])): hyd(x,z,1.05,1.1,ti,Y2,.6)
# apple trees
def apple(x,z,y,h=4.6):
    leaftree(g,x,y-.1,z,h,h*.42,[0,1,10],r,150,trunk='#8a6a50');C((x,z,.28,y-1,y+4))
    for _ in range(26): a=r.uniform(0,6.28);e=r.uniform(-.5,.9);R=h*.40;g.lathe('plain',x+cos(a)*cos(e)*R,y+h-h*.40+sin(e)*R*.8,z+sin(a)*cos(e)*R,[(.001,0),(.085,.05),(.09,.10),(.001,.16)],7,r.choice(['#e23a26','#f0542c','#d82a20']))
for x,z in((-28.4,10),(-29.,-6.4)): apple(x,z,Y2)
# between the wall and the way: a bed with trees and flowers
B((T2X1+W0(0))/2-.4,-1.,abs(T2X1-W0(0))/2,14.6,0,-1,1.6) if 0 else None
ground('grass',lambda z:0*z+T2X1,lambda z:cr(z)-WW-.5,SA1-.6,-17,'#cfe08a',y=.7,dt=1.,dz=1.)
swall([(W0(z)-.42,z) for z in np.linspace(SA1-.6,-17,9)],0,.8);swall([(T2X1-.2,-17),(W0(-17)-.42,-17)],0,.8)
for i,z in enumerate((9.6,3.6,-3.2,-10.4,-14.6)): (apple if i%2==0 else lambda x,z,y:tree(x,y,z,4.4,1.7,[0,1],110))((T2X1+W0(z))/2-.2,z,.7)
for i in range(24): z=11.6-i*1.17;hyd(W0(z)-1.15 if i%2 else T2X1+1.1,z,.7,.85,[[14,14],[7],[8,8],[9,7],[14,8]][i%5],.7,.45)
with g.push(T2X1+.32,0,0,pi/2): [climber(g,[(-z,.9),(-z+.4,2.4),(-z-.3,3.8),(-z+.6,5.)],.02,r,(4,4,10,2),60,1.1) for z in(8,0,-8)]
# ================= third terrace: the champion's house
nB=22;xb0,xb1=-24.6,-20.2;zb=T2Z1+.2
for i in range(nB): bx('stone',(xb0+xb1)/2,Y2-1.,zb-.38*(i+.5),xb1-xb0,1.+.2*(i+1),.40,'#ecd8ba',skip='u',sub=1.)
ze=zb-nB*.38;floor('ramp',[(xb0,zb+.3),(xb1,zb+.3),(xb1,ze-.4),(xb0,ze-.4)],0,z0=zb-.05,z1=ze-.05,y0=Y2,y1=Y3)
for x in(xb0-.3,xb1+.3):
    for i in range(6): z=zb-.2-i*1.42;h=.2*(1.42*(i+.9)/.38);bx('cstone',x,Y2-1.,z-.6,.6,1.7+h,1.46,ST,skip='u',sub=1.);bx('stone',x,Y2+.7+h,z-.6,.76,.12,1.5,'#e4d2b8',sub=1.2);B(x,z-.6,.3,.74,0,Y2-1,Y2+.8+h)
T3X0,T3X1,T3Z0,T3Z1=-42.,-9.7,ze+.0,-50.
terrace([(T3X0,T3Z0),(T3X1,T3Z0),(T3X1,T3Z1),(T3X0,T3Z1)],Y3)
for a,b in(((T3X0,T3Z0+.3),(xb0-.6,T3Z0+.3)),((xb1+.6,T3Z0+.3),(T3X1,T3Z0+.3))): swall([a,b],Y3,.8,deep=-7.)
for za,zb_ in((T3Z0,-30),(-30,-37),(-37,-44),(-44,T3Z1)): swall([(T3X1,za),(T3X1,zb_)],Y3,.8,deep=-11.)
swall([(T3X0,T3Z1),(-30,T3Z1),(-20,T3Z1),(T3X1,T3Z1)],Y3,.8,deep=-11.)
HX0,HX1,HZ0,HZ1=-31.,-16.,-31.6,-44.4;PL=.9;F_=3.7
def inwin(mat,cell,x0,y0,x1,y1,z,cols=2,rows=3):
    i,j=cell%cols,cell//cols;e=.006;g.quad(mat,(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),uv=(i/cols+e,1-(j+1)/rows+e,(i+1)/cols-e,1-j/rows-e),sub=1.2);[bx('metal',(x0+x1)/2,yy-.06,z+.02,x1-x0+.14,.12,.12,DK,skip='b',sub=9) for yy in(y0,y1)];[bx('metal',xx,y0,z+.02,.12,y1-y0,.12,DK,skip='b',sub=9) for xx in(x0,x1)]
def slats(x0,y0,x1,y1,z,c='#e8963c'): g.quad('wood',(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),'#c87a34',sub=1.1,rot=1);n=max(2,round((x1-x0)/.22));[bx('wood',x0+(i+.5)*(x1-x0)/n,y0,z+.03,.12,y1-y0,.07,'#e0904a',skip='btu',sub=2) for i in range(n)]
def champion(y):
    W,D=HX1-HX0,HZ0-HZ1;T=PL+2*F_
    with g.push(HX0,y,HZ0):
        for k,(ax,az,ry,L_) in enumerate(((0,0,0,W),(W,0,pi/2,D),(W,-D,pi,W),(0,-D,-pi/2,D))):
            with g.push(ax,0,az,ry):
                bx('stone',L_/2,-.8,.10,L_+.3,PL+.8,.3,'#f6dcc0',skip='u',sub=1.2);g.quad('plain',(0,PL,0),(L_,PL,0),(L_,T,0),(0,T,0),WHT,sub=1.2)
                for f in range(2):
                    yy=PL+f*F_;bx('plain',L_/2,yy+F_-.35,.16,L_+.44,.5,.42,WHT,sub=1.4)
                    if k==0:
                        if f==0: inwin('rooms',4,10.4,yy+.5,14.3,yy+3.,.04)
                        else: inwin('rooms',5,5.2,yy+.25,11.,yy+3.,.04);slats(11.5,yy,13.4,yy+3.3,.03)
                    elif k==1: inwin('rooms',(3,1)[f],.9,yy+.5,5.2,yy+3.,.04);slats(5.6,yy+.1,7.3,yy+3.3,.03);inwin('rooms',(2,0)[f],7.7,yy+.5,12.,yy+3.,.04)
                    elif k==2: inwin('rooms',(2,0)[f],1.,yy+.45,6.2,yy+3.05,.04);slats(6.6,yy,8.4,yy+3.3,.03);inwin('rooms',(3,1)[f],8.8,yy+.45,14.,yy+3.05,.04)
        # the front door under a roof, steps, the balcony
        X=5.3
        for i in range(3): bx('stone',X,-.4,1.6+.36*(i+.5)+.5,6.2+.5*i,PL+.4-.3*(i+0)-.0,.36,'#f6dcc0',skip='u',sub=1.)
        bx('stone',X,-.4,1.05,6.2,PL+.4,2.1,'#f6dcc0',skip='u',sub=1.);g.quad('wood',(X-1.15,PL,.05),(X+1.15,PL,.05),(X+1.15,PL+2.75,.05),(X-1.15,PL+2.75,.05),'#e08a3c',sub=.8,rot=1);bx('metal',X,PL,.07,.03,2.75,.03,DK,sub=9);[bx('metal',X+s*.22,PL+.8,.14,.06,1.2,.06,DK,sub=9) for s in(-1,1)]
        for s in(-1,1): inwin('rooms2',0,X+s*1.75-.45,PL,X+s*1.75+.45,PL+2.75,.04,2,1)
        bx('plain',X-.1,PL+3.0,1.25,7.0,.42,2.5,WHT,sub=1.);[g.lathe('lamp',X+a,PL+2.98,1.3,[(.001,0),(.10,.0),(.10,.02)],8,'#ffe4b0') for a in(-1.4,0,1.4)]
        yb=PL+F_+.05;bx('plain',8.1,yb-.42,1.05,6.6,.42,2.1,WHT,sub=1.);[g.bar('metal',a,b,.05,.05,DK) for a,b in(((4.9,yb+1.,2.),(11.3,yb+1.,2.)),((4.9,yb+1.,.1),(4.9,yb+1.,2.)),((11.3,yb+1.,.1),(11.3,yb+1.,2.)))];[bx('metal',xx,yb,2.,.05,1.,.05,DK,sub=9) for xx in np.linspace(4.9,11.3,6)];g.quad('glass',(4.9,yb+.1,2.),(11.3,yb+.1,2.),(11.3,yb+.9,2.),(4.9,yb+.9,2.),sub=9);pot(g,5.7,yb,1.1,1.1,'low',(10,2,3),r)
        # the round part
        R=3.3;cx_,cz_=-1.7,-1.4;A=np.linspace(0,2*pi,41);P_=lambda t,h,k=0:(cx_+(R+k)*sin(t),h,cz_+(R+k)*cos(t));TT=T+1.5
        for a,b in zip(A,A[1:]):
            m=(a+b)/2;m=(m+pi)%(2*pi)-pi;gl=-.95<m<.55
            g.quad('stone',P_(a,-.8,.14),P_(b,-.8,.14),P_(b,PL,.14),P_(a,PL,.14),'#f6dcc0',sub=1.2);g.quad('stone',P_(a,PL,.14),P_(b,PL,.14),P_(b,PL),P_(a,PL),'#f6dcc0',sub=2)
            for y0,y1,win in((PL,PL+.35,0),(PL+.35,PL+3.55,1),(PL+3.55,PL+4.4,0),(PL+4.4,TT-.9,1),(TT-.9,TT,0)):
                if win and gl:
                    c0=1 if y0<PL+1 else 0;u=lambda t:(((t+pi)%(2*pi)-pi)+.95)/1.5;ua,ub=max(0,u(a+1e-6)),min(1,u(b-1e-6));g.quad('rooms2',P_(a,y0),P_(b,y0),P_(b,y1),P_(a,y1),uv=(c0/2+.01+ua*.48,.01,c0/2+.01+ub*.48,.99),sub=1.5)
                else: (g.quad('wood',P_(a,y0,.05),P_(b,y0,.05),P_(b,y1,.05),P_(a,y1,.05),'#d8863a',sub=1.2,rot=1),[g.bar('wood',P_(a+(b-a)*q,y0,.08),P_(a+(b-a)*q,y1,.08),.10,.07,'#e89a50') for q in(.25,.75)])
        for t in np.linspace(-.95,.55,5): [g.bar('metal',P_(t,y0,.03),P_(t,y1,.03),.09,.09,DK) for y0,y1 in((PL+.35,PL+3.55),(PL+4.4,TT-.9))]
        for yy in(PL+.38,PL+3.52,PL+4.42,TT-.92): [g.bar('metal',P_(a,yy,.03),P_(b,yy,.03),.10,.10,DK) for a,b in zip(np.linspace(-.95,.55,13),np.linspace(-.95,.55,13)[1:])]
        g.lathe('plain',cx_,TT,cz_,[(R+.05,0),(R+.75,.0),(R+.80,.1),(R+.80,.5),(R+.70,.6),(R+.4,.6),(R+.35,.5),(.001,.5)],40,WHT)
        g.quad('conc',(0,T,0),(W,T,0),(W,T,-D),(0,T,-D),'#d8ccbc',sub=1.);bx('plain',W/2,T-.02,-.0,W+.44,.34,.42,WHT,sub=1.4);bx('plain',W/2,T-.02,-D,W+.44,.34,.42,WHT,sub=1.4);bx('plain',W,T-.02,-D/2,.42,.34,D+.4,WHT,sub=1.4);bx('plain',0,T-.02,-D/2-1.6,.42,.34,D-3.,WHT,sub=1.4)
    B((HX0+HX1)/2,(HZ0+HZ1)/2,W/2+.15,D/2+.15,0,y-2,y+T-.4);C((HX0-1.7,HZ0-1.4,R+.15,y-2,y+TT+3));return y+T
YR=champion(Y3);marks['champ']=[HX0+5.3,Y3+PL,HZ0+1.3];marks['roof']=[HX1-2.2,YR,HZ0-1.8]
xq=HX0+5.3;zq_=HZ0+2.1;floor('flat',[(xq-3.1,zq_),(xq+3.1,zq_),(xq+3.1,HZ0),(xq-3.1,HZ0)],Y3+PL);floor('ramp',[(xq-3.1,zq_+1.3),(xq+3.1,zq_+1.3),(xq+3.1,zq_-.1),(xq-3.1,zq_-.1)],0,z0=zq_+1.25,z1=zq_,y0=Y3,y1=Y3+PL)
floor('flat',[(HX0,HZ0),(HX1,HZ0),(HX1,HZ1),(HX0,HZ1)],YR)
def paint(x0,x1,z0,z1,y,c): g.quad('clay',(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0),c,sub=.8);g.p[-1]['k']=2
qx0,qx1,qz0,qz1=HX0+2.2,HX1-.6,HZ1+.7,HZ0-.7;qm=(qz0+qz1)/2;paint(qx0,qx1,qz0,qz1,YR+.012,'#2f7480');paint(qx1-5.4,qx1-.5,qm-1.9,qm+1.9,YR+.022,'#ef6f24');Yl=YR+.034
line([(qx0+.4,qz0+.4),(qx1-.5,qz0+.4),(qx1-.5,qz1-.4),(qx0+.4,qz1-.4),(qx0+.4,qz0+.4)],Yl);line([(qx1-.5,qm-1.9),(qx1-5.4,qm-1.9)],Yl);line([(qx1-5.4,qm-1.9),(qx1-5.4,qm+1.9)],Yl);line([(qx1-5.4,qm+1.9),(qx1-.5,qm+1.9)],Yl);line(arc(qx1-5.4,qm,1.6,0,2*pi,36),Yl);line(arc(qx1-1.6,qm,5.3,pi/2,3*pi/2,30),Yl)
hoopm(qx1-1.9,YR,qm,-pi/2,'pole');marks['courts']=[dict(n='Home court',y=YR+.03,x0=HX0+.4,x1=HX1-.4,z0=HZ1+.4,z1=HZ0-.4,h=[[qx1-1.9,qm,round(-pi/2,4)]],b=[[qx0+4.4,qm-2.4]])]
fence([(HX0+1.9,HZ0-.12),(HX1-.12,HZ0-.12),(HX1-.12,HZ1+.12),(HX0+.12,HZ1+.12),(HX0+.12,HZ0-4.6)],YR,2.1,.32,mural=0,col=DK)
pave([((xb0+xb1)/2,T3Z0-.2),((xb0+xb1)/2-.4,-26.4),(HX0+5.6,-28.0)],Y3,3.2)
for x,z,ti in((-18.4,-29.8,[14,14]),(-13.4,-26,[8,14]),(-13.2,-34,[7,9]),(-13,-40,[14]),(-12.8,-46,[8,8]),(-29.6,-25.6,[14,14]),(-34.4,-25.8,[9,7]),(-39.6,-30,[14,8]),(-39.6,-38,[7]),(-34,-47.4,[14])): hyd(x,z,1.15,1.1,ti,Y3,.65)
for x,z,h in((-12.6,-28.8,6.4),(-39,-26,7),(-39.4,-46,7),(-12.4,-43,6.4)): tree(x,Y3,z,h,h*.36,[0,1,10],150)
# ================= the oak
OX,OZ=19.,18.5
def oak(n_=1):
    rt=random.Random(7);LA=np.array([12.4,8.6,18.6]);LB=np.array([25.6,9.,16.6])
    def curve(P,m=16):
        P=np.array(P,float);t=np.linspace(0,1,m);d=np.linspace(0,1,len(P));Q=np.stack([np.interp(t,d,P[:,i]) for i in range(3)],1)
        for _ in range(3): Q[1:-1]=(Q[:-2]+Q[1:-1]*2+Q[2:])/4
        return Q
    def strand(P,r0,r1,m=16,n=9): Q=curve(P,m);rr=np.linspace(0,1,m);R=r0+(r1-r0)*rr**.8;k0=len(g.p);g.tube('bark',Q,R,n,'#ffffff');p=g.p[-1];p['U']=p['U']*np.array([max(1,round(r0*2.4)),1.1*np.linalg.norm(Q[-1]-Q[0])/m/2.2*1.2])
    for i in range(9):   # ropes of wood that wind up and part
        a=2*pi*i/9;L=LA if cos(a)<.05 else LB;b=a+.55;c=a+1.1;ro=(OX+3.4*cos(a),-.3,OZ+3.1*sin(a));sp=np.array([rt.uniform(-.6,.6),0,rt.uniform(-.7,.7)])
        strand([ro,(OX+2.1*cos(b),1.5,OZ+1.9*sin(b)),(OX+1.35*cos(c),3.6,OZ+1.2*sin(c)),(OX+(L[0]-OX)*.42+.7*cos(c),5.4,OZ+(L[2]-OZ)*.4+.7*sin(c)),L+sp],1.02,.62)
    g.lathe('bark',OX,-.3,OZ,[(2.5,0),(1.7,1.6),(1.35,3.2),(1.2,4.6),(.6,5.1)],14,'#ffffff',uvs=4)
    for i in range(17):   # roots
        a=2*pi*i/17+rt.uniform(-.12,.12);l=rt.uniform(4.6,7.6)
        if abs((a-1.72+pi)%(2*pi)-pi)<.25: l=4.2
        P=[(OX+2.*cos(a),1.0,OZ+2.*sin(a)),(OX+3.*cos(a+.06),.42,OZ+3.*sin(a+.06)),(OX+l*.7*cos(a-.05),.16,OZ+l*.7*sin(a-.05)),(OX+l*cos(a+.1),-.16,OZ+l*sin(a+.1))];strand(P,.62,.10,10,7)
    C((OX,OZ,3.0,-1,5));lob=[]
    def limb(a,b,r0,r1,dep):
        a,b=np.array(a,float),np.array(b,float);m=(a+b)/2+np.array([rt.uniform(-.8,.8),rt.uniform(.2,1.),rt.uniform(-.8,.8)]);strand([a,m,b],r0,r1,9,7)
        if dep==0: lob.append(b);return
        for k in range(3 if dep==2 else 2): d=(b-a)*np.array([1,.55,1])/np.linalg.norm(b-a);an=rt.uniform(-1.1,1.1);d=np.array([d[0]*cos(an)-d[2]*sin(an),abs(d[1])*.6+rt.uniform(.0,.35),d[0]*sin(an)+d[2]*cos(an)]);limb(b,b+d*rt.uniform(2.2,3.6),r1,r1*.55,dep-1)
        lob.append(b)
    for L in(LA,LB):
        s=-1 if L is LA else 1
        for d in((s*3.6,2.6,1.4),(s*2.2,3.4,-2.4),(s*-1.2,4.4,.6),(s*1.6,2.8,4.2),(s*4.4,1.4,-1.8)): limb(L,L+np.array(d,float),.5,.26,1)
    limb((OX+1,4.8,OZ-1.),(OX+.5,8.6,OZ-5.),.55,.3,2);lob+= [np.array(p,float) for p in((OX,14.6,OZ),(OX-4,14.2,OZ+1),(OX+4.4,14.4,OZ-.6),(OX-8.6,12.4,OZ+1.6),(OX+9.6,12.8,OZ-1),(OX,13.8,OZ+4.6),(OX+1,13.6,OZ-5.6),(OX-5,13.2,OZ-4.4),(OX+6,13.4,OZ+4.2),(OX-6,13.,OZ+5.4),(OX-2,15.6,OZ-2),(OX+2.4,15.8,OZ+1.6),(OX-3,14.4,OZ+4.6),(OX+3.4,14.2,OZ-4),(OX+8,14.2,OZ+2.6),(OX-8,13.8,OZ-1.6),(OX+11.2,11.6,OZ+2.),(OX-10.4,11.4,OZ-1.4),(OX+3,12.4,OZ+7.),(OX-2,12.,OZ+7.2))]
    c=np.array([OX,10.5,OZ])
    for q in lob:
        if q[1]<9.4 and abs(q[2]-20)<4: q=q+[0,1.6,0]
        R=rt.uniform(2.0,2.9)
        for i in range(46):
            d=np.array([rt.gauss(0,1),rt.gauss(.2,.55),rt.gauss(0,1)]);d/=np.linalg.norm(d);p=q+d*np.array([R,R*.62,R])*rt.uniform(.6,1.05);o=p-c;o/=np.linalg.norm(o)+1e-6;w=rt.uniform(1.0,1.7);u=(p[1]-9)/7;g.card(*p,w,w,np.arctan2(o[0],o[2])+rt.uniform(-1,1),rt.uniform(-.7,.9),rt.choice([0,1,1,10]),lin(hexc('#ffffff'))[None]*(.68+.30*min(1,max(0,u))),nrm=o*.7+np.array([0,.5,0]),roll=rt.uniform(-3,3))
oak()
def deck(x0,x1,z0,z1,y,sides):   # boards on beams, rails where there is no way
    bx('wood',(x0+x1)/2,y-.10,(z0+z1)/2,x1-x0,.10,z0-z1,'#c08850',sub=.9);[beam((x,y-.24,z0),(x,y-.24,z1),.2,.26,WD2) for x in np.linspace(x0+.2,x1-.2,4)];[beam((x0,y-.42,z),(x1,y-.42,z),.22,.24,WD2) for z in(z0-.3,z1+.3)];floor('flat',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],y)
    for a,b in sides: wrail((a[0],y,a[1]),(b[0],y,b[1]),.95)
def hut(x,z,y,w,d,c,rc,dc,ry=0,mat='roof'):
    h=2.35;rh=1.45
    with g.push(x,y,z,ry):
        for k,(L_,D) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2):
                g.quad('lap',(-L_/2,0,D/2),(L_/2,0,D/2),(L_/2,h,D/2),(-L_/2,h,D/2),c,sub=.8);[bx('wood',s*(L_/2-.02),0,D/2,.18,h,.18,WD,skip='u',sub=2) for s in(-1,1)]
                if k%2==0: g.tri('lap',(-L_/2,h,D/2),(L_/2,h,D/2),(0,h+rh,D/2),c)
                if k==0:
                    bx('plain',0,.02,D/2+.02,.95,1.95,.06,dc,sub=1.2);g.quad('cwin',(-.30,1.15,D/2+.06),(.30,1.15,D/2+.06),(.30,1.75,D/2+.06),(-.30,1.75,D/2+.06),uv=(0,0,1,1),sub=2);[bx('wood',s*.56,0,D/2+.03,.14,2.05,.12,WD,sub=2) for s in(-1,1)];bx('wood',0,2.0,D/2+.03,1.26,.14,.12,WD,sub=2);[qwin(s*(L_/2-.72),.85,D/2+.0,.72,.85,None) for s in(-1,1)] if L_>3.4 else None;wlamp(.82,1.35,D/2+.02)
                    beam((-L_/2-.1,h-.02,D/2+.42),(L_/2+.1,h-.02,D/2+.42),.14,.16,WD);[beam((s*L_/4,h,D/2+.42),(0,h+rh*.72,D/2+.42),.10,.12,WD) for s in(-1,1)];beam((0,h,D/2+.42),(0,h+rh*.9,D/2+.42),.12,.12,WD)
                else: qwin(0,.85,D/2+.0,.95,.95,None)
        o=.5;e=h-o*rh/(w/2);[roofside(mat,*q,col=rc,t=.12) for q in([(-w/2-o,e,d/2+.65),(-w/2-o,e,-d/2-.45),(0,h+rh,-d/2-.45),(0,h+rh,d/2+.65)],[(w/2+o,e,-d/2-.45),(w/2+o,e,d/2+.65),(0,h+rh,d/2+.65),(0,h+rh,-d/2-.45)])]
        beam((0,h+rh+.02,-d/2-.5),(0,h+rh+.02,d/2+.7),.16,.12,WD2)
    B(x,z,w/2+.08,d/2+.08,ry,y-.3,y+4)
YA,YB=5.6,6.4;ax0,ax1,az0,az1=8.4,15.6,23.6,16.6;bx0,bx1,bz0,bz1=22.4,28.6,23.,16.8;BZ=22.2
deck(ax0,ax1,az0,az1,YA,(((ax0,az0),(ax0,az1)),((ax0,az0),(10.35,az0)),((13.75,az0),(ax1,az0)),((ax1,az0),(ax1,BZ+.75)),((ax1,BZ-.75),(ax1,az1)),((ax1,az1),(ax0,az1))));hut(12.,19.3,YA,4.2,3.8,'#e0a060','#d86a58','#b83a2a')
deck(bx0,bx1,bz0,bz1,YB,(((bx0,bz0),(bx1-1.6,bz0)),((bx0,BZ-.75),(bx0,bz1)),((bx1,bz0),(bx1,bz1)),((bx1,bz1),(bx0,bz1))));hut(25.7,18.9,YB,3.6,3.3,'#9ab0b8','#9ac4e8','#2f6a94',mat='slate')
for x,z,y,tx,tz in((9.2,23,YA,15,20.4),(9.2,17.4,YA,15,18.6),(15,23,YA,17.4,20.4),(28,22.4,YB,23.,19.6),(28,17.4,YB,23,18.),(22.9,22.4,YB,21.2,20)): beam((x,y-.5,z),(tx,y-3.0,tz),.26,.26,WD2)
# the hanging bridge
n=16;P=[]
for i in range(n+1): t=i/n;P.append((ax1+(bx0-ax1)*t,YA+(YB-YA)*t-.62*4*t*(1-t)))
for i in range(n):
    a,b=P[i],P[i+1];g.bar('wood',(a[0]+.02,a[1]-.04,BZ),(b[0]-.03,b[1]-.04,BZ),1.35,.07,'#b98048');floor('rampx',[(a[0]-.05,BZ+.7),(b[0]+.05,BZ+.7),(b[0]+.05,BZ-.7),(a[0]-.05,BZ-.7)],0,x0=a[0],x1=b[0],y0=a[1],y1=b[1])
    for s in(-1,1): g.bar('wood',(a[0],a[1]+.95,BZ+s*.7),(b[0],b[1]+.95,BZ+s*.7),.05,.05,'#d8b070');g.bar('wood',(a[0],a[1]+.5,BZ+s*.7),(b[0],b[1]+.5,BZ+s*.7),.03,.03,'#d8b070');i%2==0 and bx('wood',a[0],a[1]-.1,BZ+s*.7,.07,1.1,.07,WD2,sub=9)
for s in(-1,1): B((ax1+bx0)/2,BZ+s*.78,(bx0-ax1)/2,.08,0,YA-1.5,YB+1.2)
# stairs that wind around the trunk, up to the red house
nS=28;R0=8.4;a0,a1=1.36,2.33
prev=None
for i in range(nS):
    y=YA*(i+1)/nS;A_=a0+(a1-a0)*i/nS;B_=a0+(a1-a0)*(i+1)/nS;pt=lambda R,a:(OX+R*cos(a),OZ+R*sin(a));q=[pt(R0-.85,A_),pt(R0+.85,A_),pt(R0+.85,B_),pt(R0-.85,B_)]
    V=[(p[0],y,p[1]) for p in q];Vd=[(p[0],y-.12,p[1]) for p in q];nn=np.cross(np.subtract(V[1],V[0]),np.subtract(V[2],V[0]));V=V if nn[1]>0 else V[::-1];g.quad('wood',*V,'#c08850',sub=1.);Vd=Vd if nn[1]<0 else Vd[::-1];g.quad('wood',*Vd,WD2,sub=1.);g.bar('wood',(*q[0][:1],y-.06,q[0][1]),(*q[1][:1],y-.06,q[1][1]),.08,.16,WD);floor('flat',q,y)
for R in(R0-.85,R0+.85):
    Q=[(OX+R*cos(a0+(a1-a0)*t),YA*(t*nS+.6)/nS if t<1 else YA,OZ+R*sin(a0+(a1-a0)*t)) for t in np.linspace(0,1,9)]
    g.tube('wood',[(p[0],p[1]-.28,p[2]) for p in Q],.16,6,WD2);[wrail(a,b,.95,step=.45) for a,b in zip(Q,Q[1:])]
# where the stairs end, a small landing to the deck
e1=(OX+R0*cos(a1),OZ+R0*sin(a1));bx('wood',e1[0]-.7,YA-.10,(e1[1]+az0)/2-.1,3.0,.10,max(.6,abs(e1[1]-az0)+1.6),'#c08850',sub=1.);floor('flat',[(e1[0]-2.2,max(e1[1],az0)+.7),(e1[0]+.8,max(e1[1],az0)+.7),(e1[0]+.8,az0-.3),(e1[0]-2.2,az0-.3)],YA);wrail((e1[0]-2.2,YA,max(e1[1],az0)+.7),(e1[0]-2.2,YA,az0),.95);wrail((e1[0]-2.2,YA,max(e1[1],az0)+.7),(e1[0]-1.,YA,max(e1[1],az0)+.8),.95)
# the slide goes round a post
def slide(pts,c='#6fb8c8',cw='#8fd0dc'):
    N_=len(pts)-1;pts=np.array(pts);T_=np.gradient(pts,axis=0);T_/=np.linalg.norm(T_,axis=1,keepdims=True);S_=np.stack([-T_[:,2],0*T_[:,0],T_[:,0]],1);S_/=np.linalg.norm(S_,axis=1,keepdims=True);pr=[(-.62,.46),(-.56,.10),(-.34,-.04),(0,-.08),(.34,-.04),(.56,.10),(.62,.46)]
    for inn in(1,0):
        Q=np.stack([pts+S_*(p[0]*(1.0 if inn else 1.08))+np.array([0,p[1]-(0 if inn else .07),0]) for p in pr],1);N=np.cross(np.gradient(Q,axis=0),np.gradient(Q,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[:,3:4,1:2]+1e-9);N=N if inn else -N;m=7;i=(np.arange(N_)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=Q.reshape(-1,3);NN=N.reshape(-1,3);t=np.cross(PP[F[60][1]]-PP[F[60][0]],PP[F[60][2]]-PP[F[60][0]]);F=F if t@NN[F[60][0]]>0 else F[:,::-1];g.add('plain',PP,NN,np.zeros((len(PP),2)),F,c)
    for s in(-1,1): g.tube('plain',[tuple(p+S_[i]*(.65*s)+[0,.46,0]) for i,p in enumerate(pts)],.055,6,cw)
SX_,SZ_=30.4,24.6;SR=2.0;t0=pi+.5;pts=[]   # around (SX,SZ)
sx0,sz0=bx1-.8,bz0+.2
for t in np.linspace(0,1,8)[:-1]: a=t0;ex,ez=SX_+SR*cos(a),SZ_+SR*sin(a);pts.append((sx0+(ex-sx0)*t,YB+.18-.35*t,sz0+(ez-sz0)*t))
for t in np.linspace(0,1,44): a=t0-(2*pi*1.32)*t;pts.append((SX_+SR*cos(a),YB-.17-(YB-.75)*t,SZ_+SR*sin(a)))
la=t0-(2*pi*1.32);tg=np.array([sin(la),-cos(la)]);p=pts[-1]
for t in np.linspace(.2,1,6): pts.append((p[0]+tg[0]*2.2*t,p[1]-.36*t,p[2]+tg[1]*2.2*t))
pp_=np.array(pts)
for _ in range(3): pp_[1:-1]=(pp_[:-2]+pp_[1:-1]*2+pp_[2:])/4
slide(pp_);marks['slides']=[[[round(float(v),2) for v in p] for p in pp_]];marks['slidetop']=[[bx1-.8,YB,bz0-.7]];marks['slideend']=[float(pp_[-1][0]+tg[0]*.9),0.,float(pp_[-1][2]+tg[1]*.9)]
bx('wood',SX_,-.3,SZ_,.3,YB+.9,.3,WD,sub=1.2);C((SX_,SZ_,.25,-1,7))
for i in(14,26,38): p=pp_[i];beam((SX_,p[1]-.7,SZ_),(SX_+(p[0]-SX_)*.72,p[1]-.26,SZ_+(p[2]-SZ_)*.72),.14,.14,WD2)
# ================= the lawn of the oak
XL=40.;ground('grass',lambda z:cr(z)+WW+.5,lambda z:0*z+XL,66,-50,'#cfe08a',y=0,dt=1.2,dz=1.2,lift=-.01);strip(66.,-50,lambda z:E0(z)-.1,lambda z:XL,lambda z:0.)
GE=34.5;ez=lambda a,b,n:[(E0(z)+.42,z) for z in np.linspace(a,b,n)];swall(ez(64.6,GE+1.7,8),0,.85);swall(ez(GE-1.7,-3,9),0,.85)
for z in(GE+1.9,GE-1.9): bx('cstone',E0(z)+.42,-.3,z,.95,1.55,.95,ST,skip='u',sub=1.);bx('stone',E0(z)+.42,1.25,z,1.15,.14,1.15,'#e4d2b8',sub=1.4);hang(E0(z)+.42,1.47,z,1.35);B(E0(z)+.42,z,.5,.5,0,-1,2)
flagst([(E0(GE)+1.+i*1.5,GE-.12*i*i*.35-(.0 if i%2 else .3)) for i in range(7)]+[(18.6,31.6),(20.2,30.2),(21.8,28.6)],0)
def rock(x,y,z,s,seed,c='#e6dccc'):
    q=random.Random(seed);n,m=9,6;V=[];ph=[q.uniform(0,6.28) for _ in range(6)]
    for j in range(m+1):
        for i in range(n+1): a=2*pi*(i%n)/n;e=-.5+(j/m)*(pi/2+.5);d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);k=1+.12*math.sin(3*a+ph[0])*cos(e)+.08*math.sin(5*a+ph[1]+e*3)+.07*math.sin(e*5+ph[2]);V.append(d*k*np.array([1.15,.8,1.])*s)
    V=np.array(V);w=n+1;F=[f for j in range(m) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))];N=V/np.linalg.norm(V,axis=1,keepdims=True);F=[f for f in F if np.linalg.norm(np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[0]]))>1e-6];F=[f if np.cross(V[f[1]]-V[f[0]],V[f[2]]-V[f[0]])@N[f[0]]>0 else f[::-1] for f in F]
    with g.push(x,y,z,q.uniform(0,6.28)): g.add('rough',V,N,np.stack([V[:,0]+V[:,2]*.6,V[:,1]*1.3],1)/2.,F,c)
for i,(x,z,s) in enumerate(((24.4,29.4,.9),(26.4,28.6,.6),(13.6,29.2,.55),(12.2,30.4,.8),(33.2,22,.9),(34.4,23.4,.6),(E0(58)+1.7,58,.8),(E0(56)+1.6,56.2,.6),(E0(54)+1.8,53.8,.9),(26,8.4,.8),(11,9.4,.9))): rock(x,.1,z,s,i);C((x,z,s*.9,-1,s))
for z,ti in((62,[14,14]),(60,[14]),(51,[14,14]),(48.4,[14,9]),(45.4,[14,14]),(42.4,[14,8]),(39.4,[9,14]),(30,[14,14]),(26.6,[14,7]),(23,[8,14]),(19,[14,14]),(15,[9,7]),(11,[14,14]),(6.6,[8,8]),(2,[14,14])): hyd(E0(z)+1.6,z,.95,1.25,ti,0,.6)
for x,z,ti in((27.4,31.,[7,7]),(29,33,[14,9]),(34.4,30,[9,14]),(37.6,36,[14,14]),(37.8,44,[8,14]),(37.8,52,[14,9]),(37.6,60,[14]),(37.8,24,[14,14]),(37.8,14,[7,8]),(37.8,4,[14]),(14.4,6,[14,14]),(22,4.6,[8,8])): hyd(x,z,1.2,1.2,ti,0,.7)
for x,z in((16.,40.4),(24.,44.4),(30.,40.),(20,52),(31,55),(34.6,9),(29.4,3.4),(12.4,2.)): daisy(x,z,0,16,r.choice([7,9]),1.4)
for x,z,h,k in((32.6,48.4,6.8,2.6),(14.6,57.6,6.6,2.5),(36.4,-3,7,2.7),(35.4,62,6.6,2.6),(12.,-10.6,6.2,2.3)): tree(x,0,z,h,k,[0,1,10],160)
for x,z in((25.6,60.4),(23.4,-2.2),(30.,-8)): apple(x,z,0,4.8)
def swing(x,z,ry):   # two seats on ropes
    with g.push(x,0,z,ry):
        for s in(-1,1): [beam((s*2.2,2.9,0),(s*2.5,-.1,q),.16,.16,WD) for q in(-1.,1.)]
        beam((-2.5,2.92,0),(2.5,2.92,0),.2,.2,WD)
    [C((x+s*2.4*cos(ry),z-s*2.4*sin(ry),.5,-1,3)) for s in(-1,1)]
swing(29.4,49.6,.5);marks['swing']=[29.4,0,49.6,.5]
def picnic(x,z,ry):
    with g.push(x,0,z,ry): bx('wood',0,.72,0,2.,.07,.85,'#c08a50',sub=1);[bx('wood',0,.42,s*.78,2.,.06,.30,'#c08a50',sub=1) for s in(-1,1)];[beam((a*.75,0,-.85*s),(a*.75,.72,.2*s),.09,.09,WD2) for a in(-1,1) for s in(-1,1)];[bx('wood',a*.75,.36,0,.09,.09,1.8,WD2,sub=9) for a in(-1,1)]
    C((x,z,1.1,-1,.9))
picnic(20.6,46.6,.4);picnic(28.6,-.6,-.3)
# ================= the end of the way: a place to look over the valley
g.quad('cobble',(-9.2,.004,-50),(16,.004,-50),(16,.004,-64),(-9.2,.004,-64),'#ffdcb8',sub=1.);g.p[-1]['k']=2;floor('flat',[(-9.2,-49),(16,-49),(16,-64),(-9.2,-64)],0);g.quad('grass',(W0(-30)-20 if 0 else -9.6,-.012,-17),(W0(-17)+.4,-.012,-17),(W0(-50)+.4,-.012,-50),(-9.6,-.012,-50),'#cfe08a',sub=1.2);g.p[-1]['k']=2;floor('flat',[(-9.6,-17),(1,-17),(1,-50),(-9.6,-50)],-.01)
swall([(-9.4,-64),(-1,-64),(7.6,-64),(16,-64),(XL,-50.2)],0,.38,deep=-12.);[rail(g,[(a[0],.5,a[1]),(b[0],.5,b[1])],.7,.2) for a,b in(((-9.4,-64),(-1,-64)),((-1,-64),(7.6,-64)),((7.6,-64),(16,-64)),((16,-64),(28,-57.1)),((28,-57.1),(XL,-50.2)))];B(3,-64.1,13,.25,0,-2,1.4);B(28,-57.1,14,.25,float(np.arctan2(-13.8,24)),-2,1.4);swall([(-9.4,-50),(-9.4,-64)],0,.95,deep=-12);swall([(XL,-50.2),(XL,-30),(XL,-10),(XL,10),(XL,30),(XL,48),(XL,65)],0,.95,deep=-10.);floor('flat',[(16,-49),(XL,-49),(XL,-50),(16,-64)],0);g.quad('grass',(16,-.012,-49.9),(XL,-.012,-49.9),(XL,-.012,-50.1),(16,-.012,-64),'#cfe08a',sub=1.2);g.p[-1]['k']=2
for x,ry in((-4.6,pi),(3.6,pi),(11.4,pi)): bench(g,x,0,-62.4,0) if 0 else bench(g,x,0,-62.2,pi);B(x,-62.2,.9,.4)
marks['look']=[3.6,0,-60.2]
for z,ti in((-20,[14,14]),(-24,[8]),(-28,[7,9]),(-32,[14]),(-36,[14,8]),(-40,[9]),(-44,[14,14]),(-48,[8,8])): hyd(-8.,z,1.1,1.3,ti,0,.65);hyd(E0(z)+1.8,z,1.1,1.3,[14,ti[0]],0,.6)
for x,z in((-6.2,-26),(-6.4,-38),(E0(-22)+4.4,-22),(E0(-34)+4.6,-33),(E0(-44)+4.2,-44),(30,-34),(33,-22),(27,-44)): apple(x,z,0,4.8) if int(z)%4==0 else tree(x,0,z,6.2,2.4,[0,1,10],140)
# lamps
for z,s in((61,1),(53,-1),(43.4,1),(29,1),(18.6,-1),(9.4,1),(-1,-1),(-9.6,1),(-21,-1),(-31,1),(-41,-1),(-51.6,1)): x=C0(z)+s*(WW-.5);C(lantern(g,x,0,z,1.02))
for x,y,z in((-24.6,Y1,44.8),(-22.4,Y1,36.6),(xA-1.1,Y2,17.2),(-23.6,Y2,-1.2),(-19.4,Y2,-13.6),(-25.4,Y3,-25.4),(-18.6,Y3,-25.8),(-14.6,Y3,-31),(31.6,0,36.),(22,0,56),(33,0,-14)): C(lantern(g,x,y,z,1.02))
for x,y,z,ry in((-11.2,Y1,43.6,-pi/2),(-22.4,Y2,8.4,1.2),(-34.6,Y3,-29.,.8),(24.8,0,40.4,-2.6)): bench(g,x,y,z,ry);C((x,z,.75,y-1,y+1))
gate(0,65.6,0,24,pi,2);marks['gates']=[[0,0,63.1,'Central Station','central']]
# ================= houses of the neighbours on the hill
def cottage(x,z,y,c,rc,w=6.4,d=7.4,ry=.5,fl_=2):
    h=2.7*fl_+.5;rh=2.4
    with g.push(x,y,z,ry):
        bx('cstone',0,-3.,0,w+.3,3.4,d+.3,ST,skip='u',sub=2.)
        for k,(L_,D) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,.4,0,k*pi/2):
                g.quad('lap',(-L_/2,0,D/2),(L_/2,0,D/2),(L_/2,h,D/2),(-L_/2,h,D/2),c,sub=1.6);[bx('plain',s*(L_/2),0,D/2,.22,h,.22,CO,skip='u',sub=3) for s in(-1,1)];k%2==0 and g.tri('lap',(-L_/2,h,D/2),(L_/2,h,D/2),(0,h+rh,D/2),c)
                for f in range(fl_): [qwin(s*L_*.25,f*2.7+.9,D/2,.95,1.2,None,CO) for s in(-1,1)]
                k==0 and (qwin(0,h+.2,D/2,.7,.9,None,CO),bx('plain',0,0,D/2+.03,.9,2.,.08,'#6a4a30',sub=2))
        o=.5;e=h+.4-o*rh/(w/2);[roofside('slate',*q,col=rc,t=.16,edge=CO,sub=1.5) for q in([(-w/2-o,e,d/2+.6),(-w/2-o,e,-d/2-.5),(0,h+rh+.4,-d/2-.5),(0,h+rh+.4,d/2+.6)],[(w/2+o,e,-d/2-.5),(w/2+o,e,d/2+.6),(0,h+rh+.4,d/2+.6),(0,h+rh+.4,-d/2-.5)])];bx('brick',w*.22,h+.8,-d*.2,.8,rh+.5,.7,'#ffb898',sub=2);bx('stone',w*.22,h+rh+1.3,-d*.2,1.,.2,.9,CO,sub=2)
        bx('wood',0,.2,d/2+1.1,w,.14,2.,'#c08850',sub=2);[beam((s*w/2,.3,d/2+2.),(s*w/2,1.3,d/2+2.),.12,.12,CO) for s in(-1,1)];beam((-w/2,1.3,d/2+2.),(w/2,1.3,d/2+2.),.1,.1,CO)
# ================= the land and the valley
VY=-26.;rs=np.random.RandomState(12);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
rx=lambda z:112+34*np.sin((np.asarray(z,float)+40)/95)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z)
    xw=np.where(z>19,TX0,np.where(z>-23.5,T2X0,T3X0));yw=np.where(z>19,Y1,np.where(z>-23.5,Y2,Y3));w=np.maximum(xw-x,0);we=yw-.3+np.minimum(w,240)*.46*(1+.22*fn(x*1.6,z*1.6))*ss(0,8,w)+ss(0,3,w)*.6
    e=np.maximum(np.maximum(x-XL,-64.4-z+np.maximum(0,(16-x))*0),0);n=np.maximum(-64.4-z,0);d=np.sqrt(np.maximum(x-XL,0)**2+n**2);va=-6.+(VY+6.)*ss(0,58,d);riv=ss(14,26,np.abs(x-rx(z)));va=va*riv+(VY-7)*(1-riv);va=va+np.clip(x-rx(z)-46,0,400)*.26*(1+.3*fn(x,z))+np.clip(-z-250,0,400)*.16*(1+.3*fn(x,z))
    y=np.where((x>XL)|(z<-64.4),va,0.);bl=ss(-10,-46,x)*0;wn=np.where((x<-9.7)&(z<T3Z1),ss(2,-26,x)*1.,0.);y=np.where((z<T3Z1)&(x<=-9.7),va*(1-ss(-12,-52,x))+(Y3-9.+np.minimum(np.maximum(-x-20,0),240)*.42*(1+.2*fn(x,z)))*ss(-12,-52,x),y)
    y=np.where((x<xw)&(z>=T3Z1),we,y);s=np.maximum(z-67,0);y=np.where((z>66)&(x<=XL+1),np.where(x<-10,np.maximum(we,0)*(1-ss(66,150,z)*.4),0)-ss(66,120,z)*8*ss(-30,30,x),y);return y
def core(x,z): return ((x>np.where(z>19,TX0+1,np.where(z>-23.5,T2X0+1,T3X0+1)))&(x<XL-.5)&(z>T3Z1+.5)&(z<66.5))|((x>-9.2)&(x<XL-.5)&(z>-63.6)&(z<66)&(z>-50-(XL-x)*.57))
tint=lambda P,N:lin(hexc('#f0f0a4'))*np.ones((len(P),1))*(.85+.15*N[:,1:2])
meshland(hh,-110,190,-230,130,5.,core,tint,mat='forest',far=(160,520,'#b9cfc0'));meshland(hh,-1000,1100,-1200,800,42.,lambda x,z:(x>-92)&(x<172)&(z>-212)&(z<112),lambda P,N:lin(hexc('#e2e0a0'))*np.ones((len(P),1)),sink=(-110,190,-230,130),far=(260,800,'#c8b8cc'));peaks(-pi*.95,pi*.05,D=760,H=1.05,low='#6a8070',mid='#8a7f9c',snow=105)
CT=[(-44,34,'#d8584a'),(-46,6,'#6a9a5c'),(-52,-14,'#c8503c'),(-58,42,'#e6d2a0'),(-60,18,'#5a86a8'),(-66,-6,'#6a9a5c')]
for i,(x,z,c) in enumerate(CT): cottage(x,z,float(hh(x,z))+1.2,c,'#ffffff',ry=.5+.35*math.sin(i*2.1)+pi/2-.4)
rt=random.Random(19)
def fre(x,z): return core(np.array(x),np.array(z)) or any(math.hypot(x-a,z-b)<7.5 for a,b,_ in CT) or (TX0-3<x<TX0+2 and 18<z<52)
for _ in range(300):   # woods on the hill
    x,z=rt.uniform(-105,-28),rt.uniform(-120,100)
    if fre(x,z) or x>(-30 if z>19 else -34 if z>-23 else -45) and z>-52: continue
    y=float(hh(x,z))-.4
    if rt.random()<.34: leaftree(g,x,y,z,rt.uniform(6,10),1.9,[3],rt,36,shape='cypress')
    else: leaftree(g,x,y,z,rt.uniform(5.5,9),rt.uniform(2.2,3.4),[0,1,10,2],rt,42)
for _ in range(170): 
    x,z=rt.uniform(44,100),rt.uniform(-190,60)
    if abs(x-float(rx(z)))<26: continue
    leaftree(g,x,float(hh(x,z))-.4,z,rt.uniform(5,8.5),rt.uniform(2.,3.),[0,1,10],rt,26)
r=random.Random(31);used=[]
def town(n,x0,x1,z0,z1,ok,gap=150):
    k=0
    for _ in range(n*40):
        x,z=r.uniform(x0,x1),r.uniform(z0,z1)
        if not ok(x,z) or any((x-a)**2+(z-b)**2<gap for a,b in used): continue
        used.append((x,z));fhouse(hh,x,z,r.uniform(7,12),r.uniform(6,9),r.choice([6,6,9]),r.uniform(-.5,.5)+pi/2,r.choice(['#fff0d2','#ffe2b0','#fff6e6','#f6d0a0','#ffe8c8']),roof='#ffffff');k+=1
        if r.random()<.5: X,Z=x+r.uniform(-9,9),z+r.uniform(-9,9);leaftree(g,X,float(hh(X,Z))-.5,Z,r.uniform(6,9),2.4,[0,1,10],r,20)
        if k>=n: return
town(46,52,120,-190,40,lambda x,z:28<abs(x-float(rx(z)))<62);town(56,120,250,-230,90,lambda x,z:28<x-float(rx(z))<120);town(26,-10,60,-190,-100,lambda x,z:x<float(rx(z))-30)
def farbridge(z):
    xm=float(rx(z));y=VY+3.
    with g.push(xm,y,z,.12):
        bx('stone',0,2.6,0,70,1.3,6,'#fff0dc',sub=99);[bx('stone',0,3.9,s*2.8,70,.8,.4,'#fff0dc',sub=99) for s in(-1,1)]
        for k in range(6): bx('stone',-28+k*11.2,-9,0,2.4,12,6,'#ffe6c8',sub=99)
        for k in range(5):
            c=-22.4+k*11.2;A=np.linspace(0,pi,13)
            for sg in(1,-1):
                V=[];F=[]
                for i,a in enumerate(A): V+=[(c+4.4*cos(a),-1.8+4.2*sin(a),3*sg),(c+4.4*cos(a),2.7,3*sg)]
                F=[f for i in range(12) for f in((2*i,2*i+1,2*i+3),(2*i,2*i+3,2*i+2))];g.add('stone',V,[(0,0,sg)]*len(V),[(p[0]/2.6,p[1]/2.6) for p in V],F if sg>0 else [f[::-1] for f in F],'#ffe6c8')
farbridge(-70);farbridge(-170)
x_,z_=float(rx(-104))-36,-104.
with g.push(x_,float(hh(x_,z_))-1,z_,.2): bx('stone',0,0,0,5,20,5,'#ffeccc',sub=99);[g.quad('roof',*q,sub=99) for q in(((-3,20,3),(3,20,3),(0,27,0),(0,27,0)),((3,20,3),(3,20,-3),(0,27,0),(0,27,0)),((3,20,-3),(-3,20,-3),(0,27,0),(0,27,0)),((-3,20,-3),(-3,20,3),(0,27,0),(0,27,0)))];bx('stone',7,0,0,14,9,8,'#ffeccc',sub=99)
marks['water']=VY-2.5
# ================= the rooms, deep below: one for every home
r=random.Random(3);YI=-46.;marks['rooms']=[]
def room(k,ox,W,D,H_,wall,floor_,ceil,wood,style):
    y=YI;WS=wood
    with g.push(ox,y,0):
        g.quad(floor_,(-W/2,0,D/2),(W/2,0,D/2),(W/2,0,-D/2),(-W/2,0,-D/2),'#ffffff' if style!=2 else '#f6dcb8',sub=.7)
        g.quad(ceil,(-W/2,H_,-D/2),(W/2,H_,-D/2),(W/2,H_,D/2),(-W/2,H_,D/2),wood if ceil!='plain' else '#fff6ea',sub=1.)
        for i,(ax,az,ry,L_) in enumerate(((-W/2,-D/2,0,W),(-W/2,D/2,pi/2,D),(W/2,D/2,pi,W),(W/2,-D/2,-pi/2,D))):   # walls that look inside
            with g.push(ax,0,az,ry):
                g.quad('plain',(0,1.0,0),(L_,1.0,0),(L_,H_,0),(0,H_,0),'#fdf4e6',sub=.7);g.quad('lap',(0,0,.02),(L_,0,.02),(L_,1.,.02),(0,1.,.02),wood,sub=.8);bx('wood',L_/2,1.0,.04,L_,.10,.10,WD,skip='b',sub=1.5);bx('wood',L_/2,0,.05,L_,.16,.08,WD2,skip='b',sub=1.5);style<2 and bx('wood',L_/2,H_-.22,.08,L_,.22,.18,WD,skip='b',sub=1.5)
        if style<2: [beam((-W/2,H_-.16,z),(W/2,H_-.16,z),.26,.32,WD) for z in np.linspace(-D/2+1.2,D/2-1.2,4)]
        # the back wall: a big window with the valley, curtains
        with g.push(0,0,-D/2):
            w=3.3;g.quad('view',(-w/2,1.25,.03),(w/2,1.25,.03),(w/2,3.35,.03),(-w/2,3.35,.03),uv=(.02,.18,.98,.92),sub=.8);[bx('wood',0,yy,.06,w+.3,.14,.14,WD,skip='b',sub=2) for yy in(1.14,3.33)];[bx('wood',xx,1.2,.06,.12,2.2,.12,WD,skip='b',sub=2) for xx in(-w/2-.06,0,w/2+.06)];bx('wood',0,2.28,.06,w,.06,.08,WD,sub=2)
            for s in(-1,1): [bx('plain',s*(w/2+.22+.11*i),1.0,.12+.04*(i%2),.12,2.6,.08,['#e8d6bc','#f6e8d2'][i%2],sub=.9) for i in range(5)]
            g.bar('metal',(-w/2-1.,3.62,.16),(w/2+1.,3.62,.16),.05,.05,DK)
            # the shelf for cups, left of the window
            X=-W/2+1.75;bx('wood',X,0,.18,2.7,3.1,.06,WD2,skip='b',sub=1.);[bx('wood',X+s*1.35,0,.42,.09,3.1,.5,WD,sub=1.) for s in(-1,1)];[bx('wood',X,yy,.42,2.7,.08,.5,WD,sub=1.) for yy in(.12,.92,1.72,2.5,3.06)]
            sh=[[ox+X-.9+.6*(i%4),y+1.0+.80*(1-(i//4)),-D/2+.44] for i in range(8)]
            for i in range(20): h=r.uniform(.42,.62);bx('plain',X-1.2+i*.125,.20,.40,.09,h,.30,r.choice(['#b8452c','#2f6a94','#e0a83a','#3f7a52','#7a4a8a','#e8dcc4']),sub=9)
            g.lathe('plain',X-.7,2.59,.42,[(.001,0),(.17,.12),(.17,.2),(.001,.34)],14,'#ffffff');g.lathe('clay',X+.7,2.58,.42,[(.10,0),(.15,.22),(.001,.2)],10,TERRA);bush(g,X+.7,2.95,.42,.22,.16,.2,[10,2],12,r,(.2,.3))
        # the bed, right of the window
        bxx=W/2-1.35;bz=-D/2+1.55
        with g.push(bxx,0,bz):
            bx('wood',0,.12,0,1.75,.28,2.7,WD,sub=1.);bx('wood',0,.1,-1.35,1.85,1.35,.12,WD2,sub=1.);bx('wood',0,.1,1.35,1.85,.62,.10,WD2,sub=1.);bx('plain',0,.40,0,1.6,.24,2.55,'#fbf6ee',sub=.8);bx('plain',0,.62,-.95,1.1,.16,.5,'#ffffff',sub=.8);bx('plain',0,.60,.38,1.68,.09,1.75,'#fdf8ee',sub=.6)
        marks_bed=[ox+bxx,y+.70,bz+.38,1.68,1.75]
        bx('wood',bxx-1.35,.0,-D/2+.45,.6,.62,.55,WD,sub=1.);g.lathe('metal',bxx-1.35,.62,-D/2+.45,[(.12,0),(.03,.05),(.03,.32)],8,DK);g.lathe('lamp',bxx-1.35,.92,-D/2+.45,[(.20,0),(.12,.28)],12,'#ffe2ac')
        # a table with a lamp to change the room, on the left wall
        zd=.4;bx('wood',-W/2+.55,.72,zd,.85,.07,1.9,'#c89058',sub=1.);[bx('wood',-W/2+.55+a,0,zd+b,.08,.72,.08,WD2,sub=9) for a in(-.34,.34) for b in(-.85,.85)];[g.lathe('plain',-W/2+.45,.79,zd-.55+i*.22,[(.075,0),(.075,.16),(.001,.16)],10,c) for i,c in enumerate(('#e8402a','#f2b428','#2f7fd0','#3f9a5a'))];bx('plain',-W/2+.62,.79,zd+.5,.5,.03,.36,'#ffffff',sub=9)
        with g.push(-W/2+1.45,0,zd): g.lathe('wood',0,.44,0,[(.001,0),(.24,0),(.24,.06),(.001,.06)],12,WD);[g.bar('wood',(.16*cos(a),.44,.16*sin(a)),(.22*cos(a),0,.22*sin(a)),.04,.04,WD2) for a in(.7,2.3,3.9,5.5)]
        # the wardrobe on the right wall
        zw=1.35 if D<9 else 1.6;bx('wood',W/2-.42,0,zw,.75,2.5,1.9,'#c08850',sub=1.);bx('wood',W/2-.42,2.5,zw,.85,.12,2.05,WD2,sub=1.);[bx('wood',W/2-.81,.15,zw+s*.46,.04,2.2,.84,'#d8a062',sub=1.) for s in(-1,1)];[bx('metal',W/2-.85,1.2,zw+s*.08,.04,.2,.04,'#e0b050',sub=9) for s in(-1,1)]
        # rug, plants, a ball
        n=36;zr=.7;V=[(0,.02,zr)]+[(1.75*cos(t),.02,zr+1.45*sin(t)) for t in np.linspace(0,2*pi,n+1)];g.add('plain',V,[(0,1,0)]*len(V),[(0,0)]*len(V),[(0,i+1,i) for i in range(1,n+1)],'#fdf8f0');g.tube('plain',[(1.72*cos(t),.03,zr+1.42*sin(t)) for t in np.linspace(0,2*pi,n+1)],.035,5,'#e8dcc8');[pot(g,a,0,b,1.05,'low',(10,2,3),r) for a,b in((-W/2+.6,D/2-.7),(W/2-.7,D/2-.6))]
        with g.push(0,0,D/2,pi):   # the way out
            adoor(0,.02,.0,1.35,2.45,mat='bdoor' if style!=2 else 'cdoor')
            for s in(-1,1): wlamp(s*1.25,1.75,.02)
        g.lathe('metal',0,H_-1.05 if style==2 else H_-.9,.6,[(.02,.5),(.02,1.05)],6,DK);g.lathe('lamp',0,H_-1.05,.6,[(.001,0),(.22,.02),(.34,.2),(.28,.42),(.10,.5)],16,'#ffe6b4')
        if style==2:   # the big one has a sofa and a hoop
            with g.push(W/2-2.9,0,-D/2+.9): bx('plain',0,.12,0,2.0,.36,.9,'#f0dcc0',sub=.8);bx('plain',0,.4,-.38,2.0,.55,.24,'#f0dcc0',sub=.8);[bx('plain',s*1.,.12,0,.22,.62,.92,'#e6cfae',sub=.8) for s in(-1,1)];bx('plain',-.5,.5,-.18,.42,.40,.14,'#3a6a94',sub=9)
    for a,b,c,d in((0,-D/2-.1,W/2,.15),(0,D/2+.1,W/2,.15),(-W/2-.1,0,.15,D/2),(W/2+.1,0,.15,D/2),(-W/2+1.75,-D/2+.35,1.4,.38),(bxx,bz,.95,1.42),(bxx-1.35,-D/2+.45,.32,.3),(-W/2+.55,zd,.5,1.),(W/2-.42,zw,.45,1.)): B(ox+a,b,c,d,0,y-1,y+H_)
    if style==2: B(ox+W/2-2.9-0,-D/2+.8,1.1,.5,0,y-1,y+1.2)
    floor('flat',[(ox-W/2,D/2),(ox+W/2,D/2),(ox+W/2,-D/2),(ox-W/2,-D/2)],y)
    marks['rooms'].append(dict(o=[ox,y,D/2-1.4],w=W,d=D,h=H_,shelf=sh,bed=marks_bed,rug=[ox,y+.035,zr,1.72,1.42],desk=[ox-W/2+1.5,y,zd],ward=[ox+W/2-1.3,y,zw],cup=[ox-W/2+1.75,y,-D/2+1.2],door=[ox,y,D/2-.9],poster=[ox+W/2-.03,y+2.15,-.45] ))
room(0,0,9.,8.,4.1,'plain','hwood','wood','#e6b878',0);room(1,40,8.4,7.6,4.,'plain','wood','wood','#c8a070',1);room(2,80,11.4,9.2,4.6,'plain','hwood','plain','#e0a060',2)
BOX=[(lambda Q:Q[:,1]<-38,(.80,.66,.50)),(lambda Q:(np.abs(Q[:,0]-CX)<CW/2)&(Q[:,2]>CZ+CD/2)&(Q[:,2]<CZ+CD/2+2.2)&(Q[:,1]>Y1)&(Q[:,1]<Y1+4),(.36,.24,.12))]
SUNRECT=(-44.,42.,-66.,67.,14)
def top(x,z):
    y=np.zeros_like(x);y=np.where((x<cr(z)-WW)&(z>TZ1),Y1,y);y=np.where((x<T2X1)&(z<SA1-.6)&(z>T2Z1),Y2,y);y=np.where((x<xA+.4)&(z<=T2Z0)&(z>=SA1-.7),Y2,y);y=np.where((x>=T2X1)&(x<cr(z)-WW)&(z<SA1-.6)&(z>-17),.7,y);y=np.where((x<T3X1)&(z<T3Z0),Y3,y);y=np.where((x>HX0)&(x<HX1)&(z<HZ0)&(z>HZ1),YR,y);return y
