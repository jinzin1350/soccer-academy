# Stadium Heights: a steep street, a cage to play in, a training house and the big stadium on top.
import kit; from kit import *
TOP=14.5; SY=17.0; CZ=-131.
def cr(z): return 5*np.sin((np.asarray(z,float)-62)/24)
def hr(z): return TOP*np.clip((60-np.asarray(z,float))/126,0,1)
K.H=staticmethod(hr);K.cx=staticmethod(cr); rnd=random.Random(5); WW=6.0
kit.KINDS[:]=[('plaster','#f2c45a'),('plaster','#e2816a'),('plaster','#8cc0d0'),('stone','#f4e2bd'),('plaster','#f0d28a'),('plaster','#e79a78'),('brick','#f0bfa0'),('plaster','#a9cfc0')]
marks.update(cell=34,mid=[0,-50],farat=165,water=-32.,spawn=[0,0,54,pi],name='Stadium Heights')
# ================= the street
zs=np.arange(66,-67,-1.); fl.append(dict(k='strip',z0=66.,st=-1.,x0=[round(float(cr(z)-WW),2) for z in zs],x1=[round(float(cr(z)+WW),2) for z in zs],y=[round(float(hr(z)),3) for z in zs]))
ground('cobble',lambda z:cr(z)-WW-.6,lambda z:cr(z)+WW+.6,66,-66,'#f3e6d4')
for s in(-1,1): ground('stone',lambda z:cr(z)+s*(WW-1.1)-.12,lambda z:cr(z)+s*(WW-1.1)+.12,66,-66,'#e0cfae',lift=.012)
def edge(za,zb,side,h=1.,mat='mural',st=3.0,w=.45,deep=-7,cap=1,rl=0):
    # a low wall along the street
    n=max(1,round(abs(za-zb)/st)); Z=np.linspace(za,zb,n+1); u=0
    for a,b in zip(Z,Z[1:]):
        pa=np.array([cr(a)+side*(WW+w/2),0,a]);pb=np.array([cr(b)+side*(WW+w/2),0,b]); l=float(np.linalg.norm(pb-pa)); y0,y1=float(hr(a)),float(hr(b)); d=(pb-pa)/l; o=np.array([-d[2],0,d[0]])*w/2; 
        if mat:
            for q,s in((o,1),(-o,-1)):
                A,B_=pa+q,pb+q; Y=lambda P,y:(P[0],y,P[2]); c=[Y(A,y0-.05),Y(B_,y1-.05),Y(B_,y1+h),Y(A,y0+h)]; uv=(u/8.,0,(u+l)/8.,.55*h); 
                inner=(q[0]*side<0)
                n_=np.cross(np.subtract(c[2],c[0]),np.subtract(c[3],c[1])); 
                if n_@q<0: c=[c[1],c[0],c[3],c[2]]; uv=(uv[2],uv[1],uv[0],uv[3])
                g.quad('mural' if inner else 'rough',*c,'#ffffff' if inner else '#ecdcb8',uv=uv if inner else None)
                if not inner and deep<-.2: 
                    c2=[Y(A,y0+deep),Y(B_,y1+deep),Y(B_,y1),Y(A,y0)]; c2=c2 if np.cross(np.subtract(c2[2],c2[0]),np.subtract(c2[3],c2[1]))@q>0 else [c2[1],c2[0],c2[3],c2[2]]; g.quad('rough',*c2,'#ecdcb8')
            if cap: g.bar('stone',(pa[0],y0+h+.06,pa[2]),(pb[0],y1+h+.06,pb[2]),w+.14,.13,STONE)
        if rl: rail(g,[(pa[0],y0+(h+.1 if mat else 0),pa[2]),(pb[0],y1+(h+.1 if mat else 0),pb[2])],.95,.17)
        m=(pa+pb)/2; B(float(m[0]),float(m[2]),l/2+.05,w/2,float(np.arctan2(-(pb-pa)[2],(pb-pa)[0])),min(y0,y1)-3,max(y0,y1)+h+(.8 if rl else .1)); u+=l
W0=lambda z:cr(z)-WW; E0=lambda z:cr(z)+WW
for it in row(W0,64,9.5,-1,[7.2,6.4,8.2,6.8,7.6],[2,3,2,2,3],4,[0,1,0,0,1,0]): put(it,8.6,4)
for it in row(E0,64,38,1,[8.4,7.0,9.2],[2,2,3],7,[1,0,1]): put(it,8.6,7)
# steps on the left, to a small place with a bench high above the street
def wstairs(z0,z1,rise,y0,X0,YT,seed):
    n=round(rise/.2);run=.34;x1=X0-n*run;zc=(z0+z1)/2;w=z1-z0-.6;r=random.Random(seed)
    for i in range(n): g.box('stone',X0-i*run-run/2,y0-.8,zc,run,.2*(i+1)+.8,w,'#efe0c0',skip='ulb',sub=.8)
    floor('rampx',[(X0+.5,z0),(x1,z0),(x1,z1),(X0+.5,z1)],0,x0=X0,x1=x1,y0=y0,y1=y0+rise)
    for z,s in((z0,1),(z1,-1)): B((X0+x1)/2,z+s*.12,(X0-x1)/2+.4,.22,0,-9,YT+1.2); g.box('rough',(X0+x1)/2,y0-1.5,z+s*.12,X0-x1,rise+2.4,.24,'#ecdcb8',skip='u',sub=.9)
    rail(g,[(X0-.1,y0+.2,z0+.42),((X0+x1)/2,y0+rise/2+.1,z0+.42),(x1,y0+rise,z0+.42)],.95,.2)
    with g.push(0,0,z0+.26): climber(g,[(x1+.6,y0+rise+.6),(x1+3,y0+rise*.62),(X0-1.4,y0+1.4)],0,r,(4,4,5,10),100,.9)
    return x1
ys=float(hr(7)); xs=wstairs(4.6,9.0,4.4,ys,float(W0(7))-.2,ys+4.4,3); yp=ys+4.4
g.quad('slabs',(xs-7,yp,9.4),(xs,yp,9.4),(xs,yp,1.0),(xs-7,yp,1.0),'#eadfc9',sub=.7);g.p[-1]['k']=2;floor('flat',[(xs-7,9.4),(xs+.1,9.4),(xs+.1,1.0),(xs-7,1.0)],yp);g.quad('rough',(xs,yp-7,4.6),(xs,yp-7,1.),(xs,yp,1.),(xs,yp,4.6),'#ecdcb8');rail(g,[(xs-.1,yp,4.5),(xs-.1,yp,1.1),(xs-3.5,yp,1.1),(xs-6.9,yp,1.1)],1,.17);B(xs,2.8,.12,1.8,0,yp-2,yp+1.1);B(xs-3.5,1.0,3.5,.12,0,yp-2,yp+1.1);B(xs-7,5,.2,4.6,0,yp-2,yp+3);B(xs-3.5,9.5,3.6,.15,0,yp-2,yp+4)
bench(g,xs-2.6,yp,2.0,0);marks['view']=[xs-3,yp,4]
# the green slope with a painted wall, bushes, cypresses and small houses
edge(3.6,-65,-1,1.0,'mural')
def slope(z0,z1,d0,d1,side,lift,rise,mat='grass'):
    n=int(abs(z0-z1)/2)+1;m=11;Z=np.linspace(z0,z1,n);T_=np.linspace(0,1,m); X=cr(Z)[:,None]+side*(d0+(d1-d0)*T_[None]);ZZ=np.repeat(Z[:,None],m,1);Y=hr(ZZ)+lift+rise*T_[None]**.9+.35*np.sin(X*.7)*np.sin(ZZ*.5)*np.minimum(1,T_[None]*4); P=np.stack([X,Y,ZZ],-1); gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N=np.cross(gv,gu);N*=np.sign(N[...,1:2]);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+1,i+m+1],1),np.stack([i,i+m+1,i+m],1)]);PP=P.reshape(-1,3);t=np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]]);F=F if t[1]>0 else F[:,::-1];g.add(mat,PP,N.reshape(-1,3),PP[:,[0,2]]/4,F,'#ffffff')
    return lambda z,d:float(hr(z)+lift+rise*max(0,(d-d0)/(d1-d0))**.9)
for i in range(9): d=WW+.6+i*2.7;g.box('rough',float(cr(.95))-d-1.35,float(hr(1))-2,.95,2.72,3.3+9.5*(max(0,d+1.4-6.4)/23.5)**.9,.35,'#ecdcb8',skip='u')
sl=slope(0.8,-66,WW+.45,30,-1,.85,9.5); r=random.Random(9)
for _ in range(95):
    z=r.uniform(-65,-1);d=WW+1.2+abs(r.gauss(0,1))*4.2
    if d>20: continue
    x=float(cr(z))-d;s=r.uniform(.5,1.15);bush(g,x,sl(z,d)+s*.35,z,s,s*.62,s,r.choice([[4,5],[7,2],[8,2],[14,10],[6,10],[10,2],[10],[2,10],[9,10]]),int(26*s+8),r,(.36,.62))
for z in range(-6,-66,-5): d=r.uniform(12,19);x=float(cr(z))-d;leaftree(g,x,sl(z,d)-.2,z+r.uniform(-1,1),r.uniform(6,8.5),1.0,3,r,95,shape='cypress')
for z,d,h,rd in((-14,10,5.4,2.3),(-34,11,6,2.6),(-52,9.5,5.2,2.2)): leaftree(g,float(cr(z))-d,sl(z,d)-.2,z,h,rd,[0,1,10],r,120)
for i,(z,d) in enumerate(((-9,24),(-22,22),(-36,25),(-49,22),(-60,25))):
    p=np.array([float(cr(z))-d,z-3.6]);y=sl(z,d)-1.2
    with place(p,(0,1),y) if 0 else g.push(p[0],y,p[1]+7.2,pi/2): house(g,7.2,7,1+i%2,kit.KINDS[(i*3+1)%8][0],kit.KINDS[(i*3+1)%8][1],0,seed=40+i,base=3)
# ================= the cage
YC=float(hr(35)); X0,X1,Z1_,Z0_=3.6,14.8,32.,11.
g.quad('slabs',(-1.5,YC,37.6),(22,YC,37.6),(22,YC,3),(-1.5,YC,3),'#e2d6c0',sub=.8);g.p[-1]['k']=2;floor('flat',[(-3,37.4),(21.6,37.4),(21.6,3.6),(-3,3.6)],YC-.0)
edge(33.6,1.5,1,.35,'mural',rl=1); B(12.8,38.2,10.6,.5); g.box('rough',10,YC-6,3.2,26,9.5,.5,'#ecdcb8',skip='u');g.box('mural',10,YC+.1,3.48,23,2.4,.02,'#ffffff',skip='ublr',uv=(0,0,2.6,1));B(13.4,3.2,10.2,.4)
def fence(pts,y,h=2.4,base=.95,col='#4a4e52',mural=1):
    u=0
    for a,b in zip(pts,pts[1:]):
        a,b=np.array([a[0],0,a[1]],float),np.array([b[0],0,b[1]],float); l=np.linalg.norm(b-a);ry=np.arctan2(-(b-a)[2],(b-a)[0]);m=(a+b)/2;n=max(1,round(l/2.6))
        with g.push(m[0],y,m[2],ry):
            if mural:
                for s in(0,pi):
                    with g.push(0,0,0,s): g.quad('mural',(-l/2,0,.12),(l/2,0,.12),(l/2,base,.12),(-l/2,base,.12),uv=(u/8,0,(u+l)/8,.55),sub=.9)
                g.box('stone',0,base,0,l+.2,.08,.36,'#cfc6b4',sub=1.2)
            for i in range(n+1): g.box('metal',-l/2+l*i/n,base if mural else 0,0,.07,h-(base if mural else 0)+.06,.07,col,sub=9)
            for yy in(base+.1,h): g.bar('metal',(-l/2,yy,0),(l/2,yy,0),.05,.05,col)
            for s in(1,-1): q=[(-l/2,base+.1,0),(l/2,base+.1,0),(l/2,h,0),(-l/2,h,0)];g.quad('mesh',*(q if s>0 else [q[1],q[0],q[3],q[2]]),col='#6a6f74',sub=2)
        B(float(m[0]),float(m[2]),l/2+.06,.16,float(ry),y-2,y+6);u+=l
def goal(x,z,y,ry,w=3,h=2,d=1.1,mini=1):
    with g.push(x,y,z,ry):   # opens to +z
        W_='#f4f6f6';t=.05
        for s in(-1,1): g.tube('plain',[(s*w/2,0,0),(s*w/2,h/2,0),(s*w/2,h,0)],t,8,W_);g.tube('plain',[(s*w/2,h,0),(s*w/2,h,-d*.45),(s*w/2,0,-d)],t*.7,6,W_);g.tube('plain',[(s*w/2,.03,0),(s*w/2,.03,-d/2),(s*w/2,.03,-d)],t*.7,6,W_)
        g.tube('plain',[(-w/2,h,0),(0,h,0),(w/2,h,0)],t,8,W_);g.tube('plain',[(-w/2,.03,-d),(0,.03,-d),(w/2,.03,-d)],t*.7,6,W_);g.tube('plain',[(-w/2,h,-d*.45),(0,h,-d*.45),(w/2,h,-d*.45)],t*.7,6,W_)
        for q in([(-w/2,0,-d),(w/2,0,-d),(w/2,h,-d*.45),(-w/2,h,-d*.45)],[(-w/2,h,-d*.45),(w/2,h,-d*.45),(w/2,h,0),(-w/2,h,0)],[(-w/2,0,0),(-w/2,0,-d),(-w/2,h,-d*.45),(-w/2,h,0)],[(w/2,0,0),(w/2,0,-d),(w/2,h,-d*.45),(w/2,h,0)]): g.quad('mesh',*q,col='#ffffff',sub=2);g.quad('mesh',q[1],q[0],q[3],q[2],col='#ffffff',sub=2)
def light(x,z,y,h,ry,big=0):
    if not big:
        g.box('metal',x,y,z,.16,h,.16,'#3a3e42',sub=2);C((x,z,.16,y-1,y+5))
        with g.push(x,y+h,z,ry): g.box('metal',0,.05,.1,.95,.55,.22,'#2c3034',sub=9);g.quad('lamp',(-.42,.1,.22),(.42,.1,.22),(.42,.55,.22),(-.42,.55,.22),'#fff2cc',sub=9)
    else:
        for a,b in((-.9,-.9),(.9,-.9),(.9,.9),(-.9,.9)): g.bar('metal',(x+a,y,z+b),(x+a*.6,y+h,z+b*.6),.22,col='#9aa2a8')
        for i in range(int(h/2.2)): k=1-.4*i*2.2/h;k2=1-.4*(i+1)*2.2/h;yy=y+i*2.2;[g.bar('metal',(x+a*.9*k,yy,z+b*.9*k),(x+c*.9*k2,yy+2.2,z+d*.9*k2),.09,col='#8a9298') for (a,b),(c,d) in zip(((-1,-1),(1,-1),(1,1),(-1,1)),((1,-1),(1,1),(-1,1),(-1,-1)))]
        with g.push(x,y+h,z,ry):
            g.box('metal',0,0,0,7,4.2,.5,'#5a6268',sub=3)
            for i in range(6):
                for j in range(3): g.lathe('lamp',-2.9+i*1.16,.7+j*1.35,.3,[(.46,-.0),(.46,.02)],10,'#fff6dc') if 0 else g.quad('lamp',(-3.3+i*1.16,.3+j*1.35,.27),(-2.4+i*1.16,.3+j*1.35,.27),(-2.4+i*1.16,1.2+j*1.35,.27),(-3.3+i*1.16,1.2+j*1.35,.27),'#fff6dc',sub=9)
def line(pts,y,w=.10,c='#ffffff',mat='plain'):
    P=np.array([(p[0],y,p[1]) for p in pts],float);t=np.gradient(P,axis=0);t/=np.linalg.norm(t,axis=1)[:,None]+1e-9;s=np.stack([-t[:,2],0*t[:,0],t[:,0]],1)*w/2;Q=np.concatenate([P-s,P+s]);k=len(P);F=[f for i in range(k-1) for f in((i,k+i+1,k+i),(i,i+1,k+i+1))]
    n=np.cross(Q[F[0][1]]-Q[F[0][0]],Q[F[0][2]]-Q[F[0][0]]);F=F if n[1]>0 else [(a,c_,b) for a,b,c_ in F];g.add(mat,Q,[(0,1,0)]*(2*k),[(0,0)]*(2*k),F,c,2)
def arc(x,z,r,a0,a1,n=28): return [(x+r*cos(t),z+r*sin(t)) for t in np.linspace(a0,a1,n)]
g.quad('clay',(X0,YC+.02,Z1_),(X1,YC+.02,Z1_),(X1,YC+.02,Z0_),(X0,YC+.02,Z0_),'#2f78cc',sub=.7);g.p[-1]['k']=2;xm=(X0+X1)/2;zm=(Z0_+Z1_)/2
for z,a0,a1 in((Z1_,pi,2*pi),(Z0_,0,pi)): q=[(xm,YC+.03,z)]+[(p[0],YC+.03,p[1]) for p in arc(xm,z,4.4,a0,a1)];g.add('clay',q,[(0,1,0)]*len(q),[(p[0]/2.4,p[2]/2.4) for p in q],[(0,i+1,i) for i in range(1,len(q)-1)],'#ef7224',2);line(arc(xm,z,4.4,a0,a1),YC+.04)
m=.25;line([(X0+m,Z0_+m),(X1-m,Z0_+m)],YC+.04);line([(X0+m,Z1_-m),(X1-m,Z1_-m)],YC+.04);line([(X0+m,Z0_+m),(X0+m,Z1_-m)],YC+.04);line([(X1-m,Z0_+m),(X1-m,Z1_-m)],YC+.04);line([(X0,zm),(X1,zm)],YC+.04);line(arc(xm,zm,1.8,0,2*pi,40),YC+.04)
fence([(X0,Z0_),(X0,Z1_)],YC);fence([(X0,Z0_),(X1+2.6,Z0_)],YC);fence([(X0,Z1_),(8.4,Z1_)],YC);fence([(10.0,Z1_),(X1+2.6,Z1_)],YC);fence([(X1+2.6,Z0_),(X1+2.6,Z1_)],YC,3.2,1.5)
for i in range(3): g.box('stone',X1+.45+i*.85,YC,zm,.86,.45*(i+1),Z1_-Z0_-.3,'#cfc4ae',skip='u',sub=.8);floor('flat',[(X1+.02+i*.85,Z0_+.2),(X1+.88+i*.85,Z0_+.2),(X1+.88+i*.85,Z1_-.2),(X1+.02+i*.85,Z1_-.2)],YC+.45*(i+1))
goal(xm,Z0_+1.25,YC+.03,0);goal(xm,Z1_-1.25,YC+.03,pi)
for x,z,a in((X0-.3,Z0_-.3,.8),(X1+3,Z0_-.3,-.8),(X0-.3,Z1_+.3,2.3),(X1+3,Z1_+.3,-2.3)): light(x,z,YC,5.4,a)
marks['fields']=[dict(y=YC+.03,x0=X0+.25,x1=X1,z0=Z0_+.25,z1=Z1_-.25,axis='z',goals=[[xm,Z0_+1.25,-1],[xm,Z1_-1.25,1]],gw=3,gh=2,n='Street cage')]
parapet([(21.8,37.6),(21.8,30),(21.8,22),(21.8,14),(21.8,3)],.95,.4,y=YC,deep=-7,mat='rough');bench(g,20.6,YC,20,-pi/2);bench(g,20.6,YC,27,-pi/2);tree(19.6,YC,35.4,5.6,2.3,[0,1],110);bed(19.6,35.4,1.8,1.8,YC);tree(.8,YC,30,4.6,1.5,[0,10],80);[pot(g,x,YC,36.8,1,'low',t,rnd) for x,t in((3,[6]),(6.5,[8,7]),(13,[14]))]
# houses between the cage and the training house
for it in row(E0,.8,-17.5,1,[8.6,9.7],[2,2],3,[0,1]): put(it,9.4,3)
# ================= the training house on its own terrace
YTR=float(hr(-41)); XR=40.
def xw(z): return float(E0(z))
Zt0,Zt1=-19.2,-67.
pt=[(xw(z)+.45,z) for z in np.linspace(-19.2,-67,17)]
q=[(XR,YTR,Zt0)]+[(x,YTR,z) for x,z in pt]+[(XR,YTR,Zt1)]
for (a,za),(b,zb) in zip(pt,pt[1:]): g.quad('slabs',(a,YTR,za),(XR,YTR,za),(XR,YTR,zb),(b,YTR,zb),'#e6dbc6',sub=.8);g.p[-1]['k']=2;floor('flat',[(a-.6,za),(XR,za),(XR,zb),(b-.6,zb)],YTR)
edge(-19.4,-36.5,1,None or .01,None,rl=0) if 0 else None
# the wall under it where the street is lower, with a painted face; an open way in where both are level
Zs=np.linspace(-23.6,-37.4,6); u=0
for a,b in zip(Zs,Zs[1:]):
    pa,pb=(xw(a)+.3,a),(xw(b)+.3,b);l=math.hypot(pa[0]-pb[0],pa[1]-pb[1]);g.quad('mural',(pb[0],float(hr(b))-.2,pb[1]),(pa[0],float(hr(a))-.2,pa[1]),(pa[0],YTR+.05,pa[1]),(pb[0],YTR+.05,pb[1]),uv=((u+l)/8,0,u/8,.9))if 0 else g.quad('mural',(pb[0],float(hr(b))-.2,pb[1]),(pa[0],float(hr(a))-.2,pa[1]),(pa[0],YTR+.05,pa[1]),(pb[0],YTR+.05,pb[1]),uv=(u/8,0,(u+l)/8,.9)); g.bar('stone',(pa[0]+.1,YTR+.06,pa[1]),(pb[0]+.1,YTR+.06,pb[1]),.5,.14,STONE);rail(g,[(pa[0]+.15,YTR+.1,pa[1]),(pb[0]+.15,YTR+.1,pb[1])],.95,.17);u+=l
    B((pa[0]+pb[0])/2,(a+b)/2,l/2,.2,float(np.arctan2(-(pb[1]-pa[1]),pb[0]-pa[0])),float(hr(b))-3,YTR+1.1)
ys2=float(hr(-21.6)); xs2=stairs(-23.6,-19.6,YTR-ys2,ys2,4,xw(-21.6)-.35,YTR); edge(-47.2,-66,1,.9,'mural')
def training(x0,z0,W,D):   # front to the west: local x runs to the south, z outwards
    WD='#e08a3c';DK='#1c3a30';h1,h2=3.7,3.5; r=random.Random(2)
    with g.push(x0,YTR,z0,-pi/2):   # local: x 0..W along +z world, z towards -x world
        g.box('stone',W/2,-.4,-D/2,W+.2,.95,D+.2,'#d8d0c0',skip='u',sub=1)
        for y,h,t,ins in((.55,h1-.55,'trainA',.0),(h1+.35,h2-.45,'trainB',.0)):
            for i in range(3):
                a=1.5+i*(W-3)/3+.25;b=1.5+(i+1)*(W-3)/3-.25; g.quad(t,(a,y,-.35),(b,y,-.35),(b,y+h-.35,-.35),(a,y+h-.35,-.35),uv=(0,0,1,1),sub=1.2);g.quad('glass',(a,y,-.2),(b,y,-.2),(b,y+h-.35,-.2),(a,y+h-.35,-.2),sub=9)
                for k in range(5): g.box('plain',a+(b-a)*k/4,y,-.22,.09,h-.35,.14,DK,sub=2)
                for yy in(y,y+h-.42): g.box('plain',(a+b)/2,yy,-.22,b-a,.1,.16,DK,sub=2)
            for x in(.75,W-.75): g.box('wood',x,y,-.2,1.5,h,.4,WD,skip='b',sub=.9);[g.box('wood',x-.7+k*.2,y,.02,.05,h,.05,'#b8662a',skip='b',sub=2) for k in range(8)]
            for i in(1,2): g.box('wood',1.5+i*(W-3)/3,y,-.2,.5,h,.4,WD,skip='b',sub=1)
        # sides and back in planks with windows
        for (ax,az,ry,L_) in((W,0,pi/2,D),(0,-D,-pi/2,D),(W,-D,pi,W)):
            with g.push(ax,0,az,ry):
                hs=[];n=max(2,round(L_/5))
                for i in range(n): c=(i+.5)*L_/n;hs+=[(c-1.7,1.1,c+1.7,3.0),(c-1.7,h1+1.0,c+1.7,h1+2.8)]
                k0=len(g.p);g.wall('wood',0,.55,L_,h1+h2,0,hs,WD,sub=.9);[p.__setitem__('U',p['U'][:,::-1].copy()) for p in g.p[k0:]];[g.box('wood',k*.42+.2,.55,.03,.05,h1+h2-.55,.05,'#b8662a',skip='b',sub=3) for k in range(int(L_/.42)) if not any(q[0]-.05<k*.42+.2<q[2]+.05 for q in hs)]
                for q in hs: g.quad('trainB',(q[0],q[1],-.1),(q[2],q[1],-.1),(q[2],q[3],-.1),(q[0],q[3],-.1),uv=(0,.2,.8,1),sub=1.5);[g.box('plain',q[0]+(q[2]-q[0])*k/4,q[1],-.02,.09,q[3]-q[1],.12,DK,sub=3) for k in range(5)];[g.box('plain',(q[0]+q[2])/2,yy,-.02,q[2]-q[0]+.1,.09,.14,DK,sub=3) for yy in(q[1]-.04,q[3]-.05)]
        # the balcony
        g.box('wood',W/2,h1-.05,.55,W+.4,.4,1.9,'#d47c30',sub=.9); 
        for a,b in(((-.15,1.4),(W+.15,1.4)),((-.15,-.2),(-.15,1.4)),((W+.15,1.4),(W+.15,-.2))): 
            q=[(a[0],h1+.35,a[1]),(b[0],h1+.35,b[1]),(b[0],h1+1.35,b[1]),(a[0],h1+1.35,a[1])];g.quad('glass',*q,sub=9);g.bar('metal',q[3],q[2],.05,.05,'#c8d0d2')
        # curved wood that carries the roof
        for i in range(4):
            x=1.5+i*(W-3)/3;P=[(x,h1+1.6,.0),(x,h1+2.3,.25),(x,h1+2.95,.9),(x,h1+3.25,1.9)]
            for a,b in zip(P,P[1:]): g.bar('wood',a,b,.34,.42,WD,up=(1,0,0))
        # the green roof, a little bent
        n=14;o=1.6;Y=lambda t:h1+h2+.35+.5*sin(t*pi*1.1+.2)
        for i in range(n):
            t0,t1=i/n,(i+1)/n;a,b=-o+(W+2*o)*t0,-o+(W+2*o)*t1;ya,yb=Y(t0),Y(t1);zf,zb_=2.3,-D-o
            g.quad('sedum',(a,ya+.42,zf-.2),(b,yb+.42,zf-.2),(b,yb+.62,zb_+.2),(a,ya+.62,zb_+.2),sub=1.1);g.quad('wood',(a,ya-.02,zb_),(b,yb-.02,zb_),(b,yb-.02,zf),(a,ya-.02,zf),WD,sub=1.1)
            g.quad('wood',(a,ya-.02,zf),(b,yb-.02,zf),(b,yb+.34,zf),(a,ya+.34,zf),'#d9853a',sub=1.2);g.quad('metal',(a,ya+.34,zf),(b,yb+.34,zf),(b,yb+.46,zf-.05),(a,ya+.46,zf-.05),'#3f5560',sub=2);g.quad('wood',(b,yb-.02,zb_),(a,ya-.02,zb_),(a,ya+.5,zb_),(b,yb+.5,zb_),'#d9853a',sub=1.2)
        for x,t in((-o,0),(W+o,1)): y=Y(t);q=[(x,y-.02,-D-o),(x,y-.02,2.3),(x,y+.44,2.3),(x,y+.6,-D-o)];g.quad('wood',*(q if t==0 else [q[1],q[0],q[3],q[2]]),'#d9853a',sub=1.2)
        for _ in range(70): x,z=r.uniform(-1.2,W+1.2),r.uniform(-D-1.2,1.9);bush(g,x,Y((x+o)/(W+2*o))+.62,z,.4,.12,.4,[12,10,12],3,r,(.3,.5))
    B(x0+D/2,z0+W/2,D/2,W/2)
TX,TZ,TW,TD=11.5,-45.,23.,11.5; training(TX,TZ,TW,TD); marks['train']=[TX-1.6,YTR,TZ+TW/2]
for z in(-26,-31,-38): pot(g,7.6 if z>-37 else 8.4,YTR,z,1.05,'ball' if z%2 else 'low',[10,2] if z%2 else [6,7],rnd)
# its small pitch
PX0,PX1,PZ0,PZ1=9.6,34.,-64.6,-49.4
for i in range(8):
    a,b=PX0+(PX1-PX0)*i/8,PX0+(PX1-PX0)*(i+1)/8;g.quad('grass',(a,YTR+.05,PZ1),(b,YTR+.05,PZ1),(b,YTR+.05,PZ0),(a,YTR+.05,PZ0),'#e8ffb8' if i%2 else '#b9dd8c',sub=.7);g.p[-1]['k']=2
def pitchlines(x0,x1,z0,z1,y,R,bx,bz,ang=1.0,w=.1):
    line([(x0,z0),(x1,z0)],y,w);line([(x0,z1),(x1,z1)],y,w);line([(x0,z0),(x0,z1)],y,w);line([(x1,z0),(x1,z1)],y,w);xm=(x0+x1)/2;zm=(z0+z1)/2;line([(xm,z0),(xm,z1)],y,w);line(arc(xm,zm,R,0,2*pi,40),y,w)
    for x,s in((x0,1),(x1,-1)): line([(x,zm-bz),(x+s*bx,zm-bz)],y,w);line([(x+s*bx,zm-bz),(x+s*bx,zm+bz)],y,w);line([(x+s*bx,zm+bz),(x,zm+bz)],y,w)
pitchlines(PX0+.5,PX1-.5,PZ0+.5,PZ1-.5,YTR+.065,2.2,3.4,4.2); zm=(PZ0+PZ1)/2
goal(PX0+.5,zm,YTR+.06,pi/2,3.6,2.1);goal(PX1-.5,zm,YTR+.06,-pi/2,3.6,2.1)
for a,b in(((PX0-.7,PZ0-.4),(PX0-.7,PZ1+.4)),((PX1+.7,PZ0-.4),(PX1+.7,PZ1+.4)),((PX0-.7,PZ0-.4),(PX1+.7,PZ0-.4))): fence([a,b],YTR,2.6,0.,'#1f4a34',0)
marks['fields'].append(dict(y=YTR+.06,x0=PX0-.4,x1=PX1+.4,z0=PZ0-.1,z1=PZ1+.1,axis='x',goals=[[PX0+.5,zm,-1],[PX1-.5,zm,1]],gw=3.6,gh=2.1,n='Training pitch'))
parapet([(XR,Zt0+.3),(XR,-28),(XR,-38),(XR,-48),(XR,-58),(XR,Zt1)],.95,.4,y=YTR,deep=-8,mat='rough');parapet([(xs2+.6,-19.4),(28,-19.4),(XR,-19.4)],.95,.4,y=YTR,deep=-8,mat='rough');B(18,-67.2,24,.5,0,-5,TOP+.0)
for x,z in((30,-24),(30,-33),(30,-42)): tree(x,YTR,z,6,2.4,[0,1,10],120);bed(x,z,2,2,YTR)
for x,z,a in((35.5,-28,-pi/2),(35.5,-49,-pi/2),(26,-47.6,pi)): bench(g,x,YTR,z,a);B(x,z,.4,.9)
# ================= the place in front of the stadium
g.quad('slabs',(-36,TOP,-65.9),(XR+.4,TOP,-65.9),(XR+.4,TOP,-97),(-36,TOP,-97),'#ecdfc8',sub=.9);g.p[-1]['k']=2;floor('flat',[(-36,-65.5),(XR,-65.5),(XR,-96),(-36,-96)],TOP)
g.box('rough',(XR+xw(-66))/2,YTR-2,-66.6,XR-xw(-66),TOP-YTR+2,.8,'#ecdcb8',skip='u');parapet([(xw(-66)+.4,-66.6),(20,-66.6),(30,-66.6),(XR,-66.6)],.95,.4,y=TOP,deep=-.2,mat='rough');parapet([(XR,-66.6),(XR,-76),(XR,-86),(XR,-96)],.95,.4,y=TOP,deep=-9,mat='rough')
B(-24,-65.4,18,.4); B(-36,-80,.4,16); g.box('rough',-36.4,TOP-1,-81,.8,2.6,31,'#ecdcb8');g.box('mural',-21,TOP-.5,-65.3,31,1.5,.5,uv=(0,0,3.4,.5))
nst=13;SW=26.
for i in range(nst): g.box('stone',0,TOP-.5,-83.6-i*.42-.21,SW,.5+.2*(i+1),.42,'#eadcc0',skip='ub',sub=.9)
floor('ramp',[(-SW/2,-83.4),(SW/2,-83.4),(SW/2,-89.06),(-SW/2,-89.06)],0,z0=-83.4,z1=-89.06,y0=TOP,y1=SY)
g.quad('slabs',(-SW/2-1,SY,-89.),(SW/2+1,SY,-89.),(SW/2+1,SY,-96.5),(-SW/2-1,SY,-96.5),'#eadfc9',sub=.8);g.p[-1]['k']=2;floor('flat',[(-SW/2,-88.9),(SW/2,-88.9),(SW/2,-94.2),(-SW/2,-94.2)],SY)
for s in(-1,1):
    g.box('stone',s*(SW/2+.5),TOP-.5,-88.6,1.,3.6,11,STONE,sub=1);B(s*(SW/2+.5),-89,.5,5.6,0,TOP-1,SY+2)
    for x in(4.4,): rail(g,[(s*x,TOP+.1,-83.6),(s*x,(TOP+SY)/2,-86.3),(s*x,SY,-89.1)],.95,.3);B(s*x,-86.3,.06,2.8,0,TOP-1,SY+1)
    bed(s*22,-79,9,4.5,TOP);tree(s*22,TOP+.4,-79,7,2.9,[0,1],150);[bush(g,s*22+r.uniform(-4,4),TOP+.62,-79+r.uniform(-1.7,1.7),.6,.32,.6,[[6],[8],[7],[14]][k%4],20,r) for k in range(9)]
    for z in(-70,-76): C(lantern(g,s*9,TOP,z,1.05));marks.setdefault('lamps',[]).append([s*9,TOP+3.1,z])
    for z in(-71.5,): bench(g,s*14,TOP,z,0);B(s*14,z,.9,.4)
# ================= the stadium
def stadium():
    n=72;A=np.linspace(0,2*pi,n+1); W_='#f3f6f7'; 
    P=lambda t,a,b,h:(a*cos(t),h,b*sin(t))
    def ring(mat,a0,b0,h0,a1,b1,h1,col='#ffffff',uv=None,skip=None,flip=0,sub=2.4):
        u=0
        for i in range(n):
            t0,t1=A[i],A[i+1]; L_=math.hypot(a0*(cos(t1)-cos(t0)),b0*(sin(t1)-sin(t0))); z=SIZE.get(mat,1); hh=math.dist(P(t0,a0,b0,h0),P(t0,a1,b1,h1))
            if not(skip and skip((t0+t1)/2)):
                c=[P(t1,a0,b0,h0),P(t0,a0,b0,h0),P(t0,a1,b1,h1),P(t1,a1,b1,h1)]; v=uv or(-(u+L_)/z,0,-u/z,hh/z); 
                if flip: c=[c[1],c[0],c[3],c[2]]; v=(u/z,v[1],(u+L_)/z,v[3])
                g.quad(mat,*c,col,uv=v,sub=sub)
            u+=L_
    south=lambda w,b:(lambda t:sin(t)>0 and abs(cos(t)*46)<w)
    ent=south(11.2,0); tun=lambda t:sin(t)>0 and abs(cos(t)*30)<4.6
    with g.push(0,SY,CZ):
        a,b=46.,37.
        ring('stone',a+.3,b+.3,-9,a+.3,b+.3,1.3,'#ded4c0',skip=ent);ring('stone',a+.3,b+.3,1.3,a,b,1.3,'#ded4c0',skip=ent);ring('stadA',a-.4,b-.4,1.3,a-.4,b-.4,3.3,uv=(.42,0,.60,.40),skip=ent);ring('clad',a,b,3.2,a+.5,b+.5,13.2,skip=ent);ring('clad',a+.24,b+.24,8.0,a+.5,b+.5,13.2,skip=lambda t:not ent(t));ring('plain',a+.5,b+.5,13.2,a+1.1,b+1.1,14.4,'#b9c0c0')
        for i in range(0,n*2): t=pi*i/n;  
        # stands
        ring('stone',26.6,18.6,-.2,26.6,18.6,1.15,'#d4ccbc',skip=tun,flip=1);ring('stone',26.6,18.6,1.15,27.4,19.4,1.15,'#d4ccbc',skip=tun,flip=1)
        ring('seat',27.4,19.4,1.15,35.4,27.4,6.3,skip=tun,flip=1);ring('stone',35.4,27.4,6.3,36.6,28.6,6.3,'#cfc7b8',flip=1);ring('plain',36.6,28.6,6.3,36.6,28.6,8.2,'#33424a',flip=1);[g.box('lamp',36.3*cos(t),7.7,28.3*sin(t),.5,.12,.12,'#fff0c8',sub=9) for t in np.linspace(0,2*pi,49)[:-1]];ring('plain',36.6,28.6,8.2,35.8,27.8,8.9,'#e4e8e8',flip=1);ring('plain',35.8,27.8,8.9,35.9,27.9,9.5,'#e4e8e8',flip=1)
        ring('seat',36.,28.,8.9,43.4,34.4,14.2,flip=1);ring('plain',43.4,34.4,14.2,43.6,34.6,17.0,'#c9cfd0',flip=1)
        for i in range(n):
            if i%3==0 and not tun(A[i]): t=A[i];e=.7/27; [g.quad('slabs',P(t-e*27/a0,a0,b0,h0+.05),P(t+e*27/a0,a0,b0,h0+.05),P(t+e*27/a1,a1,b1,h1+.05),P(t-e*27/a1,a1,b1,h1+.05),'#c9c2b4',sub=2.4) for a0,b0,h0,a1,b1,h1 in((27.4,19.4,1.15,35.4,27.4,6.3),(36.,28.,8.9,43.4,34.4,14.2))]
        # under the stands, seen from the way in
        # the white roof: a skin that hangs between the ribs
        prof=[(47.6,38.6,14.6),(45,36,16.6),(40,31.4,18.0),(35,26.8,18.7),(31.4,23.4,18.4)]
        for (a0,b0,h0),(a1,b1,h1) in zip(prof,prof[1:]): ring('plain',a0,b0,h0,a1,b1,h1,W_,sub=3);ring('plain',a0,b0,h0-.12,a1,b1,h1-.12,'#dfe5e8',flip=1,sub=3)
        for a0,b0,h0,rr in((47.7,38.7,14.5,.42),(31.3,23.3,18.4,.34),(40,31.4,18.1,.16)): g.tube('plain',[P(t,a0,b0,h0) for t in np.linspace(0,2*pi,73)],rr,7,W_)
        for k in range(16):
            t=2*pi*(k+.5)/16
            g.tube('plain',[P(t,*q) for q in[(47.4,38.4,14.7),(43,34,17.4),(37,28.6,18.6),(31.4,23.4,18.5)]],.2,6,W_)
            if sin(t)>0 and abs(cos(t)*47)<12: continue
            base=P(t,47.6,38.6,0); d=2*pi/16*.30; g.box('stone',base[0],-9,base[2],1.7,10.6,1.7,'#e4d8c2',skip='u',sub=2);g.tube('plain',[(base[0],1.6,base[2]),(base[0],4.6,base[2]),P(t,47.8,38.8,7.4)],.46,9,W_)
            for s in(-1,1): g.tube('plain',[P(t,47.8,38.8,7.2),P(t+s*d*.5,48,39,10.8),P(t+s*d,47.8,38.8,14.4)],[.42,.34,.30],8,W_)
        for k in range(8):   # masts with ropes
            t=2*pi*(k+.0)/8+pi/8; m=P(t,43.4,34.4,27.5); f=P(t,42.6,33.6,17.2); g.tube('plain',[f,((f[0]+m[0])/2,22.4,(f[2]+m[2])/2),m],[.42,.36,.26],8,W_)
            for s in(-.30,-.15,0,.15,.30): g.tube('plain',[m,P(t+s,31.6,23.6,18.6)],.07,4,W_);
            for s in(-.2,.2): g.tube('plain',[m,P(t+s,47.4,38.4,14.8)],.09,4,W_)
        for sx in(-1,1):
            for sz in(-1,1): x,z=sx*37.5,sz*30.5; light(x,z,-6,36,float(np.arctan2(-x,-z)),1)
        # the pitch
        for i in range(12): a0,a1=-26.4+i*4.4,-22+i*4.4; bz=lambda x:18.4*math.sqrt(max(0,1-(x/26.6)**2)); 
        for i in range(24):
            x0,x1=-26.4+i*2.2,-24.2+i*2.2; z0,z1=bz(x0),bz(x1); q=[(x0,.02,z0),(x1,.02,z1),(x1,.02,-z1),(x0,.02,-z0)]; g.quad('grass',*q,'#e8ffb8' if (i//2)%2 else '#b4d987',sub=1.1);g.p[-1]['k']=2;p=g.p[-1];p['U']=np.stack([p['P'][:,0]/3,-p['P'][:,2]/3],1)
        # the glass front with its open doors, the roof over it
        for s in(-1,1):
            z=b+.2; q=[(s*3.2 if s>0 else -10.8,0,z-.9),(10.8 if s>0 else -3.2,0,z-.9),(10.8 if s>0 else -3.2,6.4,z-.9),(s*3.2 if s>0 else -10.8,6.4,z-.9)];g.quad('stadA',*q,uv=(.70,0,1,1) if s>0 else(0,0,.30,1),sub=1.6);g.quad('glass',*[(c[0],c[1],c[2]+.15) for c in q],sub=9)
            g.box('stone',s*11.6,-.4,z-1.6,1.8,9.4,5.,'#e0d6c4',sub=1.2);g.box('stone',s*3.4,0,z-.9,.7,6.6,.9,'#e0d6c4',sub=1.2)
            # the way through under the seats
            g.quad('stone',*([(3.6,0,z-.9),(3.6,0,17.9),(3.6,4.6,17.9),(3.6,4.6,z-.9)][::-1] if s>0 else [(-3.6,0,z-.9),(-3.6,0,17.9),(-3.6,4.6,17.9),(-3.6,4.6,z-.9)]),'#e6dcc8',sub=1.1) if 0 else g.box('stone',s*4.1,0,(z+17.6)/2,1.,5.2,z-17.6,'#e6dcc8',skip='u',sub=1.1); B(s*4.1,CZ+(z+17.6)/2,.5,(z-17.6)/2,0,SY-1,SY+6);B(s*7.6,CZ+z-.6,4.2,.6,0,SY-1,SY+6)
        g.quad('stadA',(-3.2,4.4,b-.7),(3.2,4.4,b-.7),(3.2,6.4,b-.7),(-3.2,6.4,b-.7),uv=(.32,.62,.66,1),sub=1.6);g.box('stone',0,4.6,27.6,9,.5,19.6,'#d8cebc',sub=1.4);g.quad('slabs',(-3.7,.012,b+2),(3.7,.012,b+2),(3.7,.012,17.6),(-3.7,.012,17.6),'#dcd0ba',sub=.9);g.p[-1]['k']=2
        for z in(33,27,22): g.box('lamp',0,4.48,z,2.6,.1,.3,'#fff2d0',sub=9)
        n2=18;cz=lambda x:b+6.2-(x/17)**2*2.6;cy=lambda x:8.6-(x/17)**2*2.2
        for i in range(n2):
            x0,x1=-17+34*i/n2,-17+34*(i+1)/n2; g.quad('plain',(x0,cy(x0),cz(x0)),(x1,cy(x1),cz(x1)),(x1,cy(x1)+.7,b-1.5),(x0,cy(x0)+.7,b-1.5),W_,sub=2);g.quad('plain',(x0,cy(x0)-.4,b-1.5),(x1,cy(x1)-.4,b-1.5),(x1,cy(x1)-.45,cz(x1)),(x0,cy(x0)-.45,cz(x0)),'#e6ebec',sub=2);g.quad('plain',(x0,cy(x0)-.45,cz(x0)),(x1,cy(x1)-.45,cz(x1)),(x1,cy(x1),cz(x1)),(x0,cy(x0),cz(x0)),W_,sub=2)
        for x in(-9,-4.5,0,4.5,9): g.lathe('lamp',x,cy(x)-.50,b+3,[(.001,-.02),(.16,-.02),(.16,.05)],10,'#fff6dc')
    y=SY+.045
    with g.push(0,0,0): pitchlines(-23,23,CZ-14.4,CZ+14.4,y,4.2,7,8.4,w=.13);[line([(s*23,CZ-4),(s*20.4,CZ-4),(s*20.4,CZ+4),(s*23,CZ+4)][i:i+2],y,.13) for s in(-1,1) for i in range(3)]
    goal(-23,CZ,SY+.03,pi/2,5.2,2.3,1.6);goal(23,CZ,SY+.03,-pi/2,5.2,2.3,1.6)
    floor('flat',[(26.3*cos(t),CZ+18.3*sin(t)) for t in np.linspace(0,2*pi,41)[:-1]],SY+.02);floor('flat',[(-3.6,-93.),(3.6,-93.),(3.6,CZ+17.2),(-3.6,CZ+17.2)],SY)
    for i in range(48):
        t=2*pi*(i+.5)/48
        if sin(t)>0 and abs(26.6*cos(t))<4: continue
        d=np.array([-26.6*sin(t),18.6*cos(t)]);l=np.linalg.norm(d)*2*pi/48;B(26.8*cos(t),CZ+18.8*sin(t),l/2+.1,.3,float(np.arctan2(-d[1],d[0])),SY-2,SY+4)
stadium(); marks['fields'].append(dict(y=SY+.03,x0=-25.6,x1=25.6,z0=CZ-17,z1=CZ+17,axis='x',goals=[[-23,CZ,-1],[23,CZ,1]],gw=5.2,gh=2.3,n='The stadium',big=1)); marks['stadium']=[0,SY,-92]
# ================= in the street: lamps, pots, flags, washing
for z,s in((57,1),(46,-1),(31,1),(18,-1),(6,1),(-6,-1),(-18,1),(-30,-1),(-42,1),(-54,-1)):
    x=float(cr(z))+s*(WW-.62);C(lantern(g,x,float(hr(z)),z,1.02));marks.setdefault('lamps',[]).append([x,float(hr(z))+3.1,z])
tl=[[6],[8,7],[14],[7],[4,5],[9],[10,2]]
for h in hd:
    r2=random.Random(int(h['p'][1]*13)+1)
    if h['p'][0]<-60: continue
    for k in range(2):
        u=.4+(h['l']-.8)*k;x=h['p'][0]+h['d'][0]*u-h['d'][1]*.55;z=h['p'][1]+h['d'][1]*u+h['d'][0]*.55;C(tuple(pot(g,x,float(hr(z)),z,r2.uniform(.8,1.1),r2.choice(['ball','low','low']),r2.choice(tl),r2)))
    if r2.random()<.65:
        with place(np.array(h['p']),h['d'],h['y']): u=r2.choice([.45,h['l']-.45]);climber(g,[(u,.6),(u+r2.uniform(-.3,.3),2.6),(u+r2.uniform(-.5,.5),4.6),(u+r2.uniform(-.8,.8),6.6)],.1,r2,r2.choice([(4,4,5),(5,10,10),(8,8,2)]),80,.6)
def rope(a,b,n,fn,sag=.8):
    a,b=np.array(a,float),np.array(b,float);P=[a+(b-a)*t-np.array([0,4*sag*t*(1-t),0]) for t in np.linspace(0,1,n+1)];[g.bar('metal',p,q,.03,.03,'#3a3a3a') for p,q in zip(P,P[1:])];[fn(i,(p+q)/2,(b-a)/np.linalg.norm(b-a)) for i,(p,q) in enumerate(zip(P,P[1:]))]
FC=['#d8322a','#f2b428','#2f8a56','#2a62b0','#f3ead6']
def flag(i,p,d): c=FC[i%5];q=[p-d*.2,p+d*.2,p-np.array([0,.52,0])];g.tri('plain',q[2],q[1],q[0],c);g.tri('plain',q[0],q[1],q[2],c)
def cloth(i,p,d):
    if i%2: return
    w=[.45,.32,.5,.38][i//2%4];h=[1.0,.8,1.2,.7][i//2%4];q=[p-d*w-np.array([0,h,0]),p+d*w-np.array([0,h,0]),p+d*w,p-d*w];c=['#5f8fd8','#f6f2ea','#f0b848','#e2816a','#9fd0c4'][i//2%5];g.quad('plain',*q,c,sub=.5);g.quad('plain',q[1],q[0],q[3],q[2],c,sub=.5)
for z in(50,28,-3,-27,-50): y=float(hr(z));rope((float(cr(z))-WW-.3,y+6.2,z+2),(float(cr(z))+WW+.6,y+(6.2 if z in(50,-3) else 4.6),z-3),18,flag,.9)
for z in(41,20): y=float(hr(z));rope((float(cr(z))-WW+.0,y+5.4,z-2.6),(float(cr(z))-WW+.3,y+5.3,z+2.6),9,cloth,.25)
for z,y in((28,0),(-27,0),(-50,0)): x=float(cr(z-3))+WW+.6; g.box('metal',x,float(hr(z-3)),z-3,.12,4.8,.12,IRON,sub=3)
gate(0,65.4,0,27,pi,2); gate(40.1,-37.5,YTR,11,-pi/2,6,6.4);marks['gates']=[[0,0,62.9,'Central Station','central'],[39.2,YTR+5.95,-37.5,'College Green','green',-pi/2]]
# ================= far around
rs=np.random.RandomState(12); Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
VY=-30.
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float); y=np.interp(z,[-190,-100,-60,60,75,140],[17,14,13,0,-3,VY]); xe=np.where(z>38.4,13.,np.where(z>-19,22.6,41.));e=np.maximum(x-xe,0); w=np.maximum(-34-x,0); n=np.maximum(-176-z,0)
    ea=y+(VY-y)*ss(0,72,e)-5*ss(0,5,e)*(1-ss(20,70,e)); riv=ss(20,34,np.abs(x-150-16*np.sin(z/70))); ea=ea*riv+(VY-9)*(1-riv); hill=np.maximum(e-190,0)*.24*(1+.35*fn(x,z)); ea=ea+hill
    we=y+7*ss(0,10,w)+w*.26*(1+.34*fn(x,z)); no=y+np.minimum(n,200)*.22*(1+.3*fn(x,z)); q=np.where(x>xe,ea+np.where(n>0,(no-y)*ss(0,60,n)*(1-ss(20,90,e)),0),np.where(x<-34,we,no)); return np.where((z>66)&(x<=xe),np.where(x<-34,we*(1-ss(66,150,z))+VY*ss(66,150,z),y-3*ss(66,70,z)),q)
def patch(x0,x1,z0,z1,st):
    xs=np.arange(x0,x1+.1,st);zs_=np.arange(z0,z1+.1,st);X,Z=np.meshgrid(xs,zs_);Y=hh(X,Z);n,m=X.shape
    if st>9: Y=Y-14*ss(0,60,np.minimum(np.minimum(X+230,300-X),np.minimum(Z+330,190-Z))+30)-1.5
    e=1.5;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);ce=P[F].mean(1);core=(ce[:,0]>-31)&(ce[:,0]<np.where(ce[:,2]>38.4,12,np.where(ce[:,2]>-19,21.6,40)))&(ce[:,2]>-172)&(ce[:,2]<66);F=F[~core];use=np.unique(F);mp=np.full(len(P),-1);mp[use]=np.arange(len(use));k=ss(6,40,P[:,1]-VY)[:,None];c=lin(hexc('#c6d98a'))*(1-k)+lin(hexc('#ffffff'))*k;vn=(.80+.4*(np.sin(P[:,0]*.031+P[:,2]*.017)*np.sin(P[:,2]*.043-P[:,0]*.011)*.5+.5))[:,None];c=c*vn;far=ss(260,700,np.hypot(P[:,0],P[:,2]))[:,None];c=c*(1-far*.45)+lin(hexc('#b8d2e8'))*far*.45
    g.add('forest',P[use],N[use],(P[use][:,[0,2]]*[1,-1])/SIZE['forest'],mp[F],c[use])
patch(-230,300,-330,190,9.);patch(-900,960,-1060,620,44.)
rs2=np.random.RandomState(8).uniform(0,6.28,(6,2))
def rid(a,s):
    v=0;am=1
    for k in range(6): f=s*2**k;v=v+am*(1-np.abs(np.sin(a*f+rs2[k,0])*.6+np.sin(a*f*1.7+rs2[k,1])*.4)*1.5);am*=.5
    return v
A=np.linspace(-pi*1.15,pi*.35,340);AA,RR=np.meshgrid(A,np.linspace(0,1,26));D0=700+520*RR;X=np.cos(AA)*D0;Z=np.sin(AA)*D0;env=(ss(0,.1,(AA+pi*1.15)/(pi*1.5))*ss(0,.1,(pi*.35-AA)/(pi*1.5)))**.7*np.sin(np.clip(RR*1.02,0,1)*pi)**.9;big=.62+.38*np.sin(AA*3.1+1.2)*np.sin(AA*1.3+.4);w1=rid(AA*5+RR*2.2,1.);w2=rid(RR*7+AA*9,1.);Y=env*(170+260*big*np.clip(.55+.33*w1,0,2))*(.8+.16*w2)-40
P=np.stack([X,Y,Z],-1);n,m=X.shape;N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0));N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]+1e-9);sn=ss(150,215,Y+34*w2-10)*ss(.3,.52,N[...,1]+.1);c=lin(hexc('#4f7d6c'))*(1-ss(10,110,Y))[...,None]+lin(hexc('#566b8a'))*ss(10,110,Y)[...,None];c=c*(1-sn[...,None])+lin(hexc('#dbe8f5'))*sn[...,None];i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+1,i+m+1],1),np.stack([i,i+m+1,i+m],1)]);PP=P.reshape(-1,3);t=np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]]);F=F[:,::-1] if t[1]<0 else F;g.add('plain',PP,N.reshape(-1,3),np.zeros((len(PP),2)),F,c.reshape(-1,3))
def fhouse(x,z,w,d,h,ry,c,y=None):
    y=float(hh(x,z))-1.2 if y is None else y
    with g.push(x,y,z,ry):
        for k,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('wing',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),c,uv=(0,0,round(a/3)/4,round(h/3)/4),sub=99)
        o=.5;rr=[(-w/2+d*.3,h+d*.28,0),(w/2-d*.3,h+d*.28,0)]
        g.quad('roof',(-w/2-o,h,d/2+o),(w/2+o,h,d/2+o),rr[1],rr[0],sub=99);g.quad('roof',(w/2+o,h,-d/2-o),(-w/2-o,h,-d/2-o),rr[0],rr[1],sub=99);g.quad('roof',(w/2+o,h,d/2+o),(w/2+o,h,-d/2-o),rr[1],rr[1],sub=99);g.quad('roof',(-w/2-o,h,-d/2-o),(-w/2-o,h,d/2+o),rr[0],rr[0],sub=99)
r=random.Random(31);used=[];HC=['#f3dfb8','#f0cfa0','#f7ecd4','#e8b894','#f2d58e']
def town(n,x0,x1,z0,z1,ok,gap=120):
    k=0
    for _ in range(n*40):
        x,z=r.uniform(x0,x1),r.uniform(z0,z1)
        if not ok(x,z) or any((x-a)**2+(z-b)**2<gap for a,b in used): continue
        used.append((x,z));fhouse(x,z,r.uniform(7,12),r.uniform(6,8),r.choice([6,6,9]),r.uniform(-.5,.5)+pi/2,r.choice(HC));k+=1
        if r.random()<.5: X,Z=x+r.uniform(-9,9),z+r.uniform(-9,9);leaftree(g,X,float(hh(X,Z))-.5,Z,r.uniform(7,10),1.5,3,r,24,shape='cypress')
        if k>=n: return
rx=lambda z:150+16*math.sin(z/70)
town(60,48,128,-60,66,lambda x,z:abs(x-rx(z))>22);town(110,60,290,-150,170,lambda x,z:abs(x-rx(z))>22 and x>50);town(45,-120,-40,-140,60,lambda x,z:x<-42)
for _ in range(260):
    s=r.random();x=r.uniform(42,75) if s<.35 else -36-r.uniform(0,50);z=r.uniform(-150,64)
    if s>.75: x,z=r.uniform(-60,70),-178-r.uniform(0,40)
    if any((x-a)**2+(z-b)**2<30 for a,b in used): continue
    leaftree(g,x,float(hh(x,z))-.4,z,r.uniform(5,8),r.uniform(2,2.9),[0,1,10,2],r,24)
# the station, its bridge and the score tower, small in the valley
zc=20;xb=rx(zc)
with g.push(xb+40,VY,zc-10,.2):
    g.box('brick',0,0,0,13,5.6,40,'#f0c8a8',sub=99);A=np.linspace(0,pi,11)
    for a,b in zip(A,A[1:]): q=lambda t,z:(6*cos(t),5.6+4.7*sin(t),z);g.quad('plain',q(a,20),q(a,-20),q(b,-20),q(b,20),'#7fb0c4',sub=99)
    for z in np.linspace(-20,20,6): g.tube('plain',[(6.1*cos(t),5.6+4.8*sin(t),z) for t in A],.25,5,'#1d4a3a')
g.box('stone',xb,VY-.5,zc+16,60,1.2,7,STONE,sub=99);[g.box('stone',xb+dx,VY-9,zc+16,4,9,6.6,STONE,sub=99) for dx in(-22,-8,8,22)]
with g.push(xb+62,VY,zc-48,0): g.box('stone',0,0,0,5.6,24,5.6,'#f3dfb2',sub=99);g.quad('copper',(-3,24,3),(3,24,3),(0,28,0),(0,28,0),sub=99);g.quad('copper',(-3,24,-3),(-3,24,3),(0,28,0),(0,28,0),sub=99)
SUNRECT=(-38.,42.,-154.,68.,16)
def top(x,z):
    d=x-cr(z); y=np.where(z>-66,hr(z),TOP); y=np.where((d>WW+.3)&(z<37.6)&(z>3),YC,y); y=np.where((d>WW+.3)&(z<-19.2)&(z>-66.6),YTR,y); y=np.where((z<-89)&(np.abs(x)<14),SY,y); y=np.where((np.abs(x)<13)&(z<-83.4)&(z>=-89),TOP+(SY-TOP)*(-83.4-z)/5.66,y); y=np.where((x/27)**2+((z-CZ)/19)**2<1,SY,y); y=np.where((x<xs)&(x>xs-7)&(z<9.4)&(z>1),yp,y); return y
