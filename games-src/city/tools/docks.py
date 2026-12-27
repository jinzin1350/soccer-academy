# Night Docks: a wet quay under lamps, old sheds, a hideout of containers, the yellow crane and a ship that waits for its load.
import sport; from sport import *
rnd=random.Random(5); r=random.Random(29); XW=-10.; WL=-2.2
def Ed(z): return 8.+13.*ss(36,16,z)
def cr(z): return (XW+Ed(z))/2*.5
K.H=staticmethod(lambda z:0*np.asarray(z,float));K.cx=staticmethod(cr);E0=lambda z:float(Ed(z))
marks.update(cell=34,mid=[6,0],farat=130,spawn=[0,0,58,pi],name='Night Docks')
SUN=[-.45,.70,.30];SUNC=[.22,.31,.56];SKY=[.10,.15,.33];HOR=[.21,.24,.38];AMB=[.24,.24,.29];GND=[.05,.055,.07];LIGHTS=[];marks['lights']=[]
DK='#22262b';YE='#f2b01c';CO='#d8ccb8';BK='#ffb090';IR='#3a4148'
WARM=(1.0,.60,.24);PUR=(.72,.16,1.0);CY=(.12,.85,1.0);PK=(1.0,.16,.62)
def lit(x,y,z,c=WARM,p=2.2,R=11.,w=1.):   # a light: for the walls around, and for the wet floor
    LIGHTS.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,R));w and marks['lights'].append([round(x,2),round(y,2),round(z,2)]+[round(v*w*1.5,3) for v in c])
bx=lambda mat,x,y,z,w,h,d,c='#ffffff',**k:g.box(mat,x,y,z,w,h,d,c,**k)
def bar(a,b,w=.1,c=IR,h=None): g.bar('metal',a,b,w,h,c)
def fl4(x0,x1,z0,z1,y,**k): floor('flat',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],y,**k)
# ================= the quay
zs=np.arange(66,-62.5,-1.);fl.append(dict(k='strip',z0=66.,st=-1.,x0=[-12.5]*len(zs),x1=[round(E0(z)-.5,2) for z in zs],y=[0.]*len(zs)))
ground('slabs',lambda z:0*z-12.6,lambda z:Ed(z)-1.7,66,-62,'#a8a4a8',dt=.7,dz=.7)
for a,b in((52,25),):   # a round place of small stones
    n=40;V=[(1.,.012,38.)]+[(1.+9.6*rr*cos(t) if 0 else 1.+rr*cos(t),.012,38.+rr*1.15*sin(t)) for rr in(2.2,4.4,6.4) for t in np.linspace(0,2*pi,n+1)];F=[(0,i+1,i) for i in range(1,n+1)]+[f for k in range(2) for i in range(n) for f in((1+k*(n+1)+i,1+k*(n+1)+i+1,1+(k+1)*(n+1)+i+1),(1+k*(n+1)+i,1+(k+1)*(n+1)+i+1,1+(k+1)*(n+1)+i))];g.add('cobble',V,[(0,1,0)]*len(V),[(p[0]/2.5,-p[2]/2.5) for p in V],F,'#8f98a8',2)
    for q in(6.55,): g.tube('stone',[(1.+q*cos(t),.0,38.+q*1.15*sin(t)) for t in np.linspace(0,2*pi,61)],.09,5,'#8a8a90')
zz=np.linspace(66,-62,70)
for a,b in zip(zz,zz[1:]):   # the stone edge, the drain, the wall down to the water
    pa,pb=np.array([E0(a),0,a]),np.array([E0(b),0,b]);g.quad('stone',(pa[0]-1.75,.0,a),(pa[0],.0,a),(pb[0],.0,b),(pb[0]-1.75,.0,b),'#8e8c92',sub=.8);g.p[-1]['k']=2
    g.quad('stone',(pa[0],0,a),(pa[0],-6,a),(pb[0],-6,b),(pb[0],0,b),'#77787e',sub=1.4) if 0 else g.quad('stone',(pb[0],-6,b),(pb[0],0,b),(pa[0],0,a),(pa[0],-6,a),'#77787e',sub=1.4)
    g.quad('metal',(pa[0]-2.15,.014,a),(pa[0]-1.8,.014,a),(pb[0]-1.8,.014,b),(pb[0]-2.15,.014,b),'#2a2d32',sub=.9);g.p[-1]['k']=2
    m=(pa+pb)/2;t=(pb-pa)/np.linalg.norm(pb-pa)
    if not(-22.2<m[2]<-17.8): B(m[0]-.2,m[2],np.linalg.norm(pb-pa)/2+.05,.12,float(np.arctan2(-t[2],t[0])),-3,1.1)
def bollard(x,z,k=1.): g.lathe('steel',x,0,z,[(.62*k,0),(.62*k,.12*k),(.36*k,.18*k),(.32*k,.62*k),(.55*k,.74*k),(.60*k,.90*k),(.45*k,1.02*k),(.001,1.06*k)],18,'#6a7280');[g.tube('wood',[(x+.38*k*cos(t),(.28+.09*i)*k,z+.38*k*sin(t)) for t in np.linspace(0,2*pi,17)],.05*k,6,'#c8a878') for i in range(3)];C((x,z,.6*k,-1,1.2*k))
bz=[61,52,43.6,35,27.4,20.4,12,-10,-27,-36,-46,-56]
for i,z in enumerate(bz):
    x=E0(z)-.85;bollard(x,z,1.05 if i%2==0 else .8)
for z in(56.6,47.8,39.6,31.2,23.6,16.2,-14.4,-31.6,-41,-51):   # stone posts with a small light, chains between
    x=E0(z)-.55;bx('stone',x,0,z,.42,1.0,.42,'#a8a29c',skip='u',sub=.6);bx('stone',x,1.,z,.54,.12,.54,CO,sub=1);bx('lamp',x-.22,.62,z,.03,.16,.24,'#ffc878',sub=9);lit(x-.6,.75,z,WARM,.7,4.5,.35)
P_=sorted([(56.6),(47.8),(39.6),(31.2),(23.6),(16.2)],reverse=True)
for a,b in zip(P_,P_[1:]):
    A=np.array([E0(a)-.55,.86,a]);B_=np.array([E0(b)-.55,.86,b]);Q=[A+(B_-A)*t-np.array([0,.5*4*t*(1-t)*.8,0]) for t in np.linspace(0,1,13)];g.tube('metal',Q,.035,5,'#4a5058')
# ================= lamps
def slamp(x,z,ry,p=2.4,h=4.3,y=0.,w=1.,C_=1):   # a lamp with a neck
    with g.push(x,y,z,ry):
        g.lathe('metal',0,0,0,[(.22,0),(.20,.5),(.10,.62),(.075,h)],10,DK);g.tube('metal',[(0,h,0),(0,h+.35,.08),(0,h+.5,.4),(0,h+.36,.74),(0,h+.12,.80)],.05,7,DK);g.lathe('metal',0,h-.22,.80,[(.30,0),(.24,.16),(.07,.30),(.05,.36)],12,DK);g.lathe('lamp',0,h-.52,.80,[(.001,0),(.13,.05),(.17,.18),(.14,.32)],10,'#ffd48a')
    lit(x+sin(ry)*.80,y+h-.42,z+cos(ry)*.80,WARM,p,12.5,w);C_ and C((x,z,.2,y-1,y+4))
def wlamp(x,y,z,W,p=2.0,w=1.):   # a lamp on the wall, W gives its place in the city
    g.tube('metal',[(x,y+.10,z),(x,y+.62,z+.16),(x,y+.70,z+.5),(x,y+.46,z+.72)],.04,6,DK);g.lathe('metal',x,y+.10,z+.74,[(.40,0),(.30,.14),(.08,.30),(.05,.38)],14,'#4a5560');g.lathe('lamp',x,y-.10,z+.74,[(.001,0),(.12,.04),(.15,.14),(.12,.24)],10,'#ffce80');q=W(x,y-.02,z+.80);lit(*q,WARM,p,9.5,w)
def frame(x,z,ry): return lambda a,b,c:(x+a*cos(ry)+c*sin(ry),b,z-a*sin(ry)+c*cos(ry))
for z,s in((60.5,1),(44.5,1),(33.4,1),(24.8,1),(6.,1),(-12.2,1),(-24.,1),(-33,1),(-43,1),(-55,1)): slamp(E0(z)-2.9,z,-pi/2 if z>0 else -pi/2)
for z in(20.6,-22.2,-41.,-57): slamp(XW+1.2,z,pi/2,2.2)
# ================= the sheds
def factory(L_,y0,h,z=0): g.quad('lwin',(-L_/2,y0,z),(L_/2,y0,z),(L_/2,y0+h,z),(-L_/2,y0+h,z),uv=(0,0,max(1,round(L_/2.2)),1),sub=1.2)
def shed(z0,W_=13.6,D=24.,door=1,seed=0,near=1):   # its gable looks to the quay (+x), W_ along z
    ry=pi/2;W=frame(XW,z0,ry);H_=4.6;R=W_/2;rise=4.2;mp=lambda t:(R*cos(t),H_+rise*sin(t))
    with g.push(XW,0,z0,ry):
        # gable of bricks under the arch
        n=22;T=np.linspace(0,pi,n+1);V=[(0,H_,0)]+[(R*.985*cos(t),H_+rise*.985*sin(t),0) for t in T];g.add('brick',V,[(0,0,1)]*len(V),[(p[0]/1.25,p[1]/1.25) for p in V],[(0,i,i+1) for i in range(1,n+1)],BK);DW,DH=6.2,4.35
        hs=[(-DW/2-.6,0,DW/2-.6,DH)] if door else [];g.wall('brick',-R,0,R,H_,0,hs,BK,sub=.8)
        for i in range(n):
            a,b=T[i],T[i+1];P=lambda t,k,zz:((R+k)*cos(t),H_+(rise+k)*sin(t),zz);g.quad('steel',P(a,.35,.45),P(b,.35,.45),P(b,-.35,.45),P(a,-.35,.45),'#8e9cb0',sub=2);g.quad('steel',P(b,-.35,.45),P(b,-.35,0),P(a,-.35,0),P(a,-.35,.45),'#66707e',sub=2);g.quad('steel',P(a,.35,.0),P(b,.35,.0),P(b,.35,.45),P(a,.35,.45),'#8e9cb0',sub=2)
            u0,u1=i*R*pi/n/5*.8,(i+1)*R*pi/n/5*.8;g.quad('rroof',P(a,.30,.1),P(a,.30,-D),P(b,.30,-D),P(b,.30,.1),'#ffffff',uv=(0,u0,D/5,u1) if 0 else (u0,0,u1,D/5),sub=1.4) if 0 else (lambda q:g.add('rroof',[P(a,.30,.1),P(b,.30,.1),P(b,.30,-D),P(a,.30,-D)] if q==0 else [],[(cos(a),sin(a),0),(cos(b),sin(b),0),(cos(b),sin(b),0),(cos(a),sin(a),0)],[(0,u0),(0,u1),(D/5,u1),(D/5,u0)],[(0,2,1),(0,3,2)],'#ffffff'))(0)
        for t in(pi/2,): bx('steel',0,H_+rise-.35,.35,.9,.9,.34,'#8e9cb0',sub=1)
        for s in(-1,1): bx('brick',s*(R-.1),-.5,.25,1.5,H_+.5,1.0,BK,skip='u',sub=.8);bx('stone',s*(R-.1),-.5,.27,1.72,1.35,1.2,'#a8a094',skip='u',sub=.8);bx('brick',s*(R-.1),H_-.75,.25,1.75,.28,1.25,BK,sub=2);bx('steel',s*(R-.05),H_-.05,.25,1.8,.62,1.3,'#7e8a9c',sub=1.)
        g.quad('lwin',(-3.1,H_+1.05,.05),(3.1,H_+1.05,.05),(3.1,H_+2.35,.05),(-3.1,H_+2.35,.05),uv=(0,.5,3,1),sub=1);bx('stone',0,H_+.86,.10,6.8,.2,.3,CO,skip='b',sub=1);[bx('steel',xx,H_+1.05,.08,.12,1.3,.1,DK,skip='b',sub=2) for xx in np.linspace(-3.1,3.1,4)];lit(*W(0,H_+1.7,.9),WARM,.7,7,.25)
        if door:
            x0,x1=-DW/2-.6,DW/2-.6;(g.quad('wdoor',(x0,0,-.12),(x1,0,-.12),(x1,DH,-.12),(x0,DH,-.12),uv=(.01,.015,.99,.985),sub=.8) if door==1 else (g.quad('corr',(x0,0,-.12),(x1,0,-.12),(x1,DH,-.12),(x0,DH,-.12),{2:'#2a8a94',3:'#c8452e',4:'#d99a22'}[seed],uv=(0,0,3,2),sub=.8),[bx('steel',(x0+x1)/2,yy,-.06,x1-x0,.14,.12,'#5a6472',sub=1) for yy in(1.4,2.9)]));lit(*W(0,H_+.9,2.6),WARM,1.3,9,0);[bx('steel',xx,0,.02,.26,DH+.13,.4,'#5a6472',sub=1) for xx in(x0-.05,x1+.05)];bx('steel',(x0+x1)/2,DH,.02,DW+.4,.3,.4,'#5a6472',sub=1)
            bx('metal',DW/2+.55,0,.03,1.0,2.15,.08,'#4a5a68',sub=1);wlamp(-DW/2-1.35 if 0 else x0-.75,3.3,.1,W,2.4);wlamp(x1+1.0,3.3,.1,W,2.4)
            if door==1:
                for a in(-1.7,-.6,.5): lit(*W(a,.42,.55),PUR,1.5,7.5,.8 if a==-.6 else .45)
        # the long sides: pillars and windows
        for s in(-1,1):
            q=[(s*R,-.5,0),(s*R,-.5,-D),(s*R,H_,-D),(s*R,H_,0)];g.quad('brick',*(q if s>0 else [q[1],q[0],q[3],q[2]]),BK,sub=1.2)
            for i in range(6): zz_=-2.-i*(D-4)/5;bx('brick',s*(R+.12),-.5,zz_-2.1,.5,H_+.4,.7,BK,skip='ub',sub=1.);q=[(s*(R+.03),1.9,zz_+1.2),(s*(R+.03),1.9,zz_-1.2),(s*(R+.03),3.6,zz_-1.2),(s*(R+.03),3.6,zz_+1.2)];g.quad('lwin',*(q if s>0 else [q[1],q[0],q[3],q[2]]),uv=(0,0,1,.7),sub=1.2);bx('stone',s*(R+.08),1.72,zz_,.24,.18,2.7,CO,sub=2);(i%2==0 and near) and lit(*W(s*(R+1.),2.6,zz_),WARM,.7,6,0)
        P=[(-R,-.5,-D),(R,-.5,-D),(R,H_,-D),(-R,H_,-D)];g.quad('brick',P[1],P[0],P[3],P[2],BK,sub=2)
    B(XW-D/2,z0,D/2,R+.1,0,-2,H_+3);[B(XW+.2,z0+s*(R-.1),.75,.9,0,-2,H_) for s in(-1,1)]
shed(33.4,door=1,seed=1);shed(-10.6,door=2,seed=2);shed(-29.,door=2,seed=3);shed(-47.6,door=1 if 0 else 2,seed=4)
marks['door']=[XW+1.6,0,34.]
# ================= containers
CC=dict(r='#d8362c',b='#1b9fae',y='#f0ac14',g='#4a8a4a',o='#e0702a',n='#2f5f9a',w='#d8d8d8')
def cont(x,y,z,ry,c,L_=6.,W=2.5,H_=2.6,lod=0,coll=1):   # stands on y, its long side along local x
    c=CC.get(c,c)
    with g.push(x,y,z,ry):
        for s in(1,-1):
            with g.push(0,0,0,0 if s>0 else pi): n=max(1,round(L_/2.4));g.quad('corr',(-L_/2,.06,W/2),(L_/2,.06,W/2),(L_/2,H_-.06,W/2),(-L_/2,H_-.06,W/2),c,uv=(0,0,n,1),sub=1. if not lod else 99)
            with g.push(0,0,0,pi/2 if s>0 else -pi/2): g.quad('cend' if s>0 else 'corr',(-W/2,.06,L_/2),(W/2,.06,L_/2),(W/2,H_-.06,L_/2),(-W/2,H_-.06,L_/2),c,uv=(0,0,1,1),sub=1. if not lod else 99)
        g.quad('corr',(-L_/2,H_-.02,W/2),(L_/2,H_-.02,W/2),(L_/2,H_-.02,-W/2),(-L_/2,H_-.02,-W/2),c,uv=(0,0,round(L_/2.4),1),sub=1.2 if not lod else 99)
        if not lod:
            for a in(-1,1):
                for b in(-1,1): bx('steel',a*(L_/2-.05),0,b*(W/2-.05),.20,H_,.20,c,sub=2)
                for yy in(.0,H_-.16): bx('steel',0,yy,a*(W/2-.04),L_,.16,.16,c,sub=2);bx('steel',a*(L_/2-.04),yy,0,.16,.16,W,c,sub=2)
    if coll: B(x,z,L_/2+.06,W/2+.06,ry,y-.5,y+H_-.02)
def neon(a,b,c,W,p=1.1,w=.8):   # a tube of light on an edge
    hx='#%02x%02x%02x'%tuple(int(255*min(1,v*.8+.25)) for v in c);g.bar('lamp',a,b,.07,.10,hx);a,b=np.array(a,float),np.array(b,float);n=max(1,round(np.linalg.norm(b-a)/3.6))
    for i in range(n): m=a+(b-a)*(i+.5)/n;q=W(m[0],m[1]+.0,m[2]+.28);lit(*q,c,p,7.5,w)
def yrail(P,h=1.,c=YE,coll=None):
    P=[np.array(p,float) for p in P]
    for a,b in zip(P,P[1:]):
        for yy in(h,h*.5): g.tube('plain',[a+[0,yy,0],b+[0,yy,0]],.04,6,c)
        n=max(1,round(np.linalg.norm(b-a)/1.3));[g.tube('plain',[a+(b-a)*i/n,a+(b-a)*i/n+[0,h,0]],.04,6,c) for i in range(n+1)]
# the pile beside the big shed: a way up to its roof
cont(XW+1.6,0,23.4,pi/2,'b',5.4);cont(XW-1.4,0,23.0,pi/2,'r',6.2);cont(XW-1.4,2.6,22.6,pi/2,'y',6.2)
neon((-2.6,2.62,1.32),(2.6,2.62,1.32),PK,frame(XW+1.6,23.4,pi/2)) if 0 else None
with g.push(XW+1.6,0,23.4,pi/2): neon((-2.6,2.64,1.30),(2.6,2.64,1.30),CY,frame(XW+1.6,23.4,pi/2),.8,.7)
fl4(XW+.35,XW+2.85,26.1,20.7,2.6);fl4(XW-2.65,XW-.15,25.7,19.5,5.2)
n=13;sx=XW+4.6
for i in range(n): bx('metal',XW+2.85+1.0,.2*(i+1)-.05,27.6-.0-.34*(i+.5)-0.,1.3,.05,.32,'#5a646e',sub=2) if 0 else bx('metal',XW+3.65,.2*(i+1)-.05,27.2-.34*(i+.5),1.4,.05,.32,'#6a747e',sub=2)
floor('ramp',[(XW+2.95,27.5),(XW+4.35,27.5),(XW+4.35,22.6),(XW+2.95,22.6)],0,z0=27.2,z1=27.2-n*.34,y0=0,y1=2.6);fl4(XW+2.7,XW+4.35,22.9,21.4,2.6);bx('metal',XW+3.55,2.52,22.1,1.7,.08,1.5,'#6a747e',sub=2)
yrail([(XW+4.35,0,27.2),(XW+4.35,2.6,22.8),(XW+4.35,2.6,21.4),(XW+2.9,2.6,21.4)]);B(XW+4.4,24.4,.06,3.0,0,-1,3.6);B(XW+3.6,21.35,.75,.06,0,2,3.6);[bar((XW+4.3,0,z),(XW+4.3,2.55,z),.09,'#6a747e') for z in(21.5,22.8)]
def crate(x,y,z,s=1.,ry=0,coll=1):
    with g.push(x,y,z,ry):
        bx('wood',0,.02,0,s*.92,s*.94,s*.92,'#c89058',sub=.6)
        for k in range(4):
            with g.push(0,0,0,k*pi/2): q=s/2;[bx('wood',0,yy,q-.03,s,.13*s,.07,'#e0aa6c',sub=2) for yy in(0,s*.87)];[bx('wood',t*(q-.065*s),0,q-.03,.13*s,s,.075,'#e0aa6c',sub=2) for t in(-1,1)];g.bar('wood',(-q+.1,.12*s,q-.035),(q-.1,.88*s,q-.035),.07,.12*s,'#d49c5e')
        bx('wood',0,s*.94,0,s*.9,s*.05,s*.9,'#e0aa6c',sub=1)
    if coll: B(x,z,s/2+.03,s/2+.03,ry,y-.5,y+s);floor('flat',[(x+(a*cos(ry)+b*sin(ry))*s/2,z+(-a*sin(ry)+b*cos(ry))*s/2) for a,b in((-1,1),(1,1),(1,-1),(-1,-1))],y+s)
crate(XW+1.1,2.6,23.0,.9);crate(XW+1.05,2.6,24.5,1.7)
for q in((XW+1.5,0,28.5,1.05,.2),(XW+2.0,0,29.6,.7,-.3),(XW+3.5,0,19.4,1.2,.1),(XW+4.9,0,19.9,.95,.5),(XW+3.6,1.2,19.5,.8,.4),(E0(50)-2.2,0,50.2,1.5,.15),(E0(50)-3.,0,52.1,1.2,-.2),(E0(50)-2.1,1.5,50.4,1.0,.4),(XW+2.2,0,-19.6,1.2,.1),(XW+3.4,0,-20.4,.9,.4),(XW+2.,0,-38.2,1.1,-.2),(E0(-8)-3.4,0,-8.6,1.3,.2),(E0(-8)-4.6,0,-9.7,.9,-.4)): crate(*q)
# ================= the hideout
HZ=6.2;HL=11.4;HD=4.6;hF=3.05;HXc=XW-HD/2+1.4;ry=pi/2;WH=frame(HXc,HZ,ry)
def hide():
    z=HD/2
    with g.push(HXc,0,HZ,ry):
        for k,(c,dx,L_,y0) in enumerate((('r',0,HL,.0),('b',-.5,HL+.9,hF),('y',.7,HL-1.2,2*hF))):
            cc=CC[c];y0+=.02
            for s in(1,-1):
                with g.push(dx,y0,0,0 if s>0 else pi): g.quad('corr',(-L_/2,0,z),(L_/2,0,z),(L_/2,hF,z),(-L_/2,hF,z),cc,uv=(0,0,round(L_/2.4),1),sub=.8)
                with g.push(dx,y0,0,s*pi/2): g.quad('corr' if s>0 else 'cend',(-z,0,L_/2),(z,0,L_/2),(z,hF,L_/2),(-z,hF,L_/2),cc,uv=(0,0,2 if s>0 else 1,1),sub=.9)
                for a in(-1,1): bx('steel',dx+a*(L_/2-.08),y0,s*(z-.06),.32,hF,.26,cc,sub=1.)
                for yy in(0,hF-.22): bx('steel',dx,y0+yy,s*(z-.04),L_,.22,.22,cc,sub=1.)
            g.quad('corr',(dx-L_/2,y0+hF,z),(dx+L_/2,y0+hF,z),(dx+L_/2,y0+hF,-z),(dx-L_/2,y0+hF,-z),cc,uv=(0,0,round(L_/2.4),2),sub=1.)
        def wn(i,x0,x1,y0,y1): c_,j=i%2,i//2;e=.008;g.quad('cwins',(x0,y0,z+.05),(x1,y0,z+.05),(x1,y1,z+.05),(x0,y1,z+.05),uv=(c_/2+e,1-(j+1)/3+e,(c_+1)/2-e,1-j/3-e),sub=.9);[bx('metal',(x0+x1)/2,yy,z+.07,x1-x0+.16,.10,.12,DK,sub=2) for yy in(y0-.08,y1-.02)];[bx('metal',xx,y0,z+.07,.10,y1-y0,.12,DK,sub=2) for xx in(x0-.03,x1+.03)];lit(*WH((x0+x1)/2,(y0+y1)/2,z+1.),WARM,.75,6,.3)
        wn(4,-4.8,-2.6,.95,2.45);wn(5,2.2,4.6,.95,2.45);wn(3,-4.6,-1.9,hF+.8,hF+2.5);wn(0,-1.4,1.3,hF+.8,hF+2.5);wn(0,-2.4,-.2,2*hF+.85,2*hF+2.45);wn(3,.2,2.6,2*hF+.85,2*hF+2.45)
        g.quad('ddoor',(-1.35,.62,z+.06),(.95,.62,z+.06),(.95,2.75,z+.06),(-1.35,2.75,z+.06),uv=(.01,.01,.99,.99),sub=.8);[bx('plain',xx,.5,z+.10,.34,2.5,.24,'#2a56a8',sub=1.) for xx in(-1.55,1.15)];bx('plain',-.2,2.78,z+.10,3.04,.34,.24,'#2a56a8',sub=1.)
        for y0,xx in((hF,2.3),(2*hF,3.9)): g.quad('ddoor',(xx-.52,y0+.05,z+.05),(xx+.52,y0+.05,z+.05),(xx+.52,y0+2.2,z+.05),(xx-.52,y0+2.2,z+.05),uv=(.02,.01,.49,.99),sub=.8);bx('lamp',xx,y0+2.42,z+.10,.6,.16,.12,'#ffe6b0',sub=9);lit(*WH(xx,y0+2.4,z+.7),WARM,1.2,6.5,.5)
        bx('lamp',-.2,2.9,z+.25,.7,.14,.10,'#ffe6b0',sub=9);lit(*WH(-.2,2.75,z+.8),WARM,1.5,8,.7)
        # steps to the door
        bx('metal',-.2,.50,z+.7,3.2,.10,1.4,'#6a747e',sub=.8)
        for i in range(3): bx('metal',-.2,.38-.17*i,z+1.4+.34*(i+.5),3.0,.06,.33,'#6a747e',sub=1.)
        for s in(-1,1): yrail([(-.2+s*1.6,.55,z+.1),(-.2+s*1.6,.55,z+1.4),(-.2+s*1.6,.0,z+2.45)])
        # the balconies
        for y0,x0,x1 in((hF,-5.4,3.4),(2*hF,2.4,5.9)): bx('metal',(x0+x1)/2,y0-.06,z+.85,x1-x0,.12,1.7,'#6a747e',sub=.8);[g.bar('metal',(xx,y0-.1,z+1.5),(xx,y0-1.1,z+.05),.10,.12,IR) for xx in np.linspace(x0+.5,x1-.5,4 if x1-x0>5 else 2)]
        yrail([(-5.4,hF,z+.05),(-5.4,hF,z+1.65),(3.4,hF,z+1.65),(3.4,hF,z+.05)]);yrail([(2.4,2*hF,z+.05),(2.4,2*hF,z+1.65),(4.7,2*hF,z+1.65)])
        for xx,y0,y1 in((-4.3,hF,3*hF+.9),(4.9 if 0 else -5.1,0,hF+.9)):   # ladders
            [g.tube('plain',[(xx+s*.26,y0,z+.32),(xx+s*.26,y1,z+.32),(xx+s*.26,y1+.1,z-.2)],.045,6,YE) for s in(-1,1)];[g.tube('plain',[(xx-.26,yy,z+.32),(xx+.26,yy,z+.32)],.03,5,YE) for yy in np.arange(y0+.3,y1,.33)]
        neon((-HL/2+.2,hF-.02,z+.10),(-1.9,hF-.02,z+.10),CY,WH,.9,.7) if 0 else None;neon((3.6,hF-.10,z+.12),(HL/2-.1,hF-.10,z+.12),CY,WH,.9,.7);neon((-.5-(HL+.9)/2+.2,2*hF-.02,z+.12),(2.2,2*hF-.02,z+.12),PK,WH,1.,.9);neon((.7-(HL-1.2)/2+.1,3*hF+.05,z+.12),(.7+(HL-1.2)/2-.1,3*hF+.05,z+.12),CY,WH,1.,.9)
        xr=.7+(HL-1.2)/2+.08
        with g.push(xr,0,0,pi/2): neon((-z+.1,3*hF+.05,.05),(z-.1,3*hF+.05,.05),PK,frame(WH(xr,0,0)[0],WH(xr,0,0)[2],ry+pi/2),1.,.9)
        # the dish on the roof
        g.lathe('metal',-3.4,3*hF,-.6,[(.22,0),(.08,.1),(.07,1.2)],8,'#c8ced4');g.push(-3.4,3*hF+1.5,-.6,0,1,ax=(np.array([1,0,0.]),np.array([0,.80,.60]),np.array([0,-.60,.80])));g.lathe('metal',0,0,0,[(.001,0),(.5,.08),(.95,.34),(.93,.36),(.5,.12),(.001,.04)],22,'#d8dde2');g.lathe('metal',0,.0,0,[(.03,.0),(.02,.8),(.001,.82)],6,'#8a929a');g.pop()
        for a in(-1,1):   # beams on the corners
            for y0,L_,dx in((0,HL,0),(hF,HL+.9,-.5)): g.bar('steel',(dx+a*(L_/2-.2),y0+hF-.5,z+.06),(dx+a*(L_/2-1.5),y0+.4,z+.06),.22,.06,'#6a747e')
    B(HXc,HZ,HD/2+.06,HL/2+.5,0,-1,3*hF-.1)
hide();zf=HXc+HD/2   # the front, at x
W2=lambda a,b,c:WH(a,b,c);fq=lambda x0,x1,c0,c1,y:floor('flat',[(W2(a,0,c)[0],W2(a,0,c)[2]) for a,c in((x0,c1),(x1,c1),(x1,c0),(x0,c0))],y)
z_=HD/2;fq(-1.8,1.4,z_,z_+1.4,.55);a_=W2(0,0,z_+1.35)[0];b_=W2(0,0,z_+2.5)[0];q=[(W2(a,0,c)[0],W2(a,0,c)[2]) for a,c in((-1.75,z_+2.6),(1.35,z_+2.6),(1.35,z_+1.3),(-1.75,z_+1.3))];floor('rampx',q,0,x0=b_,x1=a_,y0=0,y1=.55)
fq(-5.35,3.35,z_,z_+1.65,hF);fq(2.45,5.85,z_,z_+1.65,2*hF);fq(.7-(HL-1.2)/2,.7+(HL-1.2)/2,-z_,z_,3*hF+.02);fq(-.5-(HL+.9)/2,.7-(HL-1.2)/2,-z_,z_,2*hF+.02)
def bb(x0,z0,x1,z1,y0,y1): a,b=W2(x0,0,z0),W2(x1,0,z1);B((a[0]+b[0])/2,(a[2]+b[2])/2,max(.06,abs(a[0]-b[0])/2),max(.06,abs(a[2]-b[2])/2),0,y0,y1)
bb(-5.4,z_+1.7,3.4,z_+1.7,hF-.5,hF+1.1);bb(-5.45,z_,-5.45,z_+1.7,hF-.5,hF+1.1);bb(3.45,z_,3.45,z_+1.7,hF-.5,hF+1.1);bb(2.4,z_+1.7,4.7,z_+1.7,2*hF-.5,2*hF+1.1);bb(2.4,z_,2.4,z_+1.7,2*hF-.5,2*hF+1.1)
P3=lambda p:[round(float(v),3) for v in p]
marks['lad']=[P3(W2(-5.1,0,z_+.95)),P3(W2(-4.6,hF,z_+.9)),P3(W2(-4.3,hF,z_+.9)),P3(W2(-3.6,3*hF+.02,.6)),P3(W2(3.,2*hF,z_+.8))];marks['lad'].append(P3(W2(2.3,hF,z_+.8)));marks['hide']=P3(W2(-.2,.55,z_+.8))
# the slide around its post
def slide(pts,c='#ee5a20',cw='#ff7a3a'):
    N_=len(pts)-1;pts=np.array(pts);T_=np.gradient(pts,axis=0);T_/=np.linalg.norm(T_,axis=1,keepdims=True);S_=np.stack([-T_[:,2],0*T_[:,0],T_[:,0]],1);S_/=np.linalg.norm(S_,axis=1,keepdims=True);pr=[(-.62,.50),(-.56,.10),(-.34,-.04),(0,-.08),(.34,-.04),(.56,.10),(.62,.50)]
    for inn in(1,0):
        Q=np.stack([pts+S_*(p[0]*(1.0 if inn else 1.08))+np.array([0,p[1]-(0 if inn else .07),0]) for p in pr],1);N=np.cross(np.gradient(Q,axis=0),np.gradient(Q,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[:,3:4,1:2]+1e-9);N=N if inn else -N;m=7;i=(np.arange(N_)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=Q.reshape(-1,3);NN=N.reshape(-1,3);t=np.cross(PP[F[60][1]]-PP[F[60][0]],PP[F[60][2]]-PP[F[60][0]]);F=F if t@NN[F[60][0]]>0 else F[:,::-1];g.add('plain',PP,NN,np.zeros((len(PP),2)),F,c)
    for s in(-1,1): g.tube('plain',[tuple(p+S_[i]*(.65*s)+[0,.50,0]) for i,p in enumerate(pts)],.055,6,cw)
SX_,_,SZ_=W2(8.55,0,z_+1.7);SR=1.95;st=np.array(W2(5.55,2*hF+.14,z_+1.1));t0=math.atan2(st[2]-SZ_,st[0]-SX_)-.35;pts=[]
for t in np.linspace(0,1,7)[:-1]: ex,ez=SX_+SR*cos(t0),SZ_+SR*sin(t0);pts.append((st[0]+(ex-st[0])*t,st[1]-.25*t,st[2]+(ez-st[2])*t))
TU=t0-pi/2+2*pi*round((2*pi*1.62-t0+pi/2)/(2*pi))
for t in np.linspace(0,1,54): a=t0-TU*t;pts.append((SX_+SR*cos(a),st[1]-.25-(st[1]-.95)*t,SZ_+SR*sin(a)))
la=t0-TU;tg=np.array([sin(la),-cos(la)]);p=pts[-1];[pts.append((p[0]+tg[0]*2.*t,p[1]-.38*t,p[2]+tg[1]*2.*t)) for t in np.linspace(.2,1,6)]
pp_=np.array(pts)
for _ in range(3): pp_[1:-1]=(pp_[:-2]+pp_[1:-1]*2+pp_[2:])/4
slide(pp_);marks['slides']=[[P3(p) for p in pp_]];marks['slideend']=P3((pp_[-1][0]+tg[0]*.9,0,pp_[-1][2]+tg[1]*.9));marks['slidetop']=[P3(W2(4.9,2*hF,z_+.8))]
g.lathe('metal',SX_,-.2,SZ_,[(.5,.2),(.5,.32),(.24,.36),(.24,2*hF+1.0),(.001,2*hF+1.05)],14,'#a8b0b8');C((SX_,SZ_,.4,-1,8));[g.bar('metal',(SX_,pp_[i][1]-.5,SZ_),(SX_+(pp_[i][0]-SX_)*.66,pp_[i][1]-.26,SZ_+(pp_[i][2]-SZ_)*.66),.10,.12,'#a8b0b8') for i in(12,24,36,48)]
# ================= the legs of the crane; what turns is made in the game
KX,KZ=13.6,-1.5;KY=10.2
def legs():
    top=2.0;bot=4.3;ym=3.1
    for a in(-1,1):
        for b in(-1,1):
            f=lambda y:(KX+a*(bot+(top-bot)*y/9.3),y,KZ+b*(bot+(top-bot)*y/9.3));g.bar('plain',f(.7),f(9.3),.78,.78,YE);bx('steel',f(0)[0],0,f(0)[2],1.7,.26,1.7,'#5a626a',sub=1.);bx('steel',f(0)[0],.26,f(0)[2],1.15,.55,1.15,'#5a626a',sub=1.);C((f(0)[0],f(0)[2],.85,-1,3));bx('steel',f(ym)[0],ym-.7,f(ym)[2],1.1,1.4,1.1,'#6a727a',sub=2)
    for k in range(4):
        c,s=[(1,0),(0,1),(-1,0),(0,-1)][k];w=lambda y:bot+(top-bot)*y/9.3;p=lambda u,y:(KX+(c*w(y)-s*u*w(y)),y,KZ+(s*w(y)+c*u*w(y)));g.bar('plain',p(-1,ym),p(1,ym),.5,.62,YE);g.bar('plain',p(-1,ym+.2),p(0,8.6),.26,.3,YE);g.bar('plain',p(1,ym+.2),p(0,8.6),.26,.3,YE);g.bar('plain',p(-1,8.9),p(1,8.9),.7,.8,YE)
    g.lathe('steel',KX,9.2,KZ,[(2.7,0),(2.7,.5),(2.35,.5),(2.35,1.0)],26,'#4a5058')
    for i in range(16): a=2*pi*i/16;bx('metal',KX+2.7*cos(a),9.36,KZ+2.7*sin(a),.16,.18,.16,'#8a929a',sub=9)
    for i in range(4):   # stairs up to the cab
        s=1 if i%2 else -1;y0=.2+i*2.25;A=(KX+3.4-i*.42,y0,KZ+s*1.5);B_=(KX+3.4-i*.42,y0+2.25,KZ-s*1.5);[g.bar('metal',(A[0]+q,A[1],A[2]),(B_[0]+q,B_[1],B_[2]),.07,.22,'#aab2b8') for q in(-.42,.42)];[bx('metal',A[0],y0+2.25*(j+.5)/9,A[2]+(B_[2]-A[2])*(j+.5)/9,.84,.04,.26,'#8a929a',sub=9) for j in range(9)];bx('metal',A[0]-.2,y0+2.2,B_[2]-s*.5,1.5,.08,1.1,'#8a929a',sub=2);[g.tube('metal',[(A[0]+q,A[1]+1.,A[2]),(B_[0]+q,B_[1]+1.,B_[2])],.03,5,'#c8d0d6') for q in(-.42,.42)]
    for a,b in((1,0),(-1,0),(0,1),(0,-1)): lit(KX+a*7.2,1.4,KZ+b*7.2,(1.,.82,.52),2.2,11,0)
    for a,b in((1,1),(-1,1),(1,-1),(-1,-1)): lit(KX+a*2.6,8.4,KZ+b*2.6,WARM,2.0,12.5,.7 if a>0 else .5);g.lathe('lamp',KX+a*2.6,8.3,KZ+b*2.6,[(.001,0),(.16,.04),(.18,.2)],8,'#ffd48a')
legs();marks['crane']=dict(o=[KX,KY,KZ],up=[KX+4.9,0,KZ+.0],slots=[],box=[])
bx('stone',KX+4.2,-.05,KZ,2.6,.12,3.,'#a8a29c',sub=1.)
# ================= the ship
SXc=32.;zb0,zs0=25.,-72.;SW=8.;DY=3.4
def hull():
    S=[]   # sections from the stem to the stern: z, half width on deck, half width at the water, height of the deck
    for z,w,wb,d in((25.,.15,.05,5.9),(22.5,2.3,.6,5.7),(19.5,4.3,1.7,5.4),(15.5,6.2,3.3,5.0),(11,7.4,5.2,4.5),(5,8.,6.9,3.6),(-2,8.,7.8,3.4),(-20,8.,8.,3.4),(-45,8.,8.,3.4),(-62,8.,7.4,3.4),(-72,7.,5.6,3.6)): S.append((z,w,wb,d))
    nz=len(S);lv=[(0,'t'),(.30,'t'),(.62,'t'),(.66,'w'),(.70,'r'),(1,'r')]
    def P(i,k,s): z,w,wb,d=S[i];f=lv[k][0];y=d+(WL-1.6-d)*f;ww=w+(wb-w)*f**.8;zz=z-(2.6*f if i==0 else 1.6*f if i==1 else .8*f if i==2 else 0);return (SXc+s*ww,y,zz)
    for s in(-1,1):
        for i in range(nz-1):
            for k in range(len(lv)-1):
                m='#2f62a8' if lv[k+1][0]<.63 else('#e8e8e8' if lv[k+1][1]=='w' else '#b02a24');a,b,c,d=P(i,k,s),P(i+1,k,s),P(i+1,k+1,s),P(i,k+1,s);q=(a,b,c,d) if s>0 else (b,a,d,c);n=np.cross(np.subtract(q[1],q[0]),np.subtract(q[3],q[0]));q=q if n[0]*s>0 else (q[1],q[0],q[3],q[2]);g.quad('steel',*q,m,sub=1.6)
    for i in range(nz-1):
        (za,wa,_,da),(zb,wb,_,db)=S[i],S[i+1];g.quad('steel',(SXc-wa,da-.02,za),(SXc+wa,da-.02,za),(SXc+wb,db-.02,zb),(SXc-wb,db-.02,zb),'#a8624a',sub=1.4)
        for s in(-1,1):
            A,B_=np.array([SXc+s*wa,da,za]),np.array([SXc+s*wb,db,zb])
            if s<0 and za==-2: # the rail opens for the gangway
                T=[(0,.93),(.99 if 0 else 1.,1.)]
            for yy in(.5,1.): g.tube('metal',[A+[0,yy,0],B_+[0,yy,0]],.035,5,'#e8ecf0') if not(s<0 and za in(-2,-20)) else None
            n=max(1,round(np.linalg.norm(B_-A)/2.));[g.box('metal',*(A+(B_-A)*j/n),.05,1.,.05,'#e8ecf0',sub=9) for j in range(n)] if not(s<0 and za in(-2,-20)) else None
    g.quad('steel',(SXc+7,-3.8+.2,-72),(SXc-7,-3.8+.2,-72),(SXc-7,3.6,-72),(SXc+7,3.6,-72),'#20406a',sub=2)
    for za,zb in((-2,-18.2),(-21.8,-45)):
        for yy in(.5,1.): g.tube('metal',[(SXc-8,DY+yy,za),(SXc-8,DY+yy,zb)],.035,5,'#e8ecf0')
        [g.box('metal',SXc-8,DY,z,.05,1.,.05,'#e8ecf0',sub=9) for z in np.arange(za,zb-.1,-2)]
    g.lathe('steel',SXc-3.9,3.2,17.4,[(.55,0)],3) if 0 else None
    for s in(-1,1): 
        with g.push(SXc+s*4.55,2.9,18.6,s*(pi/2-.62)): g.tube('metal',[(.5*cos(t),.5*sin(t),.1) for t in np.linspace(0,2*pi,17)],.12,7,'#8a5a3a');g.quad('plain',(-.42,-.42,.06),(.42,-.42,.06),(.42,.42,.06),(-.42,.42,.06),'#101418',sub=9)
hull()
for z in(20,13,6,-3,-12,-28,-40,-52): lit(SXc-10.4-(max(0,z-4)*-.22),.2,z,(.72,.86,1.),1.7,11,0)
for a,b in(((SXc-4.4,3.0,18.9),(E0(27.4)-.85,.45,27.4)),((SXc-4.3,3.0,18.9),(E0(20.4)-.85,.45,20.4)),((SXc-7.9,3.2,-56),(E0(-46)-.85,.45,-46))):   # the ropes
    a,b=np.array(a),np.array(b);g.tube('wood',[a+(b-a)*t-np.array([0,1.1*4*t*(1-t),0]) for t in np.linspace(0,1,15)],.055,6,'#d0b080')
# its load, free places for the crane, the bridge at the back
r2=random.Random(5);cs='rybgon'
for ix in range(5):
    for iz in range(4):
        x=SXc-6.+ix*2.9 if 0 else SXc-5.6+ix*2.8;z=-27.5-iz*6.3
        for k in range(r2.choice([2,3,3])): cont(x,DY+k*2.6,z,pi/2,r2.choice(cs),6.,lod=1 if ix>0 else 0,coll=0)
B(SXc,-37,7.,12.8,0,0,12)
for ix in range(1,5): cont(SXc-5.6+ix*2.8,DY,8.4-(0 if ix<4 else 0),pi/2,'rbyn'[ix-1],6.,lod=0,coll=0);ix>1 and cont(SXc-5.6+ix*2.8,DY+2.6,8.4,pi/2,'yrgb'[ix-1],6.,coll=0)
B(SXc+1.4,8.4,5.7,3.2,0,0,9)
for i,(x,z) in enumerate(((SXc-4.6,-1.6),(SXc-1.4,-1.6),(SXc-4.6,-9.2),(SXc-1.4,-9.2))):
    marks['crane']['slots'].append([x,DY,z]);[g.quad('plain',*[(x+a,DY+.012,z+b) for a,b in q],'#ffe04a',sub=9) for q in(((-1.35,3.1),(1.35,3.1),(1.35,2.9),(-1.35,2.9)),((-1.35,-2.9),(1.35,-2.9),(1.35,-3.1),(-1.35,-3.1)),((-1.35,3.1),(-1.15,3.1),(-1.15,-3.1),(-1.35,-3.1)),((1.15,3.1),(1.35,3.1),(1.35,-3.1),(1.15,-3.1)))]
def bridge(z):
    WT='#f2f4f6'
    with g.push(SXc,DY,z,0):
        for y,w,d in((0,13.6,9),(3.,12.6,8),(6.,11.6,7),(9.,13.4,5.)):
            bx('plain',0,y,0,w,3.,d,WT,sub=1.6);bx('plain',0,y+2.9,.4,w+.8,.16,d+1.6,WT,sub=2)
            for s in(0,1):
                with g.push(0,0,0,s*pi): [(g.quad('lamp',(xx-.42,y+1.15,d/2+.02),(xx+.42,y+1.15,d/2+.02),(xx+.42,y+2.05,d/2+.02),(xx-.42,y+2.05,d/2+.02),'#a8742c' if r2.random()<.7 else '#2a3036',sub=9)) for xx in np.arange(-w/2+1.1,w/2-.6,1.55)]
            [g.tube('metal',[(-w/2-.3,y+3.+yy,d/2+1.1),(w/2+.3,y+3.+yy,d/2+1.1)],.03,5,'#ffffff') for yy in(.5,1.)]
        g.lathe('plain',0,12.,-.6,[(.35,0),(.22,6.)],10,WT);[g.bar('plain',(-2.2+.5*k,14.+k*1.6,-.6),(2.2-.5*k,14.+k*1.6,-.6),.12,.12,WT) for k in range(3)];g.lathe('lamp',0,18.,-.6,[(.001,0),(.16,.1),(.001,.3)],8,'#ff4030');g.lathe('plain',0,12,-3.4,[(1.5,0),(1.3,3.2),(1.2,3.2),(1.2,2.8)],16,'#e8a020')
    lit(SXc-3,DY+9,z+6.4,(1.,.86,.62),2.2,14,.6);lit(SXc+3,DY+5,z+6.4,(1.,.80,.5),1.8,12,.4)
bridge(-60.);marks['mast']=[SXc,DY+18.2,-60.6]
for x,z in((SXc-6.6,3.6),(SXc-6.6,-13.6),(SXc-6.6,-23.6),(SXc,15.6)): y=DY if z<5 else 5.;g.lathe('metal',x,y,z,[(.09,0),(.06,3.)],7,'#e8ecf0');g.lathe('lamp',x,y+2.95,z,[(.001,0),(.16,.08),(.14,.26),(.001,.34)],9,'#ffe2a8');lit(x,y+2.8,z,WARM,1.8,11.,.7)
fl4(SXc-7.7,SXc+7.7,4.6,-24.2,DY);fl4(SXc-7.,SXc+7.,15.,4.6,3.9) if 0 else None;B(SXc-7.95,-10,.1,8.2,0,2,5) if 0 else None
for za,zb in((5,-18.2),(-21.8,-24.6)): B(SXc-7.95,(za+zb)/2,.1,abs(za-zb)/2,0,2,4.6)
B(SXc+7.95,-10,.1,15,0,2,4.6)
# the gangway
gz=-20.;x0,x1=E0(gz)-1.2,SXc-7.4
for z in(-.75,.75): g.bar('metal',(x0,.02,gz+z),(x1,DY+.02,gz+z),.10,.24,'#c8d0d6')
n=26
for i in range(n): t=(i+.5)/n;bx('metal',x0+(x1-x0)*t,DY*t-.02,gz,.30,.05,1.5,'#8a929a',sub=9)
for z in(-.75,.75): [g.tube('metal',[(x0,yy,gz+z),(x1,DY+yy,gz+z)],.035,5,'#e8ecf0') for yy in(.55,1.05)];[bx('metal',x0+(x1-x0)*t,DY*t,gz+z,.05,1.05,.05,'#e8ecf0',sub=9) for t in np.linspace(0,1,6)];B((x0+x1)/2,gz+z*1.1,(x1-x0)/2,.06,0,-2,5)
floor('rampx',[(x0-.2,gz+.75),(x1+.3,gz+.75),(x1+.3,gz-.75),(x0-.2,gz-.75)],0,x0=x0,x1=x1,y0=0,y1=DY)
# boxes on the quay that want to go on board
for i,(x,z,c) in enumerate(((5.2,8.6,'r'),(9.2,11.6,'b'),(3.4,-9.4,'y'),(8.4,-13.6,'o'))): marks['crane']['box'].append([x,0,z,CC[c]])
# ================= the house at the start, plants, the end of the quay
def house0():
    x1=-8.4;z0,z1=65.,45.;H_=11.;L_=z0-z1
    with g.push(x1,0,z0,pi/2):
        n=5;hs=[];bw=L_/n
        for f in range(3):
            for i in range(n): xx=(i+.5)*bw;w,h=2.3,2.5;y=.9+f*3.55;g.quad('lwin',(xx-w/2,y,.03),(xx+w/2,y,.03),(xx+w/2,y+h,.03),(xx-w/2,y+h,.03),uv=(0,0,1,1),sub=.9);bx('stone',xx,y-.2,.12,w+.5,.2,.34,CO,skip='b',sub=1);bx('stone',xx,y+h,.08,w+.5,.26,.18,CO,skip='b',sub=1);[bx('metal',xx+s*(w/2+.02),y,.05,.10,h,.12,DK,skip='b',sub=2) for s in(-1,1)];f==0 and lit(x1+1.,y+1.3,z0-xx,WARM,1.0,7.,.5)
        g.quad('brick',(0,-.5,0),(L_,-.5,0),(L_,H_,0),(0,H_,0),BK,sub=.9);bx('stone',L_/2,-.5,.1,L_,1.0,.25,'#a8a094',skip='bu',sub=1.);bx('brick',L_/2,H_-.7,.12,L_+.2,.4,.3,BK,skip='b',sub=2);bx('plain',L_/2,H_-.25,.2,L_+.5,.3,.7,DK,sub=2)
        with g.push(L_,0,0,pi/2): g.quad('brick',(0,-.5,0),(12,-.5,0),(12,H_,0),(0,H_,0),BK,sub=1.2)
        wlamp(bw,3.6,.05,frame(x1,z0,pi/2),2.);wlamp(4*bw,3.6,.05,frame(x1,z0,pi/2),2.)
    B(x1-6,(z0+z1)/2,6.1,L_/2+.1,0,-2,H_)
house0()
def plant(x,z,w,d,ti=((14,14),(14,8)),y=0.):
    bx('stone',x,y-.1,z,w,.72,d,'#9a948e',skip='u',sub=.8);bx('stone',x,y+.62,z,w+.12,.10,d+.12,CO,sub=1.);n=max(3,int(w*d*2.6))
    for i in range(n): bush(g,x+r.uniform(-.38,.38)*w,y+.95,z+r.uniform(-.38,.38)*d,.42,.34,.42,list(ti[i%len(ti)]),18,r,(.28,.46))
    B(x,z,w/2+.05,d/2+.05,0,y-1,y+1.2)
for z in(62,57,52,47): plant(-7.6,z,1.0,2.6)
for x,z,w,d in((3.6,20.4,2.2,1.3),(XW+1.6,-4.6,1.2,2.0),(7.6,-27.4,2.4,1.4),(XW+2.6,-31,1.1,2.),(8.4,-38,2.4,1.4),(4.6,-52,2.4,1.4)): plant(x,z,w,d)
for x,z,ry in((4.6,57.6,-pi/2),(E0(41)-3.1,41,-pi/2),(11.4,-31.6,-pi/2),(11.4,-46.6,-pi/2)): bench(g,x,0,z,ry);B(x,z,.4,.9)
for i in range(18): a=2.2+i*.34;g.push(4.9+.55*math.cos(i*1.1)*.8,.09+.07*(i%3),55.2+.5*math.sin(i*1.7),i*1.3);g.tube('metal',[(.17*cos(t),.0,.10*sin(t)) for t in np.linspace(0,2*pi,11)],.04,5,'#5a4a40');g.pop()
bx('stone',5,-6,-62.4,33,6.9,.7,'#8a8a90',skip='u',sub=1.4);B(5,-62.3,17,.4,0,-3,1.8);yrail([(-11,.9,-62.4),(21,.9,-62.4)],.8,'#c8d0d6');marks['look']=[6,0,-60]
gate(0,65.6,0,24,pi,2);marks['gates']=[[0,0,63.1,'Blue Bay','bay']];lit(0,4.2,62.6,WARM,1.4,9,.4)
B(XW-1.2,0,.4,66,0,-2,1.5) if 0 else None;B(XW-.6,17.6,.4,2.2,0,-2,6);B(XW-.6,-1.6,.4,2.6,0,-2,6) ;B(XW-.6,-19.8,.4,2.4,0,-2,6);B(XW-.6,-38.2,.4,2.4,0,-2,6);B(XW-.6,-58.6,.4,4.4,0,-2,6);B(XW-.8,43,.5,3,0,-2,6)
for z0,z1,h in((19.8,13.0,3.2),(-.2,-3.6,3.2),(-17.6,-22.,3.2),(-36,-40.6,3.2),(-54.6,-62.6,3.2),(45.,40.4,3.2)): bx('brick',XW-.9,-.5,(z0+z1)/2,.5,h+.5,z0-z1,BK,skip='u',sub=1.);bx('stone',XW-.9,h,(z0+z1)/2,.7,.16,z0-z1,CO,sub=1.4)
with g.push(XW-.62,0,16.4,pi/2): climber(g,[(-1.6,.5),(-.8,2.2),(1.,3.)],.02,r,(10,2,14),60,1.2)
# ================= the city on its hills at night, the big cranes far away
rs=np.random.RandomState(12);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);xs=-33.+0*z;w=np.maximum(xs-x,0);a=np.clip((-z-60)/200,0,1);w2=np.maximum(-40+80*a**1.5*0-x-np.maximum(-z-62,0)*-.35,0);k=np.where(z<-62,w2,w);return -.4+np.minimum(k,320)*.40*(1+.34*fn(x,z))*ss(0,30,k)-6*(1-ss(0,6,k))*np.where((z<-62)|(z>66),1,0)
tint=lambda P,N:lin(hexc('#8fa2a0'))*np.ones((len(P),1))
meshland(hh,-300,60,-460,300,10.,lambda x,z:(x>-33)&(z>-62)&(z<66)|(x>20)|((z<-62)&(x>-38+(-z-62)*.35))|((z>66)&(x>-20)),tint,far=(200,600,'#2a3a58'));peaks(-pi*.95,-pi*.32,D=700,H=.8,low='#2a3a44',mid='#3a4a66',snow=100)
r=random.Random(31);used=[]
def nhouse(x,z,w,d,h,ry):
    y=float(hh(x,z))-1.4
    with g.push(x,y,z,ry):
        for k,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('nwing',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),'#ffffff',uv=(k*.25,0,k*.25+round(a/3)/4,round(h/3)/4),sub=99)
        o=.5;rr=[(-w/2+d*.3,h+d*.28,0),(w/2-d*.3,h+d*.28,0)];[g.quad('roof',*q,'#5a5a6a',sub=99) for q in(((-w/2-o,h,d/2+o),(w/2+o,h,d/2+o),rr[1],rr[0]),((w/2+o,h,-d/2-o),(-w/2-o,h,-d/2-o),rr[0],rr[1]),((w/2+o,h,d/2+o),(w/2+o,h,-d/2-o),rr[1],rr[1]),((-w/2-o,h,-d/2-o),(-w/2-o,h,d/2+o),rr[0],rr[0]))]
k=0
for _ in range(9000):
    x,z=r.uniform(-250,-42),r.uniform(-330,120)
    if (z<-62 and x>-44+(-z-62)*.30) or any((x-a)**2+(z-b)**2<150 for a,b in used): continue
    used.append((x,z));nhouse(x,z,r.uniform(7,12),r.uniform(6,9),r.choice([6,6,9]),r.uniform(-.5,.5)+pi/2);k+=1
    if k>=150: break
for _ in range(260):
    x,z=r.uniform(-120,-36),r.uniform(-210,90)
    if (z<-62 and x>-42+(-z-62)*.32) or any((x-a)**2+(z-b)**2<50 for a,b in used): continue
    leaftree(g,x,float(hh(x,z))-.4,z,r.uniform(6,10),r.uniform(2.2,3.2),[2,3],r,22)
def pagoda(x,z,k):
    y=float(hh(x,z))-3
    with g.push(x,y,z,.3,k):
        for i in range(7):
            w=5.6-i*.55;yy=i*4.0+2
            for j in range(4):
                with g.push(0,yy,0,j*pi/2): g.quad('lamp',(-w/2,0,w/2),(w/2,0,w/2),(w/2,2.4,w/2),(-w/2,2.4,w/2),'#b8641c',sub=9);a=w/2+1.6;b=w/2-.4;g.quad('plain',(-a,2.4,a),(a,2.4,a),(b,4.0,b),(-b,4.0,b),'#39424e',sub=9)
        g.lathe('plain',0,31,0,[(.5,0),(.3,2),(.001,6)],6,'#c8a040')
pagoda(-150,-190,2.0)
for x,z in((-110,-150),(-125,-120),(-96,-190),(-160,-150)): nhouse(x,z,16,10,6,.6)
def gantry(x,z,k,c='#2c5a94'):   # blue cranes across the water
    with g.push(x,WL,z,.5,k):
        for a in(-6,6): [g.bar('steel',(a*1.1,0,b),(a,26,b*.8),1.2,1.2,c) for b in(-7,7)];g.bar('steel',(a,26,-6),(a,26,6),1.2,1.4,c);g.bar('steel',(a*1.05,12,-6.4),(a*1.05,12,6.4),.9,1.,c)
        for b in(-1.6,1.6): g.bar('steel',(-16,27,b),(34,27,b),.9,1.6,c)
        [g.bar('steel',(q,38,0),(e,27.5,0),.4,.4,c) for q,e in((-2,30),(-2,16),(-2,-14))];g.bar('steel',(-5,26,0),(-2,38.5,0),1.,1.,c);g.bar('steel',(5,26,0),(-2,38.5,0),1.,1.,c);[g.lathe('lamp',q,yy,0,[(.001,0),(.7,.5),(.001,1.2)],8,cc) for q,yy,cc in((-2,38.6,'#ff4a30'),(34,28,'#ff4a30'),(12,25.4,'#ffe2a8'),(-10,25.4,'#ffe2a8'))]
gantry(24,-210,1.);gantry(-14,-250,1.);gantry(74,-190,.9);gantry(120,-120,.8)
bx('stone',30,-6,-236,170,5.2,44,'#6a6a72',sub=99);[cont(-30+(i%16)*7.6,WL+1.4+(i//16)*2.6,-218-(i%3)*3,0,cs[i*7%6],6.5,lod=1,coll=0) for i in range(40)]
for i in range(26): x=-44+i*6.4;g.lathe('metal',x,WL+1.4,-213,[(.2,0),(.15,9)],5,DK);g.lathe('lamp',x,WL+10.4,-213,[(.001,0),(.55,.3),(.001,.9)],6,'#ffc870');i%2==0 and marks['lights'].append([x,WL+10.8,-213,.9,.56,.25])
with g.push(-34,1.5,-92,0):   # a dome of glass with light in it
    for i in range(9):
        for j in range(5): A=lambda a,e:(13*cos(a)*cos(e),13*sin(e),13*sin(a)*cos(e));a0,a1=2*pi*i/9 if 0 else pi*i/9,pi*(i+1)/9;e0,e1=pi/2*j/5,pi/2*(j+1)/5;q=(A(a0,e0),A(a0,e1),A(a1,e1),A(a1,e0));g.quad('lamp',*q,['#7a5418','#8a6426','#5e4216'][(i+j)%3],sub=99);[g.bar('plain',u,v,.14,.14,'#d8d0c0') for u,v in((q[0],q[1]),(q[0],q[3]))]
marks['water']=WL;marks['horn']=[SXc-2,DY,-23.4]
SUNRECT=(-14.,42.,-64.,68.,14)
def top(x,z): return np.zeros_like(x)
