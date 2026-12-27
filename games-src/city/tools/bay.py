# Blue Bay: a walk by the sea, a beach, a pier with slides, the swimming centre under its wave, a lighthouse on a rock.
import sport; from sport import *
rnd=random.Random(5);r=random.Random(12);SUN=[.30,.80,.52];SKY=[.55,.80,1.12];HOR=[.90,.98,1.05];WW=5.;WL=-3.0;CL=2.4
ZS=[66,50,30,12,-8,-26,-40,-60];VX=[0,-2.5,-6.5,-8.,-7.,-2.5,3.,3.]
IP=lambda z:np.interp(-np.asarray(z,float),[-a for a in ZS],VX)
def cx_(z): z=np.asarray(z,float);return (IP(z+6)+IP(z+3)+IP(z)+IP(z-3)+IP(z-6))/5
K.H=staticmethod(lambda z:0*np.asarray(z,float));K.cx=staticmethod(cx_);W0=lambda z:float(cx_(z)-WW);E0=lambda z:float(cx_(z)+WW)
marks.update(cell=34,mid=[0,-15],farat=170,water=WL,spawn=[0,0,58,pi],name='Blue Bay')
WH='#fbfaf6';LS='#f3e6cc';BLU='#2f6fc0';WD_='#c08a50';DK='#23272d'
kit.KINDS[:]=[('stone','#f6e8cc'),('plaster','#fbf3e2'),('stone','#f0dfbf'),('plaster','#f7ead0'),('stone','#fbefd6'),('plaster','#f3e0c0'),('stone','#f4e4c6'),('plaster','#fdf6e8')]
zs=np.arange(66,-42,-1.);fl.append(dict(k='strip',z0=66.,st=-1.,x0=[round(W0(z),2) for z in zs],x1=[round(E0(z),2) for z in zs],y=[0. for z in zs]))
ground('slabs',lambda z:cx_(z)-WW-.7,lambda z:cx_(z)+WW+.4,66,-40,'#ecd9ba')
for s in(-1,1): ground('stone',lambda z:cx_(z)+s*(WW-.75)-.14,lambda z:cx_(z)+s*(WW-.75)+.14,66,-40,'#e2cda6',lift=.012)
PX0,PX1,PZ0,PZ1=-15.,21.,-39.,-57.
g.quad('slabs',(PX0,-.004,PZ0),(PX1,-.004,PZ0),(PX1,-.004,PZ1),(PX0,-.004,PZ1),'#ecd9ba',sub=.9);g.p[-1]['k']=2;floor('flat',[(PX0,PZ0),(PX1,PZ0),(PX1,PZ1),(PX0,PZ1)],0)
# ================= the land and the ground of the sea
rs=np.random.RandomState(12);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
def Xe(z): return np.interp(-np.asarray(z,float),[-66,-40,40,56,58,70,100,150,240],[5,5,20.5,21.5,20,25,34,30,-10])   # where the land ends in the north
def beach(d): return np.interp(d,[-1,0,13,22,40,70],[-1.5,-1.5,-3.0,-4.0,-6.2,-9.])
IX,IZ=108.,-74.
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);bump=.25*np.sin(x*.42+1)*np.sin(z*.37)+.2*np.sin(x*.9)*np.sin(z*.8+2);zc=np.clip(z,-40,66)
    xe=np.where(z>-40,cx_(zc)+WW,Xe(z));xw=np.where(z>-40,cx_(zc)-WW,PX0);d=x-xe;w=np.maximum(xw-x,0)
    b=beach(d)+bump*.3*ss(2,6,d)*(1-ss(12,16,d));rk=np.interp(d,[0,2,6,14,40],[-.6,-1.6,-4.6,-7.,-10.])+bump*2*ss(0,2,d);bz=ss(-37,-31,z)*(1-ss(47,55,z));sea=b*bz+rk*(1-bz)
    # the west: a garden, the shelf of the swimming centre, the hill
    sh=ss(9,5,np.abs(z+19)-20.)*1.0 if False else (1-ss(24.5,31,np.abs(z+18)));wl=np.interp(-z,[-66,-32,-8,44,60],[9.5,9.5,8,8,4]);hill=np.maximum(w-wl,0)*.36*(1+.3*fn(x*2,z*2))+1.5*ss(0,2.5,w-.4)*ss(33,27,z)*1.0;hill=np.where(z>30,np.maximum(w-9.2,0)*.36*(1+.3*fn(x*2,z*2)),hill);cent=np.where(x>-57,CL-.35,CL-.3+np.maximum(-57-x,0)*.40*(1+.3*fn(x*2,z*2)));cent=np.where(x>-14.6,np.minimum(cent,1.35),cent)
    land=np.maximum(w>0,0)*(hill*(1-sh)+cent*sh)-.3+bump*ss(1,4,w)*(1-sh);n=np.maximum(PZ1-z,0);land=np.where(z<PZ1,-.3+n*.16*(1+.35*fn(x*2,z*2))+bump+np.maximum(PX0-x,0)*.10,land)
    y=np.where(d>0,sea,np.minimum(land,60));y=np.where((z<PZ1)&(d<=0),np.minimum(y,-.4+np.maximum(-d,0)*.9),y)
    y=np.where((d<=0)&(d>-4.5)&(z>-36)&(z<52),np.minimum(y,-1.5),y)
    so=ss(66,96,z)*ss(-46,-8,x);y=y*(1-so)+-7*so
    q=np.hypot(x-IX,(z-IZ)*1.05);isl=2.05-np.maximum(q-9.2,0)*.95+1.2*np.sin(np.arctan2(z-IZ,x-IX)*5)*ss(8,13,q);y=np.maximum(y,np.where(q<24,isl,-99));return y
def land(x0,x1,z0,z1,st,core,low):
    X,Z=np.meshgrid(np.arange(x0,x1+.01,st),np.arange(z0,z1+.01,st));Y=hh(X,Z);n,m=X.shape;P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]+1e-9);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=P.reshape(-1,3);NN=N.reshape(-1,3);ce=PP[F].mean(1);F=F[~core(ce[:,0],ce[:,2])&(ce[:,1]>low)];ce=PP[F].mean(1);s=NN[F][:,:,1].mean(1)
    bd=(ce[:,0]-cx_(np.clip(ce[:,2],-40,66))-WW>-2.5)&(ce[:,2]>-36)&(ce[:,2]<51)&(ce[:,1]<-.9)|((ce[:,1]<-3.3)&((st<5)|(PP[F][:,:,1].max(1)<-3.)));far=ss(260,700,np.hypot(PP[:,0],PP[:,2]))[:,None]
    for mat,sel,c,S in(('sand',bd,'#ffe9c4',3.),('grass',~bd&(s>=.74)&(st<5),'#c3d08e',4.),('moss',~bd&(s<.74)&(st<5),'#e6dccb',2.6),('forest',~bd&(st>5),'#e6efc0',14.)):
        f=F[sel]
        if not len(f): continue
        u=np.unique(f);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));p=PP[u];U=np.stack([p[:,0]/S,-p[:,2]/S],1) if mat!='moss' else np.stack([(p[:,0]*.7+p[:,2]*.7)/S,p[:,1]/S],1);k=far[u];g.add(mat,p,NN[u],U,mp[f],lin(hexc(c))*(1-k*.45)+lin(hexc('#b8d2e8'))*k*.45,2 if mat in('sand','grass') and st<5 else 0)
inP_=lambda x,z:((np.abs(x-cx_(np.clip(z,-40,66)))<WW-1.2)&(z>-40)&(z<65))|((x>PX0+2)&(x<PX1-3)&(z<PZ0-1)&(z>PZ1+1.5))|((x>-42)&(x<-16.5)&(z>-41)&(z<3))
land(-62,62,-104,68,2.,inP_,-7.);land(-260,220,-330,150,10.,lambda x,z:(x>-61)&(x<61)&(z>-103)&(z<67)|(np.hypot(x-IX,z-IZ)<34),-6.);land(-900,300,-1060,320,44.,lambda x,z:(x>-250)&(x<215)&(z>-320)&(z<145),-9.)
X,Z=np.meshgrid(np.arange(IX-24,IX+24.1,1.6),np.arange(IZ-24,IZ+24.1,1.6));Y=hh(X,Z);P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]);m=X.shape[1];i=(np.arange(X.shape[0]-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=P.reshape(-1,3);F=F[PP[F][:,:,1].max(1)>-6]
for mat,sel in(('grass',PP[F].mean(1)[:,1]>1.5),('moss',PP[F].mean(1)[:,1]<=1.5)): f=F[sel];u=np.unique(f);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));p=PP[u];g.add(mat,p,N.reshape(-1,3)[u],p[:,[0,2]]/(4 if mat=='grass' else 2.6),mp[f],'#c3d08e' if mat=='grass' else '#d8d0c2')
# how deep the sea is, for the colour of the water
gx=np.arange(-20,132.1,2.);gz=np.arange(-104,72.1,2.);GX,GZ=np.meshgrid(gx,gz);dp=np.clip((WL-hh(GX,GZ))*20,-40,200).round().astype(int);marks['sea']=dict(y=WL,x0=-20,z0=-104,s=2.,w=len(gx),h=len(gz),d=dp.ravel().tolist())
# ================= rocks
def rock(x,y,z,s,seed,c='#e2dace'):
    q=random.Random(seed);n,m=9,6;V=[];ph=[q.uniform(0,6.28) for _ in range(6)]
    for j in range(m+1):
        for i in range(n+1): a=2*pi*(i%n)/n;e=-.5+(j/m)*(pi/2+.5);d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);k=1+.22*math.sin(3*a+ph[0])*cos(e)+.16*math.sin(5*a+ph[1]+e*3)+.12*math.sin(e*5+ph[2]);V.append(d*k*np.array([1.15,.8,1.])*s)
    V=np.array(V);w=n+1;F=[f for j in range(m) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))];NV=np.zeros_like(V)
    for f in F: p=V[list(f)];nq=np.cross(p[1]-p[0],p[2]-p[0]);nq=nq if nq@p.mean(0)>0 else -nq;[NV.__setitem__(k,NV[k]+nq) for k in f]
    with g.push(x,y,z,q.uniform(0,6.28)):
        for f in F:
            p=V[list(f)];nq=np.cross(p[1]-p[0],p[2]-p[0]);l=np.linalg.norm(nq)
            if l<1e-6: continue
            nq/=l;f=f if nq@p.mean(0)>0 else f[::-1];p=V[list(f)];nq=nq if nq@p.mean(0)>0 else -nq;ax=np.argmax(np.abs(nq));U=p[:,[2,1]] if ax==0 else (p[:,[0,2]] if ax==1 else p[:,[0,1]]);nn=NV[list(f)];nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9;g.add('rough',p,nq*.55+nn*.45,U/2.4+[q.random(),q.random()],[(0,1,2)],c)
q=random.Random(4)
for i in range(46): z=q.uniform(49,64);x=E0(z)+q.uniform(1.,26)*(.5+.5*q.random());rock(x,max(float(hh(x,z)),WL-1.)-.1,z,q.uniform(.7,2.1),i)
for i in range(70): z=-58-q.uniform(0,44);x=float(Xe(z))+q.uniform(-1.5,5);rock(x,max(float(hh(x,z)),WL-1.)-.2,z,q.uniform(.8,2.3),100+i)
for i in range(56): a=q.uniform(0,6.28);k=q.uniform(10.5,16.5);x,z=IX+k*cos(a),IZ+k*sin(a);(x<IX-6 and abs(z-IZ-2)<3.4) or rock(x,max(float(hh(x,z)),WL-.8)-.1,z,q.uniform(.9,2.2),200+i)
for x,z,s in((47,30,2.4),(50,33,1.7),(44,34,1.3),(51,28,1.2),(56,12,1.4),(20.6,-35.6,1.5),(22.4,-34.4,1.1),(22,-55,1.6),(23,-50.6,1.2)): rock(x,WL-.3,z,s,int(x*7+z))
# ================= palms and flowers
def palm(x,z,h,y=None,lean=None,n=13,coll=1):
    y=float(hh(x,z)) if y is None else y;a=r.uniform(0,6.28) if lean is None else lean;l=h*r.uniform(.12,.26);P=[(x+cos(a)*l*t**1.8,y-.2+h*t,z+sin(a)*l*t**1.8) for t in np.linspace(0,1,8)];g.tube('wood',P,[.25-.10*t for t in np.linspace(0,1,8)],9,'#a08466')
    for t in np.arange(.06,.97,.55/h): k=t**1.8;g.lathe('wood',x+cos(a)*l*k,y-.2+h*t,z+sin(a)*l*k,[(.27-.10*t,0),(.235-.10*t,.10)],8,'#7c6348')
    c=np.array(P[-1]);[g.lathe('plain',*(c+[.2*cos(b),-.34,.2*sin(b)]),[(.001,0),(.11,.08),(.11,.16),(.001,.24)],8,'#6a4424') for b in(0,2.1,4.2)];w0=lin(hexc('#ffffff'))[None]
    for i in range(n):
        b=i*2.39996+r.uniform(-.2,.2);up=r.uniform(.05,1.0) if i%3 else r.uniform(.9,1.3);L_=h*.16+r.uniform(1.6,2.2);w=.80;pts=[];p=c.copy();e=up
        for k in range(5): pts.append(p.copy());p=p+np.array([cos(b)*cos(e),sin(e),sin(b)*cos(e)])*L_/4;e-=r.uniform(.42,.58)
        sd=np.array([-sin(b),0,cos(b)])*w/2;tx,ty=.25,0.
        for k in range(4):
            A,B_=pts[k],pts[k+1];dr=-.10*k*w;q_=[A-sd,A+sd,B_+sd,B_-sd];v0,v1=k/4*.25+.002,(k+1)/4*.25-.002;nn=np.cross(sd,B_-A);nn=nn/np.linalg.norm(nn);nn=nn if nn[1]>0 else -nn;g.add('leaf',q_,[nn*.6+np.array([cos(b)*.2,.5,sin(b)*.2])]*4,[(tx+.004,ty+v0),(tx+.246,ty+v0),(tx+.246,ty+v1),(tx+.004,ty+v1)],[(0,1,2),(0,2,3)],w0*r.uniform(.66,.92),1,Q=np.repeat(((A+B_)/2+[0,.12,0])[None],4,0))
    if coll: C((x,z,.3,y-1,y+5))
def agave(x,y,z,s=1.): [g.card(x,y+.42*s,z,1.25*s,1.0*s,a+r.uniform(-.2,.2),.30,15,lin(hexc('#ffffff'))[None]*r.uniform(.85,1.),nrm=(sin(a)*.4,.8,cos(a)*.4)) for a in np.linspace(0,2*pi,6)[:-1]]
FT=[[4,4,5],[4,5],[7,2],[14,4],[8,2],[4]]
def urn(x,y,z,k=1.,ti=0): g.lathe('stone',x,y,z,[(.24*k,0),(.24*k,.05),(.10*k,.12),(.12*k,.2),(.36*k,.42),(.44*k,.56),(.40*k,.60),(.001,.52*k)],14,'#e9dcc4');bush(g,x,y+.72*k,z,.46*k,.28*k,.46*k,FT[ti%6],26,r,(.24,.38))
# ================= the balustrade
def balus(pts,y=0.,h=1.0,deep=-3.4,coll=1,wall=1,pots=1,po=1):
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        a,b=np.array([a[0],y,a[1]],float),np.array([b[0],y,b[1]],float);l=float(np.linalg.norm(b-a));t=(b-a)/l;m=(a+b)/2;ry=float(np.arctan2(-t[2],t[0]))
        with g.push(m[0],y,m[2],ry):
            g.box('stone',0,deep if wall else 0,0,l,.22-(deep if wall else 0),.46,LS,skip='u',sub=1.2);g.box('stone',0,h-.18,0,l,.18,.42,LS,sub=1.2);n=max(1,int((l-.9)/.42))
            for k in range(n): x=-(n-1)*.21+k*.42;g.lathe('stone',x,.22,0,[(.085,0),(.085,.05),(.05,.09),(.095,.24),(.055,.44),(.085,.52),(.085,.60)],6,'#f7ebd4')
        if coll: B(float(m[0]),float(m[2]),l/2,.24,ry,y-3,y+h)
        for k,p in enumerate((a,b) if i==len(pts)-2 else (a,)):
            if po: g.box('stone',p[0],y+(deep if wall else 0),p[2],.78,h+.12-(deep if wall else 0),.78,LS,skip='u',sub=1.2);g.box('stone',p[0],y+h+.12,p[2],.94,.13,.94,'#f7ebd4',sub=1.2);pots and (i+k)%pots==0 and urn(p[0],y+h+.25,p[2],.92,i+k)
            if po and coll: B(float(p[0]),float(p[2]),.4,.4,ry,y-3,y+h+.3)
el=lambda za,zb,st=4.6:[(E0(z)+.45,z) for z in np.linspace(za,zb,max(2,round(abs(za-zb)/st)+1))]
STZ=[(22.8,18.6),(-16.,-20.2)]
balus(el(64.5,STZ[0][0]),pots=2);balus(el(STZ[0][1],STZ[1][0]),pots=2);balus(el(STZ[1][1],-33.4),pots=2)
balus([(E0(-33.4)+.45,-33.4),(14.6,-36.2),(PX1+.2,-38.9)],pots=1)
for za,zb in STZ:   # down to the sand
    zm=(za+zb)/2;xa=E0(zm)+.2;n=8
    for i in range(n): g.box('stone',xa+i*.36+.18,-3.2,zm,.37,3.2-.2*(i+1)+.0,za-zb-.9,LS,skip='u',sub=1.1)
    floor('rampx',[(xa-.5,za-.4),(xa+n*.36+.1,za-.4),(xa+n*.36+.1,zb+.4),(xa-.5,zb+.4)],0,x0=xa,x1=xa+n*.36,y0=0,y1=-1.6)
    for z in(za,zb): g.box('stone',xa+1.5,-3.2,z,3.2,3.2,.42,LS,skip='u',sub=1.1);tim=[g.bar('stone',(xa,.86,z),(xa+3.,-.72,z),.42,.16,'#f7ebd4')];g.quad('stone',(xa,0,z+.2),(xa+3.,-1.6,z+.2),(xa+3.,-.8,z+.2),(xa,.8,z+.2),LS,sub=1.2);g.quad('stone',(xa+3.,-1.6,z-.2),(xa,0,z-.2),(xa,.8,z-.2),(xa+3.,-.8,z-.2),LS,sub=1.2);B(xa+1.5,z,1.6,.22,0,-3,.5);g.box('stone',xa+3.1,-3.2,z,.6,2.6,.6,LS,skip='u',sub=1.2);g.box('stone',xa+3.1,-.62,z,.74,.12,.74,'#f7ebd4',sub=2)
# the floor of the beach, slab by slab, down to where you swim
SW0=22.;SX=62.
for za in np.arange(52,-36.1,-3.):
    zb=za-3.;zm=za-1.5;a,b=E0(za),E0(zb);m=(a+b)/2;p0,p1=beach(0),beach(13.);p2=WL-.92;d2=13+(3.-p2-3.*2+0)*0+ (13+(WL-p2)/((4.0-3.0)/9.))-13
    floor('rampx',[(a+.6,za),(a+13,za),(b+13,zb),(b+.6,zb)],0,x0=m,x1=m+13,y0=float(p0),y1=float(p1));floor('rampx',[(a+13,za),(a+13+d2,za),(b+13+d2,zb),(b+13,zb)],0,x0=m+13,x1=m+13+d2,y0=float(p1),y1=p2)
    if za>-36: floor('flat',[(a+13+d2-.05,za),(SX,za),(SX,zb),(b+13+d2-.05,zb)],p2,sw=1)
floor('flat',[(24,-37.9),(SX,-37.9),(SX,-49),(24,-49)],WL-.92,sw=1);floor('flat',[(SX-.1,-49),(80,-49),(80,-8),(SX-.1,-8)],WL-.92,sw=1);floor('flat',[(52,-48.9),(80,-48.9),(80,-62),(52,-62)],WL-.92,sw=1)
marks['swimto']=[SX,80.];bl=[(80,-62),(80,-8),(62,-8),(62,49)]
for a,b in zip(bl,bl[1:]):   # the line of floats: here ends the swimming
    a,b=np.array(a,float),np.array(b,float);n=int(np.linalg.norm(b-a)/2.4);t=(b-a)/np.linalg.norm(b-a)
    for i in range(n+1): p=a+(b-a)*i/n;g.lathe('plain',p[0],WL-.14,p[1],[(.001,0),(.17,.06),(.22,.17),(.17,.28),(.001,.34)],10,['#f2641c','#f7f7f2'][i%2])
    for i in range(int(np.linalg.norm(b-a)/7)): p=a+(b-a)*(i*7)/np.linalg.norm(b-a);q=a+(b-a)*min(1,((i+1)*7)/np.linalg.norm(b-a));g.bar('plain',(p[0],WL+.02,p[1]),(q[0],WL+.02,q[1]),.04,.04,'#f2c21c')
B(43,50.3,22,.5,0,-9,-1.2);B(24,-36.7,3.,.4,0,-9,-1.2)
# ================= things on the sand
def umbrella(x,z,c,ry=0):
    y=float(hh(x,z));g.lathe('plain',x,y-.3,z,[(.03,0),(.03,2.5)],7,WH)
    for i in range(12): a,b=2*pi*i/12,2*pi*(i+1)/12;P=lambda t,rr,h:(x+rr*cos(t),y+h,z+rr*sin(t));cc=c if i%2 else WH;q=[P(b,1.45,1.78),P(a,1.45,1.78),P(a,.75,2.12),P(b,.75,2.12)];g.quad('plain',*q,cc,sub=9);g.quad('plain',*q[::-1],cc,sub=9);t=[P(b,.75,2.12),P(a,.75,2.12),P(0,.0,2.28)];g.tri('plain',*t,cc);g.tri('plain',*t[::-1],cc);q=[P(b,1.45,1.62),P(a,1.45,1.62),P(a,1.45,1.78),P(b,1.45,1.78)];g.quad('plain',*q,cc,sub=9);g.quad('plain',*q[::-1],cc,sub=9)
    C((x,z,.12,y-1,y+2))
    for k in(-1,1):
        with g.push(x+cos(ry)*1.3*k,y+.03,z+sin(ry)*1.3*k,ry): g.box('plain',0,0,0,.8,.03,1.75,c,sub=2);[g.box('plain',0,.031,v,.8,.003,.14,WH,sub=9) for v in(-.6,-.2,.2,.6)]
for i,(z,d,c) in enumerate(((43,5.4,'#e8402a'),(35.5,6.4,'#2f7fd0'),(28,5.2,'#f2b428'),(11,6.0,'#e8402a'),(3.4,5.0,'#1fa39a'),(-4.6,6.2,'#2f7fd0'),(-25.6,5.4,'#f2b428'))): umbrella(E0(z)+d,z,c,.3*i)
def chair(x,z):   # the lifeguard sees everything from here
    y=float(hh(x,z))
    with g.push(x,y,z,pi/2):
        for a in(-.7,.7):
            for b in(-.7,.7): g.bar('plain',(a*1.35,-.4,b*1.35),(a*.8,2.3,b*.8),.14,.14,WH)
        for k in range(6): h=.15+k*.38;w=.95-.05*k;g.box('plain',0,h,1.02-.075*k*1.3,1.5*w,.09,.12,WH,sub=9)
        g.box('plain',0,2.25,0,1.6,.10,1.6,WH,sub=2);g.box('plain',0,2.35,-.15,1.0,.5,.7,'#e8402a',sub=2);g.box('plain',0,2.8,-.5,1.0,.75,.1,'#e8402a',sub=2);[g.box('plain',s*.55,2.7,-.1,.10,.08,.8,WH,sub=9) for s in(-1,1)];[g.bar('plain',(s*.75,2.3,-.7),(s*.75,4.3,-.7),.09,.09,WH) for s in(-1,1)];g.quad('plain',(-1.,4.25,.8),(1.,4.25,.8),(1.,4.55,-.9),(-1.,4.55,-.9),'#e8402a',sub=1);g.quad('plain',(-1.,4.55,-.9),(1.,4.55,-.9),(1.,4.25,.8),(-1.,4.25,.8),'#e8402a',sub=1)
        g.tube('plain',[(.95+.30*cos(t),1.3+.30*sin(t),.55) for t in np.linspace(0,2*pi,17)],.075,7,'#f2641c')
    g.lathe('metal',x+.2,y-.3,z+2.4,[(.04,0),(.035,4.2)],7,'#c8ced2')
    for k,c in((0,'#f2c21c'),(1,'#e8402a')):
        q=[(x+.2,y+2.9+k*.45,z+2.4),(x+.2,y+2.9+k*.45,z+3.6),(x+.2,y+3.35+k*.45,z+3.6),(x+.2,y+3.35+k*.45,z+2.4)];g.quad('plain',*q,c,sub=.4);g.quad('plain',*q[::-1],c,sub=.4)
    B(x,z,1.,1.,0,y-1,y+4)
chair(E0(-11)+8.6,-11.);marks['guard']=[E0(-11)+8.6,float(hh(E0(-11)+8.6,-11)),-9]
def castle(x,z,k=1.):
    y=float(hh(x,z))
    with g.push(x,y-.05,z,.4,k):
        g.box('sand',0,0,0,1.5,.35,1.5,'#f0d29a',sub=.5)
        for a,b in((-.7,-.7),(.7,-.7),(.7,.7),(-.7,.7),(0,0)): h=.75 if a else 1.15;g.lathe('sand',a,0,b,[(.24,0),(.20,h),(.23,h),(.23,h+.10),(.001,h+.10)],12,'#f0d29a');g.lathe('sand',a,h+.1,b,[(.17,0),(.001,.32)],12,'#e6c487');[g.box('sand',a+.19*cos(t),h+.1,b+.19*sin(t),.07,.08,.07,'#f0d29a',sub=9) for t in np.linspace(0,2*pi,7)[:-1]]
        g.bar('plain',(0,1.5,0),(0,1.95,0),.015,.015,WH);g.tri('plain',(0,1.95,0),(0,1.75,0),(.25,1.85,0),'#e8402a');g.tri('plain',(0,1.75,0),(0,1.95,0),(.25,1.85,0),'#e8402a')
    g.lathe('plain',x+1.3*k,y,z+.6*k,[(.11,0),(.16,.24),(.17,.24),(.001,.05)],12,'#2f7fd0');C((x,z,.95*k,y-1,y+1.2))
castle(E0(7)+8.4,7.);castle(E0(31)+9.4,31.5,.8)
for i in range(60): z=r.uniform(-32,48);d=r.uniform(3,14);x=E0(z)+d;y=float(hh(x,z));c=r.choice(['#fff4e2','#f3c9b4','#f6e2c0','#e6b9a0']);g.lathe('plain',x,y-.01,z,[(.07,0),(.05,.03),(.001,.045)],7,c)
# ================= the west side: houses in the south, then a wall full of flowers
for it in row(W0,64,30.5,-1,[7.6,8.4,6.8],[2,3,2],1,[0,1,0]): put(it,8.6,5)
for p in g.p:
    if p['m']=='shutter': p['C']=p['C']*lin(hexc('#8fb6ff'))/np.maximum(p['C'].mean(),1e-3)*.9
def gwall(za,zb,h=1.35):
    Z=np.linspace(za,zb,max(2,round(abs(za-zb)/3.4)+1))
    for i,(a,b) in enumerate(zip(Z,Z[1:])):
        A,B_=np.array([W0(a)-.3,0,a]),np.array([W0(b)-.3,0,b]);l=float(np.linalg.norm(B_-A));t=(B_-A)/l;m=(A+B_)/2;ry=float(np.arctan2(-t[2],t[0]))
        with g.push(m[0],0,m[2],ry): g.box('rough',0,-.5,0,l+.05,h+.5,.5,'#f3e2c0',skip='u',sub=1.1);g.box('stone',0,h,0,l+.05,.14,.66,'#f7ebd4',sub=1.2)
        B(float(m[0]),float(m[2]),l/2,.28,ry,-2,h+.1);g.box('stone',A[0],-.4,A[2],.74,h+.7,.74,LS,skip='u',sub=1.2);g.box('stone',A[0],h+.3,A[2],.88,.12,.88,'#f7ebd4',sub=2)
        with place((float(A[0])+.26,float(A[2])),(float(t[0]),float(t[2])),0) if 0 else g.push(A[0]+.3,0,A[2],ry): climber(g,[(.5,h+.2),(l*.4,h*.7),(l*.62,h*.35)],0,r,(4,4,5,10),70,1.0);climber(g,[(l*.6,h+.3),(l*.9,h*.8)],0,r,(4,5,10),40,.9)
gwall(29.6,6.4)
for i in range(74):
    z=r.uniform(6.6,29);w=r.uniform(.7,7.5);x=W0(z)-w;y=float(hh(x,z));s=r.uniform(.6,1.15);bush(g,x,y+s*.35,z,s,s*.62,s,r.choice([[4,4,5],[4,5],[10,2],[7,2],[10],[14,10],[4]]),int(24*s+6),r,(.36,.62))
for z,w,h in((26,3.4,7.4),(18.6,5.6,8.4),(10.2,3.2,7.),(33.6,-2,0)): h and palm(W0(z)-w,z,h,lean=.3)
for z in(24.4,15.2,8.): x=W0(z)+.55;bench(g,x,0,z,pi/2);B(x,z,.4,.9)
for z,w in((13,4.2),(22.4,2.2),(28,5.5)): agave(W0(z)-w,float(hh(W0(z)-w,z)),z,1.2)
# ================= the swimming centre: 46 m long, one big wave and a small one
SZ0,SZ1,XF,XB=4.,-42.,-15.4,-43.;LEN=SZ0-SZ1;DEP=XF-XB
from numpy import interp
_u=np.array([0,3,8,14,20,25,29,33,38,42,46.]);_h=np.array([4.3,5.6,9.0,11.4,9.8,6.9,5.7,6.5,8.0,7.3,5.0])
def wave(s):
    s=np.asarray(s,float);o=0
    for d in(-2.4,-1.6,-.8,0,.8,1.6,2.4): o=o+np.interp(np.clip(s+d,0,46),_u,_h)
    return o/7
def centre():
    # local: x runs along the front from south to north, z looks to the sea, y 0 is the floor
    with g.push(XF,CL,SZ0,ax=((0,0,-1),(0,1,0),(1,0,0))):
        L_,D=LEN,DEP;g.box('stone',L_/2,-CL-1.5,-D/2,L_+1.6,CL+1.5-.02,D+1.6,'#efdfc2',skip='ut',sub=1.3);g.quad('ptile',(0,.0,0),(L_,.0,0),(L_,.0,-D),(0,.0,-D),'#ffffff',uv=(0,0,L_/3,D/3),sub=1.4) if 0 else None
        # roof in bands: white, glass, white, glass, white
        n=46;S=np.linspace(-1.3,L_+1.3,n+1);bands=[(1.9,-3.6,0),(-3.6,-8.4,1),(-8.4,-11.6,0),(-11.6,-16.4,1),(-16.4,-D-1.2,0)];hh_=lambda s,z:float(wave(np.clip(s,0,L_)))-.035*(-z if z<0 else 0)
        for i in range(n):
            a,b=S[i],S[i+1]
            for z0,z1,gl in bands:
                q=[(a,hh_(a,z0),z0),(b,hh_(b,z0),z0),(b,hh_(b,z1),z1),(a,hh_(a,z1),z1)]
                if gl: g.quad('glass',*q,sub=9);i%2==0 and g.bar('plain',q[0],q[3],.09,.12,WH)
                else: g.quad('plain',*[(p[0],p[1]+.34,p[2]) for p in q],WH,sub=1.9);g.quad('plain',*[(p[0],p[1]-.05,p[2]) for p in q[::-1]],'#eef1f2',sub=2.4);i%2==0 and g.bar('plain',(a,hh_(a,z0)+.36,z0),(a,hh_(a,z1)+.36,z1),.05,.05,'#d4dade')
            for z0,z1,gl in bands:
                if not gl:
                    for z,s_ in((z0,1),(z1,-1)):
                        q=[(a,hh_(a,z)-.05,z),(b,hh_(b,z)-.05,z),(b,hh_(b,z)+.34,z),(a,hh_(a,z)+.34,z)];g.quad('plain',*(q if s_>0 else [q[1],q[0],q[3],q[2]]),WH,sub=2)
            g.bar('plain',(a,hh_(a,1.9)+.02,1.9),(b,hh_(b,1.9)+.02,1.9),.5,1.0,WH);g.bar('plain',(a,hh_(a,-D-1.2)+.1,-D-1.2),(b,hh_(b,-D-1.2)+.1,-D-1.2),.4,.7,WH)
            for z in(-6.,-14.): i%1==0 and g.bar('plain',(a,hh_(a,z)+.02,z),(b,hh_(b,z)+.02,z),.08,.10,WH)
        for s,x in((-1,S[0]),(1,S[-1])): 
            for z0,z1,gl in bands: g.bar('plain',(x,hh_(x,z0)+.1,z0),(x,hh_(x,z1)+.1,z1),.4,.62,WH)
        # frames inside: white ribs along the depth
        for s in np.linspace(3,L_-3,9): P=[(s,hh_(s,z)-.28,z) for z in np.linspace(1.2,-D+.2,8)];[g.bar('plain',p,q,.22,.42,WH) for p,q in zip(P,P[1:])]
        # glass walls with columns
        E1,E2=27.4,33.4
        for z,sg in((0,1),(-D,-1)):
            m=23
            for i in range(m):
                a,b=L_*i/m,L_*(i+1)/m;door=sg>0 and a>=E1-.1 and b<=E2+.1;y0=3.2 if door else 0
                g.quad('glass',(a,y0,z),(b,y0,z),(b,hh_(b,z)-.05,z),(a,hh_(a,z)-.05,z),sub=4);x=a;(sg>0 and E1+.2<x<E2-.2) and g.box('plain',x,3.2,z,.10,hh_(x,z)-3.2,.16,WH,sub=3) or g.box('plain',x,0,z,.10,hh_(x,z),.16,WH,sub=3)
            g.box('plain',L_,0,z,.10,hh_(L_,z),.16,WH,sub=3)
            for y in(3.2,6.4,9.):
                xs_=[x for x in np.linspace(0,L_,93) if hh_(x,z)>y+.1]
                if xs_: 
                    seg=[xs_[0]];
                    for p,q in zip(xs_,xs_[1:]):
                        if q-p>.7: g.box('plain',(seg[0]+p)/2,y,z,p-seg[0],.09,.14,WH,sub=3);seg=[q]
                    g.box('plain',(seg[0]+xs_[-1])/2,y,z,xs_[-1]-seg[0],.09,.14,WH,sub=3)
            g.box('stone',L_/2 if sg<0 else E1/2,-.1,z,L_ if sg<0 else E1,.55,.5,LS,sub=1.4);sg>0 and g.box('stone',(E2+L_)/2,-.1,z,L_-E2,.55,.5,LS,sub=1.4)
        for x,sg in((0,-1),(L_,1)):
            m=13
            for i in range(m): a,b=-D*i/m,-D*(i+1)/m;g.quad('glass',(x,0,a),(x,0,b),(x,hh_(x,b),b),(x,hh_(x,a),a),sub=4);g.box('plain',x,0,a,.16,hh_(x,a),.10,WH,sub=3)
            g.box('plain',x,3.2,-D/2,.14,.09,D,WH,sub=3);g.box('stone',x,-.1,-D/2,.5,.55,D,LS,sub=1.4)
        for s in(1.2,8.6,17,25.6,34.6,41,L_-1.2):   # columns that open like branches
            h=hh_(s,1.);g.lathe('plain',s,0,1.05,[(.26,0),(.22,h-.4)],12,WH)
            for t in(-1,1): 
                if 0<s+t*2<L_: g.tube('plain',[(s,h*.62,1.05),(s+t*.7,h*.84,1.05),(s+t*2.,hh_(s+t*2.,1.)-.3,1.05)],[.15,.13,.10],8,WH)
            B(XF+1.05,SZ0-s,.28,.28,0,CL-1,CL+12)
        g.quad('glass',(E1-.8,3.55,3.4),(E2+.8,3.55,3.4),(E2+.8,3.7,.1),(E1-.8,3.7,.1),sub=9);g.quad('glass',(E2+.8,3.52,3.4),(E1-.8,3.52,3.4),(E1-.8,3.67,.1),(E2+.8,3.67,.1),sub=9);g.box('plain',(E1+E2)/2,3.42,3.4,E2-E1+1.8,.16,.14,WH,sub=3);[g.lathe('plain',x,0,3.2,[(.09,0),(.09,3.45)],9,WH) for x in(E1-.6,E2+.6)];[g.bar('plain',(x,3.5,3.4),(x,3.65,.1),.08,.12,WH) for x in np.linspace(E1-.7,E2+.7,6)]
        for x in(E1,E2): g.box('plain',x,0,.02,.16,3.2,.2,BLU,sub=3)
        g.box('plain',(E1+E2)/2,3.12,.02,E2-E1,.16,.2,BLU,sub=3)
        # the pool: 25 m, six lanes; a warm small one for beginners
        def pool(x0,x1,z0,z1,dep,lanes):
            c=[(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
            for (a,b),(c_,d) in zip(c,c[1:]+c[:1]): p,q=(a,b),(c_,d);w=math.dist(p,q);g.quad('ptile',(q[0],-dep,q[1]),(p[0],-dep,p[1]),(p[0],0,p[1]),(q[0],0,q[1]),'#a8dcf0',uv=(0,0,w/3,dep/3),sub=1.4)
            g.quad('ptile',(x0,-dep,z0),(x1,-dep,z0),(x1,-dep,z1),(x0,-dep,z1),'#a8dcf0',uv=(0,0,(x1-x0)/3,(z0-z1)/3),sub=1.4);w=(z0-z1)/max(1,lanes)
            for i in range(lanes): z=z1+w*(i+.5);g.quad('plain',(x0+1.6,-dep+.01,z+.13),(x1-1.6,-dep+.01,z+.13),(x1-1.6,-dep+.01,z-.13),(x0+1.6,-dep+.01,z-.13),'#12305c',sub=2);[g.quad('plain',(x-.13,-dep+.012,z+.5),(x+.13,-dep+.012,z+.5),(x+.13,-dep+.012,z-.5),(x-.13,-dep+.012,z-.5),'#12305c',sub=2) for x in(x0+1.6,x1-1.6)]
            for i in range(1,lanes):
                z=z1+w*i;m=int((x1-x0)/.62)
                for k in range(m): x=x0+(k+.5)*(x1-x0)/m;e=min(x-x0,x1-x);g.lathe('plain',x,-.24,z,[(.001,0),(.075,.02),(.075,.12),(.001,.14)],6,'#e8402a' if e<5 else ('#f2c21c' if i%2 else '#2f7fd0') if k%2 else WH)
            for (a,b),(c_,d) in zip(c,c[1:]+c[:1]): g.bar('plain',(a,.02,b),(c_,.02,d),.36,.06,'#d9eef6')
        P1=(5.,30.,-6.,-21.);P2=(34.5,43.,-8.,-18.5);pool(*P1,1.7,6);pool(*P2,1.15,0);marks['pools']=[[XF+z1,SZ0-x1,XF+z0,SZ0-x0,CL-.13] for x0,x1,z0,z1 in(P1,P2)]
        def deck(x0,x1,z0,z1): 
            if x1-x0>.05 and z0-z1>.05: g.quad('ptile',(x0,0,z0),(x1,0,z0),(x1,0,z1),(x0,0,z1),'#fff6e4',uv=(x0/3,z1/3,x1/3,z0/3),sub=1.3);g.p[-1]['k']=2;floor('flat',[(XF+z0,SZ0-x0),(XF+z0,SZ0-x1),(XF+z1,SZ0-x1),(XF+z1,SZ0-x0)],CL)
        deck(0,L_,0,-6.);deck(0,L_,-21.,-D);deck(0,5.,-6.,-21.);deck(30.,34.5,-6.,-21.);deck(43.,L_,-6.,-21.);deck(34.5,43.,-6.,-8.);deck(34.5,43.,-18.5,-21.)
        for x0,x1,z0,z1 in(P1,P2): floor('flat',[(XF+z0,SZ0-x0),(XF+z0,SZ0-x1),(XF+z1,SZ0-x1),(XF+z1,SZ0-x0)],CL-.13-.92,sw=1)
        w=2.5
        for i in range(6):   # starting blocks
            z=-21+w*(i+.5);g.box('plain',4.3,0,z,.62,.55,.62,'#17375f',sub=2);g.quad('plain',(3.98,.56,z+.33),(4.66,.70,z+.33),(4.66,.70,z-.33),(3.98,.56,z-.33),'#f2f6f8',sub=2) if 0 else g.box('plain',4.32,.55,z,.72,.08,.66,'#f2f6f8',sub=2);g.box('plain',4.0,.6,z,.06,.35,.5,'#e8402a',sub=9);B(XF+z,SZ0-4.3,.32,.32,0,CL-1,CL+.62)
        marks['blocks']=[[XF-21+w*(i+.5),CL,SZ0-3.3] for i in range(6)]
        for x,z in((12,-6.),(23,-6.),(12,-21.),(23,-21.)): s=1 if z>-10 else -1;[g.tube('metal',[(x+t*.26,-.9,z-s*.12),(x+t*.26,.5,z-s*.12),(x+t*.26,.78,z+s*.1),(x+t*.26,.62,z+s*.42),(x+t*.26,.0,z+s*.46)],.03,6,'#d8dee2') for t in(-1,1)];[g.bar('metal',(x-.26,-.2-k*.28,z-s*.12),(x+.26,-.2-k*.28,z-s*.12),.05,.05,'#d8dee2') for k in range(3)]
        for x in np.linspace(3,L_-3,9): g.box('wood',x,.42,-D+1.7,3.2,.08,.5,'#d9a868',sub=1.4);[g.box('plain',x+s*1.3,0,-D+1.7,.1,.42,.44,WH,sub=9) for s in(-1,1)];B(XF-D+1.7,SZ0-x,.3,1.6,0,CL-1,CL+.5)
        for x in(8,17,26,38):
            for z in(-9.8,-18.): h=hh_(x,z)-1.5;g.box('lamp',x,h,z,1.4,.08,.4,'#ffffff',sub=9);[g.bar('metal',(x+t*.6,h,z),(x+t*.6,h+1.2,z),.02,.02,DK) for t in(-1,1)]
        for i,(x,c) in enumerate(((1.6,'#e8402a'),(1.6,'#f2b428'),(1.6,'#2f7fd0'))): g.box('plain',x,0,-3.0-i*.7,1.1,.4+.0,.5,c,sub=2)
        g.box('plain',44.4,0,-3.4,2.,2.6,3.,'#e9f2f6',sub=2);g.quad('lwin',(43.38,.9,-2.2),(43.38,.9,-4.6),(43.38,2.1,-4.6),(43.38,2.1,-2.2)[::1],uv=(.27,.69,.48,.82),sub=2) if 0 else None;B(XF-3.4,SZ0-44.4,1.5,1.,0,CL-1,CL+4)
    m=(SZ0+SZ1)/2;z1,z2=SZ0-27.4,SZ0-33.4;B(XF,(SZ0+z1)/2,.22,(SZ0-z1)/2,0,-2,CL+12);B(XF,(z2+SZ1)/2,.22,(z2-SZ1)/2,0,-2,CL+12);B(XB,m,.22,LEN/2,0,-2,CL+12);B((XF+XB)/2,SZ0,DEP/2,.22,0,-2,CL+12);B((XF+XB)/2,SZ1,DEP/2,.22,0,-2,CL+12)
centre();DZ0,DZ1=SZ0-24.4,SZ0-36.4;zm=(DZ0+DZ1)/2;marks['centre']=[XF+2.6,CL,zm]
TX=-9.9;g.quad('slabs',(XF-.0,CL-.004,SZ0+.8),(TX,CL-.004,SZ0+.8),(TX,CL-.004,SZ1-.8),(XF,CL-.004,SZ1-.8),'#ecd9ba',sub=1.);g.p[-1]['k']=2;floor('flat',[(XF-.4,SZ0+.8),(TX,SZ0+.8),(TX,SZ1-.8),(XF-.4,SZ1-.8)],CL)
def Xs(z): return min(TX+.0,W0(z)-4.6)
for i in range(12): g.box('stone',TX+i*.36+.18,-.6,zm,.37,CL+.6-.2*(i+1)+.0,DZ0-DZ1,LS,skip='u',sub=1.1)
floor('rampx',[(TX-.3,DZ0),(TX+12*.36+.1,DZ0),(TX+12*.36+.1,DZ1),(TX-.3,DZ1)],0,x0=TX,x1=TX+12*.36,y0=CL,y1=0)
g.quad('slabs',(TX+4.2,-.006,DZ0+1.5),(W0(zm)+3,-.006,DZ0+1.5),(W0(zm)+3,-.006,DZ1-2),(TX+4.2,-.006,DZ1-2),'#ecd9ba',sub=1.);g.p[-1]['k']=2;floor('flat',[(TX+4.,DZ0),(W0(zm)+4,DZ0),(W0(zm)+4,DZ1),(TX+4.,DZ1)],0)
for z in(DZ0+.4,DZ1-.4): g.box('stone',TX+2.2,-.6,z,4.9,CL+1.3,.8,LS,skip='u',sub=1.2);g.box('stone',TX+2.2,CL+.7,z,5.1,.16,1.,'#f7ebd4',sub=1.2);urn(TX+4.2,CL+.86,z,1.1,int(z)%6);urn(TX+.3,CL+.86,z,1.1,int(z)%5);B(TX+2.2,z,2.5,.45,0,-1,CL+1.2);rail(g,[(TX,CL,zm+(z-zm)*.33),(TX+4.3,0,zm+(z-zm)*.33)],.95,.3);B(TX+2.2,zm+(z-zm)*.33,2.2,.06,0,-1,CL+1)
for za,zb in((SZ0+.8,DZ0+.8),(DZ1-.8,SZ1-.8)):
    n=max(1,round((za-zb)/4.4));Z=np.linspace(za,zb,n+1);balus([(TX-.25,z) for z in Z],y=CL,h=.95,deep=-CL-.8,pots=1)
    for i in range(int((za-zb)*2.4)):   # flowers fall over the wall down to the walk
        z=r.uniform(zb+.4,za-.4);x=TX+r.uniform(.5,max(1.,W0(z)-TX-.9));y=max(float(hh(x,z)),.0);s=r.uniform(.55,1.1);x<W0(z)-.6 and bush(g,x,y+s*.35,z,s,s*.62,s,r.choice([[4,4,5],[4,5],[10,2],[7,2],[4],[8,2]]),int(24*s+6),r,(.36,.62))
    climber(g,[(0,0),(1,1)],0,r,(4,),4,.3) if 0 else None
gwall(5.8,DZ0+1.2,.9)
for z,w,h in((-1.5,2.6,7.6),(-12.5,2.2,8.2),(-34.6,1.4,7.4)): palm(W0(z)-w,z,h,lean=-.6)
for z in(1.,-8.): x=W0(z)+.55;bench(g,x,0,z,pi/2);B(x,z,.4,.9)
for z,x in((SZ0+3.4,-20),(SZ1-3.6,-18),(SZ1-3.4,-30),(SZ0+4,-34)): palm(x,z,r.uniform(7,9))
BOX=[(XB+.3,XF-.2,CL-2.,CL+12,SZ1+.2,SZ0-.2,(.32,.36,.40))]
# ================= the place in front of the pier: two small beach houses, the way up
def hut(x,z,c):
    with g.push(x,0,z,pi):   # the door looks to the north, windows to the sea
        W,D=4.2,3.6;top=lambda q:2.5+(W/2-abs(q))*.75
        for ry,L_,gb in((0,W,1),(pi/2,D,0),(pi,W,1),(-pi/2,D,0)):
            with g.push(0,0,0,ry):
                z0=D/2 if gb else W/2;n=int(L_/.3)
                for i in range(n): a=-L_/2+i*L_/n;b=a+L_/n;ta,tb=(top(a),top(b)) if gb else(2.5,2.5);g.quad('plain',(a,.2,z0),(b,.2,z0),(b,tb,z0),(a,ta,z0),WH,sub=2);g.box('plain',a,.2,z0+.01,.03,ta-.2,.02,'#d6dce0',skip='b',sub=9)
                g.box('stone',0,-.1,z0-.1,L_+.1,.32,.3,LS,sub=2)
                if ry==0: g.box('plain',0,.2,z0+.03,1.1,2.05,.08,BLU,sub=2);g.box('plain',.36,1.1,z0+.09,.06,.14,.05,'#e8c050',sub=9)
                else:
                    g.quad('window',(-.5,1.0,z0+.03),(.5,1.0,z0+.03),(.5,2.0,z0+.03),(-.5,2.0,z0+.03),uv=(0,0,1,1),sub=1);[g.box('plain',s*.75,.95,z0+.04,.46,1.1,.07,BLU,sub=2) for s in(-1,1)];g.box('plain',0,.88,z0+.08,1.3,.1,.18,WH,sub=9);bush(g,0,1.02,z0+.18,.5,.14,.12,[4,4],10,r,(.2,.3))
        for s in(-1,1): q=[(s*(W/2+.35),2.5-.26,D/2+.35),(s*(W/2+.35),2.5-.26,-D/2-.35),(0,2.5+W/2*.75+.02,-D/2-.35),(0,2.5+W/2*.75+.02,D/2+.35)];g.quad('roof',*(q if s>0 else [q[1],q[0],q[3],q[2]]),c,sub=1.2);g.quad('plain',*[(p[0],p[1]-.1,p[2]) for p in(q[::-1] if s>0 else [q[1],q[0],q[3],q[2]][::-1])],WH,sub=2);[g.bar('plain',q[k],q[j],.10,.2,WH) for k,j in((0,3),(1,2))]
    B(x,z,2.15,1.85,0,-1,5)
hut(13.4,-41.6,'#ffffff');hut(18.4,-41.6,'#ffffff')
for x in(9.6,): urn(x,0,-41,1.3,1);C((x,-41,.4,-1,1))
balus([(PX1+.3,-38.9),(PX1+.3,-44.4)],pots=0,deep=-4.5);balus([(PX1+.3,-49.6),(PX1+.3,-57.2)],pots=0,deep=-4.5);balus([(PX1+.3,-57.2),(12,-57.2),(6.4,-57.2)],pots=1,deep=-1.,wall=1)
gb=[(PX0,-44.),(PX0,-57.)];g.box('rough',PX0-.3,-1,-50,.6,3.2,13.6,'#f3e2c0',skip='u',sub=1.2);g.box('stone',PX0-.3,2.2,-50,.8,.14,13.8,'#f7ebd4',sub=1.2);B(PX0-.3,-50,.35,7,0,-2,3);climber(g,[(0,0),(0,1)],0,r,(4,),1,.1)
for i in range(16): z=-44+r.uniform(-13,0);x=PX0+r.uniform(.4,1.);bush(g,x,.35,z,.7,.42,.7,r.choice([[4,5],[4],[10,2]]),18,r,(.34,.55))
B(PX0+.9,-50.5,.6,6.6,0,-1,.9);g.box('stone',PX0+1.7,-.2,-50.5,.2,.4,13.2,LS,sub=2)
# the way up to the view
n=30;ux=1.2;zt=-57.4-n*.36
for i in range(n): g.box('stone',ux,-1.4+.2*i,-57.4-i*.36-.18,5.,1.4+.2,.37,'#efdfc2',skip='ub',sub=1.1)
floor('ramp',[(ux-2.4,-57.0),(ux+2.4,-57.0),(ux+2.4,zt),(ux-2.4,zt)],0,z0=-57.4,z1=zt,y0=0,y1=6.)
for s in(-1,1): x=ux+s*2.75;g.quad('rough',*([(x,-1,-57.2),(x,-1,zt),(x,6.9,zt),(x,.9,-57.2)] if s>0 else [(x,-1,zt),(x,-1,-57.2),(x,.9,-57.2),(x,6.9,zt)]),'#f3e2c0',sub=1.2);x2=x-s*.4;g.quad('rough',*([(x2,-1,-57.2),(x2,-1,zt),(x2,6.9,zt),(x2,.9,-57.2)] if s<0 else [(x2,-1,zt),(x2,-1,-57.2),(x2,.9,-57.2),(x2,6.9,zt)]),'#f3e2c0',sub=1.2);g.bar('stone',(x-s*.2,.96,-57.2),(x-s*.2,6.96,zt),.56,.16,'#f7ebd4');B(x-s*.2,(zt-57.4)/2,.22,(-57.2-zt)/2,0,-2,8)
VX0,VX1,VZ1=-8.,14.,zt-12.
g.quad('slabs',(VX0,5.996,zt),(VX1,5.996,zt),(VX1,5.996,VZ1),(VX0,5.996,VZ1),'#ecd9ba',sub=.9);g.p[-1]['k']=2;floor('flat',[(VX0,zt+.1),(VX1,zt+.1),(VX1,VZ1),(VX0,VZ1)],6.);g.box('rough',(VX0+VX1)/2,-3,(zt+VZ1)/2,VX1-VX0,8.9,zt-VZ1,'#f3e2c0',skip='t',sub=1.5)
balus([(ux+2.9,zt-.1),(9,zt-.1),(VX1-.2,zt-.1)],y=6.,deep=-1.);balus([(VX0+.2,zt-.1),(ux-2.9,zt-.1)],y=6.,deep=-1.);balus([(VX1-.1,zt-.1),(VX1-.1,zt-6),(VX1-.1,VZ1+.1)],y=6.,deep=-1.);balus([(VX0+.1,zt-.1),(VX0+.1,zt-6),(VX0+.1,VZ1+.1)],y=6.,deep=-1.)
for it in ((VX0,VZ1),): 
    with g.push(VX0+1.,6.,VZ1+.2): h_=house(g,9.,7.,2,'plaster','#fbf3e2',1,seed=7,aw='#2f6fc0',base=3.4,shut='#ffffff',bal=1);
    B(VX0+5.5,VZ1-3.3,4.6,3.6,0,0,20)
g.box('rough',VX1-4.,3,VZ1-.2,8.2,4.,.5,'#f3e2c0',sub=1.2);B(VX1-4.,VZ1-.2,4.2,.3,0,3,8)
bench(g,10.4,6.,zt-2.,pi);B(10.4,zt-2.,.9,.4,0,5,7);palm(11.8,VZ1+2.4,7.2,6.,lean=2.);urn(-5,6.,zt-1.6,1.2,0);marks['view']=[8,6.,zt-4]
for x,z in((-3.,-52),(7.5,-54.6)): bed(x,z,3,3);palm(x,z,8.4,.3)
for x,z,a in((-8,-41.2,0),(16.6,-55.4,pi)): bench(g,x,0,z,a);B(x,z,.9,.4)
# ================= the pier with the round roof and the slides
GX,GZ,GR=60.,-47.,8.6;PW=2.3
def xrail(a,b,y=0.,coll=1):   # white rail with crosses
    a,b=np.array([a[0],y,a[1]],float),np.array([b[0],y,b[1]],float);l=float(np.linalg.norm(b-a));n=max(1,round(l/2.1));up=np.array([0,1,0.])
    for i in range(n+1): p=a+(b-a)*i/n;g.box('plain',p[0],y,p[2],.15,1.05,.15,WH,sub=9)
    g.bar('wood',a+up*1.08,b+up*1.08,.2,.09,'#b9854c')
    for v in(.9,.18): g.bar('plain',a+up*v,b+up*v,.07,.08,WH)
    for i in range(n): p,q=a+(b-a)*i/n,a+(b-a)*(i+1)/n;g.bar('plain',p+up*.2,q+up*.88,.05,.06,WH);g.bar('plain',p+up*.88,q+up*.2,.05,.06,WH)
    if coll: m=(a+b)/2;t=(b-a)/l;B(float(m[0]),float(m[2]),l/2,.12,float(np.arctan2(-t[2],t[0])),y-1.4,y+1.1)
x0,x1=PX1-.2,GX-GR+.6;n=int((x1-x0)/.32)
for i in range(n): x=x0+(i+.5)*(x1-x0)/n;g.box('wood',x,-.10,GZ,(x1-x0)/n-.02,.12,2*PW,['#b98a58','#a97a48','#c49866'][(i*7)%3],sub=1.2)
floor('flat',[(x0-.6,GZ+PW),(x1+.4,GZ+PW),(x1+.4,GZ-PW),(x0-.6,GZ-PW)],.02);[g.bar('wood',(x0,-.34,GZ+s),(x1,-.34,GZ+s),.24,.34,'#8a6238') for s in(-2,0,2)]
xrail((x0,GZ+PW-.05),(x1-.0,GZ+PW-.05));xrail((x0,GZ-PW+.05),(x1-.0,GZ-PW+.05));g.box('wood',PX1,-.3,GZ,.6,.32,5.,'#8a6238')
def pile(x,z,top=-.3): g.lathe('wood',x,-9,z,[(.24,0),(.22,9+top)],9,'#94713f');g.lathe('moss',x,WL-.8,z,[(.245,0),(.245,1.15)],9,'#9aa878')
for x in np.arange(x0+2.5,x1,4.2):
    for s in(-1.9,1.9): pile(x,GZ+s)
    g.bar('wood',(x,-.7,GZ-1.9),(x,-2.5,GZ+1.9),.12,.2,'#8a6238');g.bar('wood',(x,-.7,GZ+1.9),(x,-2.5,GZ-1.9),.12,.2,'#8a6238')
A=np.linspace(0,2*pi,33);P=[(GX,.0,GZ)]
for i in range(int(2*GR/.32)):   # round deck out of straight boards
    z=GZ-GR+(i+.5)*.32;w=math.sqrt(max(.01,GR**2-(z-GZ)**2));g.box('wood',GX,-.10,z,2*w,.12,.30,['#b98a58','#a97a48','#c49866'][(i*7)%3],sub=1.2)
floor('flat',[(GX+GR*cos(a),GZ+GR*sin(a)) for a in A[:-1]],.02);gaps=[(pi,.30),(pi/2-.36,.16),(pi/2+.36,.16),(-pi/2,.22)];SLA=[pi/2-.36,pi/2+.36]
for a,b in zip(A,A[1:]):
    m=(a+b)/2;p,q=(GX+GR*cos(a),GZ+GR*sin(a)),(GX+GR*cos(b),GZ+GR*sin(b));g.bar('wood',(p[0],-.26,p[1]),(q[0],-.26,q[1]),.16,.42,'#8a6238')
    if any(abs((m-c+pi)%(2*pi)-pi)<w for c,w in gaps): continue
    xrail(p,q)
for a in np.linspace(0,2*pi,13)[:-1]: pile(GX+(GR-.5)*cos(a+.13),GZ+(GR-.5)*sin(a+.13));pile(GX+4.4*cos(a),GZ+4.4*sin(a)) if int(a*2)%2 else None;b=a+pi/6;[g.bar('wood',(GX+(GR-.5)*cos(u+.13),-.7,GZ+(GR-.5)*sin(u+.13)),(GX+(GR-.5)*cos(v+.13),-2.5,GZ+(GR-.5)*sin(v+.13)),.12,.2,'#8a6238') for u,v in((a,b),(b,a))]
for i in range(8):   # the round roof on white posts
    a=2*pi*(i+.5)/8;x,z=GX+5.6*cos(a),GZ+5.6*sin(a);g.box('plain',x,0,z,.42,.9,.42,WH,sub=2);g.lathe('plain',x,.9,z,[(.13,0),(.12,2.6)],10,WH);g.box('plain',x,3.4,z,.34,.14,.34,WH,sub=9);C((x,z,.28,-1,4));b=2*pi*(i+1.5)/8;q=(GX+5.6*cos(b),GZ+5.6*sin(b));g.bar('plain',(x,3.72,z),(q[0],3.72,q[1]),.22,.36,WH)
    for s,(ex,ez) in((1,q),(-1,(GX+5.6*cos(a-2*pi/8),GZ+5.6*sin(a-2*pi/8)))): d=np.array([ex-x,ez-z]);d/=np.linalg.norm(d);g.tube('plain',[(x,2.6,z),(x+d[0]*.35,3.15,z+d[1]*.35),(x+d[0]*1.1,3.5,z+d[1]*1.1)],.07,6,WH)
n=40;A=np.linspace(0,2*pi,n+1)
for i in range(n):
    a,b=A[i],A[i+1];u=(i%4)*.25;P=lambda t,rr,y:(GX+rr*cos(t),y,GZ+rr*sin(t))
    for (r0,y0),(r1,y1),v0,v1 in(((6.9,3.6),(3.6,5.0),0,1.5),((3.6,5.0),(.35,6.9),1.5,3.)): g.quad('bmetal',P(b,r0,y0),P(a,r0,y0),P(a,r1,y1),P(b,r1,y1),uv=(u+.125,v0,u+.375,v1),sub=1.6);g.quad('plain',P(a,r0,y0-.07),P(b,r0,y0-.07),P(b,r1,y1-.07),P(a,r1,y1-.07),'#eef2f4',sub=1.8)
    g.bar('plain',P(a,6.9,3.58),P(b,6.9,3.58),.10,.2,WH)
g.lathe('plain',GX,6.8,GZ,[(.40,0),(.34,.2),(.16,.3),(.16,.42),(.42,.62),(.52,.92),(.42,1.22),(.001,1.42)],16,WH);[g.lathe('lamp',GX+3.6*cos(a),4.3,GZ+3.6*sin(a),[(.001,0),(.14,.04),(.14,.14),(.001,.2)],8,'#ffe6b0') for a in np.linspace(0,2*pi,7)[:-1]]
for a in(.9,2.6,-2.3): x,z=GX+3.6*cos(a),GZ+3.6*sin(a);bench(g,x,.02,z,-a-pi/2);C((x,z,.6,-1,1))
marks['slides']=[]
for k,a in enumerate(SLA):   # two slides that swing into the sea
    sx,sz=GX+(GR-.2)*cos(a),GZ+(GR-.2)*sin(a);sd=1 if k==0 else -1
    pts=[];N_=30
    for i in range(N_+1): t=i/N_;pts.append((sx+(cos(a)*1.8+sd*2.2)*t+sd*1.5*math.sin(t*pi*1.7),.55*(1-t)**.0+(-3.0-.45)*(t**1.0*.72+.28*(t-math.sin(2*pi*t)/2/pi))+0.,sz+11.*t))
    pts=np.array(pts);T_=np.gradient(pts,axis=0);T_/=np.linalg.norm(T_,axis=1,keepdims=True);S_=np.stack([-T_[:,2],0*T_[:,0],T_[:,0]],1);S_/=np.linalg.norm(S_,axis=1,keepdims=True);pr=[(-.62,.42),(-.56,.10),(-.34,-.04),(0,-.08),(.34,-.04),(.56,.10),(.62,.42)]
    for inn in(1,0):
        Q=np.stack([pts+S_*(p[0]*(1.0 if inn else 1.08))+np.array([0,p[1]-(0 if inn else .07),0]) for p in pr],1);N=np.cross(np.gradient(Q,axis=0),np.gradient(Q,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[:,3:4,1:2]+1e-9);N=N if inn else -N;m=7;i=(np.arange(N_)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=Q.reshape(-1,3);NN=N.reshape(-1,3);t=np.cross(PP[F[60][1]]-PP[F[60][0]],PP[F[60][2]]-PP[F[60][0]]);F=F if t@NN[F[60][0]]>0 else F[:,::-1];g.add('plain',PP,NN,np.zeros((len(PP),2)),F,'#25c2c4' if inn else WH)
    for s in(-1,1): g.tube('plain',[tuple(p+S_[i]*(.65*s)+[0,.42,0]) for i,p in enumerate(pts)],.055,6,WH)
    for i in(8,16,24): p=pts[i];g.lathe('metal',p[0],-8,p[2],[(.09,0),(.09,8+p[1]-.1)],8,'#c8ced2')
    for s in(-1,1): g.tube('metal',[tuple(pts[0]+S_[0]*(.6*s)+q) for q in([0,-.5,-.5],[0,.7,-.5],[0,1.05,-.2],[0,.9,.3],[0,.35,.6])],.035,7,'#d8dee2')
    g.box('wood',float(pts[0][0]),.0,float(pts[0][2])-.75,1.2,.45,.7,'#b98a58',sub=1.)
    marks['slides'].append([[round(float(v),2) for v in p] for p in pts]);marks.setdefault('slidetop',[]).append([float(pts[0][0]-cos(a)*1.6),.02,float(pts[0][2]-sin(a)*1.6)])
xq=GX;zq=GZ-GR   # steps to the boat
for i in range(12): g.box('wood',GX,-.12-.2*(i+1),zq-.1-i*.34,2.4,.10,.34,'#b98a58',sub=1.2)
floor('ramp',[(GX-1.2,zq+.5),(GX+1.2,zq+.5),(GX+1.2,zq-4.2),(GX-1.2,zq-4.2)],0,z0=zq,z1=zq-4.1,y0=0,y1=-2.4);g.box('wood',GX,-2.52,zq-5.7,5.4,.12,3.2,'#a97a48',sub=1.2);floor('flat',[(GX-2.7,zq-4.1),(GX+2.7,zq-4.1),(GX+2.7,zq-7.3),(GX-2.7,zq-7.3)],-2.4)
for s in(-1,1): x=GX+s*1.25;g.bar('wood',(x,-.2,zq-.05),(x,-2.55,zq-4.2),.12,.3,'#8a6238');g.bar('plain',(x,.98,zq),(x,-1.4,zq-4.1),.08,.09,WH);[g.box('plain',x,-.0-.6*q*4.1-.1,zq-q*4.1,.10,1.05,.10,WH,sub=9) for q in(.33,.66,1.)];B(x,zq-2.1,.1,2.1,0,-4,1);[pile(GX+s*2.5,zq-4.4,-2.),pile(GX+s*2.5,zq-7.,-2.)]
B(GX-2.75,zq-5.7,.1,1.7,0,-4,-1.4);[g.box('plain',GX-2.65,-2.4,zq-q,.12,1.,.12,WH,sub=9) for q in(4.3,5.7,7.1)];g.bar('plain',(GX-2.65,-1.45,zq-4.2),(GX-2.65,-1.45,zq-7.2),.1,.1,WH)
# ================= the lighthouse
IY=2.05
floor('flat',[(IX+8.8*cos(a),IZ+8.4*sin(a)) for a in np.linspace(0,2*pi,17)[:-1]],IY);g.add('slabs',*(lambda P:(P,[(0,1,0)]*len(P),[(p[0]/2.4,p[2]/2.4) for p in P],[(0,i+1,i) for i in range(1,len(P)-1)]))([(IX-3.5,IY+.02,IZ+3.)]+[(IX-3.5+4.2*cos(t),IY+.02,IZ+3.+3.2*sin(t)) for t in np.linspace(0,2*pi,25)]),'#e6d6b8',2)
def lighthouse():
    x,z=IX+3.2,IZ-1.5
    g.lathe('stone',x,IY-1,z,[(3.1,0),(3.1,1.5),(2.85,1.7)],28,'#e0d4be',uvs=8);n=28;A=np.linspace(0,2*pi,n+1)
    for i in range(n):
        for k in range(7):
            y0,y1=1.7+k*1.75,1.7+(k+1)*1.75;rr=lambda y:2.75-(y-1.7)*.075;P=lambda t,y:(x+rr(y)*cos(t),IY-1+y,z+rr(y)*sin(t));g.quad('stone',P(A[i+1],y0),P(A[i],y0),P(A[i],y1),P(A[i+1],y1),'#fbf5e8',uv=(-(i+1)*.24,y0/2.6,-i*.24,y1/2.6),sub=1.8)
    yt=IY-1+13.95
    for a,h in((.9,3.2),(2.4,6.),(3.9,8.6),(pi-.2,10.6)): rr=2.75-h*.075+.03;c=(x+rr*cos(a),IY+h,z+rr*sin(a));[g.push(c[0],c[1],c[2],pi/2-a),g.box('stone',0,-.1,0,.75,1.35,.14,'#e6d9c0',sub=2),g.quad('plain',(-.2,.05,.09),(.2,.05,.09),(.2,1.05,.09),(-.2,1.05,.09),'#1f2c3a',sub=2),g.pop()]
    RD='#b8342a';g.lathe('plain',x,yt-.5,z,[(1.86,0),(2.5,.45),(2.62,.5),(2.62,.66)],28,RD);g.lathe('plain',x,yt+.16,z,[(2.62,0),(.001,.0)],28,'#8a3a30');floor('flat',[(x+2.5*cos(a),z+2.5*sin(a)) for a in A[:-1]],yt+.16)
    for i in range(14): a=2*pi*i/14;b=2*pi*(i+1)/14;p,q=(x+2.5*cos(a),yt+.16,z+2.5*sin(a)),(x+2.5*cos(b),yt+.16,z+2.5*sin(b));g.box('metal',p[0],p[1],p[2],.07,1.05,.07,DK,sub=9);g.lathe('metal',p[0],p[1]+1.05,p[2],[(.001,0),(.07,.06),(.001,.13)],7,DK);[g.bar('metal',(p[0],p[1]+v,p[2]),(q[0],q[1]+v,q[2]),.045,.045,DK) for v in(.98,.65,.3)];m=((p[0]+q[0])/2,(p[2]+q[2])/2);B(m[0],m[1],.6,.08,float(np.arctan2(-(q[2]-p[2]),q[0]-p[0])),yt-.5,yt+1.4)
    g.lathe('plain',x,yt+.16,z,[(1.35,0),(1.35,1.0),(1.45,1.05)],24,RD);C((x,z,1.4,yt-.5,yt+5));g.lathe('plain',x,yt+3.0,z,[(1.5,0),(1.5,.14),(1.35,.3)],24,RD)
    for i in range(12): a=2*pi*i/12;b=2*pi*(i+1)/12;g.box('metal',x+1.36*cos(a),yt+1.2,z+1.36*sin(a),.06,1.85,.06,DK,sub=9);q=[(x+1.36*cos(b),yt+1.2,z+1.36*sin(b)),(x+1.36*cos(a),yt+1.2,z+1.36*sin(a)),(x+1.36*cos(a),yt+3.05,z+1.36*sin(a)),(x+1.36*cos(b),yt+3.05,z+1.36*sin(b))];g.quad('glass',*q,sub=9)
    g.bar('metal',(x-1.36,yt+2.1,z),(x+1.36,yt+2.1,z),.03,.03,DK);g.lathe('lamp',x,yt+1.35,z,[(.001,0),(.42,.1),(.58,.75),(.42,1.4),(.001,1.5)],16,'#ffe6a0');g.lathe('plain',x,yt+3.3,z,[(1.42,0),(1.30,.45),(.95,.88),(.45,1.14),(.16,1.2),(.16,1.4),(.24,1.5),(.001,1.72)],24,RD,sm=1);g.lathe('metal',x,yt+4.95,z,[(.03,0),(.001,1.2)],6,DK)
    B(x,z,2.0,2.0,0,IY-2,yt-1.);B(x,z,2.0,2.0,pi/4,IY-2,yt-1.);marks['light']=[x,yt+2.1,z];marks['balcony']=[x-2.0,yt+.16,z+.4]
    # the keeper's house
    hx,hz=IX-3.6,IZ-2.6
    with g.push(hx,IY,hz):
        W,D=6.6,4.4;top=lambda q:2.7+(D/2-abs(q))*.8
        for ry,L_,z0,gb in((0,W,D/2,0),(pi/2,D,W/2,1),(pi,W,D/2,0),(-pi/2,D,W/2,1)):
            with g.push(0,0,0,ry):
                if gb: P=[(-L_/2,-.8,z0),(L_/2,-.8,z0),(L_/2,2.7,z0),(0,top(0),z0),(-L_/2,2.7,z0)];g.add('stone',P,[(0,0,1)]*5,[(p[0]/2.6,p[1]/2.6) for p in P],[(0,1,2),(0,2,3),(0,3,4)],'#fbf5e8')
                else: g.quad('stone',(-L_/2,-.8,z0),(L_/2,-.8,z0),(L_/2,2.7,z0),(-L_/2,2.7,z0),'#fbf5e8',sub=1.3)
                ws=[-2.1,2.1] if ry==0 else([-1.6,1.6] if ry==pi else [0])
                for q in ws: g.quad('window',(q-.45,1.0,z0+.03),(q+.45,1.0,z0+.03),(q+.45,2.1,z0+.03),(q-.45,2.1,z0+.03),uv=(0,0,1,1),sub=1);g.box('stone',q,.86,z0+.06,1.3,.14,.2,'#e6d9c0',sub=2);[g.box('stone',q+s*.56,1.,z0+.03,.18,1.2,.08,'#e6d9c0',sub=2) for s in(-1,1)];g.box('stone',q,2.1,z0+.04,1.3,.2,.1,'#e6d9c0',sub=2)
                if ry==0: g.box('plain',.1,0,z0+.03,.95,2.0,.08,'#3f6f8a',sub=2);[g.box('stone',.1+s*.6,0,z0+.04,.2,2.1,.1,'#e6d9c0',sub=2) for s in(-1,1)];g.box('stone',.1,2.02,z0+.04,1.4,.2,.1,'#e6d9c0',sub=2);g.box('stone',.1,0,z0+.4,1.6,.18,.7,'#d8ccb4',sub=2)
        for s in(-1,1): q=[(-W/2-.3,2.7-.3,s*(D/2+.38)),(W/2+.3,2.7-.3,s*(D/2+.38)),(W/2+.3,2.7+D/2*.8,0),(-W/2-.3,2.7+D/2*.8,0)];g.quad('roof',*(q if s>0 else [q[1],q[0],q[3],q[2]]),sub=1.);g.quad('plain',*[(p[0],p[1]-.1,p[2]) for p in(q[::-1] if s>0 else [q[1],q[0],q[3],q[2]][::-1])],'#d8ccb4',sub=2)
        g.tube('roof',[(-W/2-.3,2.7+D/2*.8+.04,0),(W/2+.3,2.7+D/2*.8+.04,0)],.14,7);g.box('stone',-2.2,3.2,0,1.0,2.1,.8,'#f3ead8',sub=1.2);[g.lathe('clay',-2.2+s*.24,5.3,0,[(.14,0),(.12,.5)],9,TERRA) for s in(-1,1)]
    B(hx,hz,3.35,2.25,0,IY-2,IY+4)
lighthouse()
DX,DZ=IX-13.4,IZ+3.0;g.box('wood',DX+3.2,-1.52,DZ,9.6,.14,2.6,'#a97a48',sub=1.2);floor('flat',[(DX-1.6,DZ+1.3),(DX+5.2,DZ+1.3),(DX+5.2,DZ-1.3),(DX-1.6,DZ-1.3)],-1.4);[pile(DX+a,DZ+b,-1.6) for a in(-1.,2.,5.) for b in(-1.1,1.1)]
n=17
for i in range(n): g.box('stone',DX+4.6+i*.36+.18,-2.6+.2*i,DZ,.37,1.4,2.8,'#e6d9c0',skip='ub',sub=1.1)
floor('rampx',[(DX+4.4,DZ+1.35),(DX+4.6+n*.36+.4,DZ+1.35),(DX+4.6+n*.36+.4,DZ-1.35),(DX+4.4,DZ-1.35)],0,x0=DX+4.6,x1=DX+4.6+n*.36,y0=-1.4,y1=IY);[rail(g,[(DX+4.6,-1.4,DZ+s*1.4),(DX+4.6+n*.36,IY,DZ+s*1.4)],.95,.2) for s in(-1,1)];[B(DX+7.6,DZ+s*1.42,3.1,.08,0,-4,3.2) for s in(-1,1)]
for i in range(16): a=2*pi*i/16;p=(IX+8.6*cos(a),IZ+8.3*sin(a));b=2*pi*(i+1)/16;q_=(IX+8.6*cos(b),IZ+8.3*sin(b));(p[0]<IX-6.5 and abs(p[1]-DZ)<3.6 or q_[0]<IX-6.5 and abs(q_[1]-DZ)<3.6) or(g.bar('wood',(p[0],IY+.8,p[1]),(q_[0],IY+.8,q_[1]),.09,.09,'#8a6238'),g.box('wood',p[0],IY-.4,p[1],.13,1.35,.13,'#8a6238',sub=9),B((p[0]+q_[0])/2,(p[1]+q_[1])/2,math.dist(p,q_)/2,.1,float(np.arctan2(-(q_[1]-p[1]),q_[0]-p[0])),0,IY+1))
for a,k in((.6,7.),(1.4,7.2),(2.2,6.9),(-1.9,7.),(-.9,7.2)): bush(g,IX+k*cos(a),IY+.35,IZ+k*sin(a),.9,.5,.9,[[4,5],[10,2],[7,2]][int(k*10)%3],22,r)
marks['boat']=dict(a=[GX+3.9,WL,zq-5.6],b=[DX-.2,WL,DZ+2.5],ga=[GX+1.6,-2.4,zq-5.7],gb=[DX+.4,-1.4,DZ+.4])
# ================= lamps, benches, flags
for z,s in((60,1),(47,-1),(38,1),(27.4,1),(13,1),(1.5,1),(-9,1),(-23,1),(-30,-1)): x=float(cx_(z))+s*(WW-.55);C(lantern(g,x,0,z,1.02))
for z in(51,33,7,-5,-27): x=E0(z)-.5;bench(g,x,0,z,-pi/2);B(x,z,.4,.9)
for x,z in((-12,-41.4),(8.8,-46),(8.8,-51)): C(lantern(g,x,0,z,1.05))
for h in hd:
    r2=random.Random(int(h['p'][1]*13)+1)
    for k in range(2): u=.5+(h['l']-1.)*k;x=h['p'][0]+h['d'][0]*u-h['d'][1]*.55;z=h['p'][1]+h['d'][1]*u+h['d'][0]*.55;C(tuple(pot(g,x,0,z,r2.uniform(.85,1.1),r2.choice(['ball','low','low']),r2.choice([[4],[4,5],[10,2],[7]]),r2)))
    with place(np.array(h['p']),h['d'],0): climber(g,[(.4,.6),(.6,2.6),(1.2,4.6),(2.4,5.8)],.1,r2,(4,4,5,10),130,.8)
palm(W0(56)+1.,56.6,8.,0,lean=.2) if 0 else None;bed(E0(56)-1.6,55.,2.6,2.6);palm(E0(56)-1.6,55.,8.6,.3,lean=2.6)
gate(0,65.6,0,24,pi,2);marks['gates']=[[0,0,63.1,'Central Station','central']]
# ================= houses on the hill, trees, the coast far away
r=random.Random(31);used=[];HC=['#fbf3e2','#f7e6c8','#fdf8ee','#f3dfb8','#f8ead0']
def okh(x,z): return not((x>-57 and -47<z<9) or (x>W0(min(max(z,-40),60))-20 and z>-44) or (abs(x-3)<16 and -86<z<-40) or x>float(Xe(z))-7 and z<-40)
def town(n,x0,x1,z0,z1,gap=130):
    k=0
    for _ in range(n*60):
        x,z=r.uniform(x0,x1),r.uniform(z0,z1)
        if not okh(x,z) or float(hh(x,z))<1. or abs(float(hh(x+4,z))-float(hh(x-4,z)))+abs(float(hh(x,z+4))-float(hh(x,z-4)))>6.5 or any((x-a)**2+(z-b)**2<gap for a,b in used): continue
        used.append((x,z));fhouse(hh,x,z,r.uniform(7,11),r.uniform(6,8),r.choice([6,6,9]),r.uniform(-.4,.4)+pi/2,r.choice(HC));k+=1
        for _ in range(2): X_,Z_=x+r.uniform(-8,8),z+r.uniform(-8,8);okh(X_,Z_) and float(hh(X_,Z_))>.5 and (leaftree(g,X_,float(hh(X_,Z_))-.5,Z_,r.uniform(7,10),1.5,3,r,24,shape='cypress') if r.random()<.5 else leaftree(g,X_,float(hh(X_,Z_))-.4,Z_,r.uniform(5,7),2.6,[4,5] if r.random()<.35 else [0,1,10],r,26))
        if k>=n: return
town(34,-110,-20,-46,62);town(34,-60,34,-175,-86);town(30,-190,-70,-160,60)
for _ in range(240):
    x,z=(r.uniform(-120,-20),r.uniform(-46,62)) if r.random()<.5 else (r.uniform(-70,34),r.uniform(-190,-60))
    if not okh(x,z) or float(hh(x,z))<.8 or any((x-a)**2+(z-b)**2<36 for a,b in used): continue
    leaftree(g,x,float(hh(x,z))-.4,z,r.uniform(5,8),r.uniform(2,2.9),r.choice([[0,1,10],[0,1],[10,2],[4,5]]),r,26)
# the other coast, blue in the distance
for k,(R0,hg,c,a0,a1) in enumerate(((520,46,'#6f9a86',-1.42,-.42),(720,80,'#7fa3b8',-1.55,-.25))):
    A=np.linspace(a0,a1,200);t=(A-a0)/(a1-a0);env=ss(0,.35,t)*ss(0,.35,1-t);hs=hg*env*(.55+.45*np.sin(A*9+k*2)*np.sin(A*21.3+k)+.18*np.sin(A*53+k*3));P=[];n=len(A)
    for rr,f in((R0,0.),(R0+hg*1.2,1.),(R0+hg*2.4,0.)): P+=[(cos(a)*rr,WL-1.+max(0.,h)*f,sin(a)*rr-20) for a,h in zip(A,hs)]
    P=np.array(P);F=[f for j in range(2) for i in range(n-1) for f in((j*n+i,(j+1)*n+i,(j+1)*n+i+1),(j*n+i,(j+1)*n+i+1,j*n+i+1))];t=np.cross(P[F[300][1]]-P[F[300][0]],P[F[300][2]]-P[F[300][0]]);F=[(a,c_,b) for a,b,c_ in F] if t[1]<0 else F;g.add('plain',P,[(0,1,.2)]*len(P),[(0,0)]*len(P),F,c)
SUNRECT=(-46.,66.,-84.,68.,14)
def top(x,z):
    y=hh(x,z);y=np.maximum(y,WL-1.);y=np.where((np.abs(x-cx_(np.clip(z,-40,66)))<WW+.5)&(z>-40),0,y);y=np.where((x>PX0)&(x<PX1)&(z<PZ0)&(z>PZ1),0,y);y=np.where((x>XB)&(x<TX)&(z<SZ0+.8)&(z>SZ1-.8),CL,y);y=np.where((x>PX1)&(x<GX)&(np.abs(z-GZ)<PW),0,y);y=np.where(np.hypot(x-GX,z-GZ)<GR,0,y);y=np.where((x>VX0)&(x<VX1)&(z<zt)&(z>VZ1),6.,y);return y
