# Dojo Hill: a night market, a long stair through the bamboo, a waterfall, halls, a round arena and the tall tower.
import kit; from kit import *
rnd=random.Random(8); r=random.Random(12); SUN=[-.72,.50,.30]; SUNC=[1.1,.74,.46]; SKY=[.50,.46,.66]; HOR=[1.05,.78,.66]
WOOD='#c4692c';RED='#c43a26';DARKW='#6a3216';GOLD='#d8a43a';ST='#d6d0c4'
STEP=[(66,0),(22,0),(8,7.4),(2,7.4),(-10,13.7),(-63,13.7),(-75,20),(-135,20)]
def py(z): z=np.asarray(z,float);return np.interp(-z,[-a for a,_ in STEP],[b for _,b in STEP])
def pc(z): z=np.asarray(z,float);return np.interp(-z,[-66,-26,-16,-5,4,14,19,130],[0,0,-1.6,-5,-6.4,-1.6,0,0])
def pw(z): z=np.asarray(z,float);return np.interp(-z,[-66,-24,-20,8,14,18,24,59,62,78,82],[7,7,4.6,4.6,5,14.5,14.5,14.5,6,6,16])   # half as wide as the way
K.H=staticmethod(py);K.cx=staticmethod(pc);YT=20.
marks.update(cell=34,mid=[0,-35],farat=150,spawn=[0,0,58,pi],name='Dojo Hill')
zs=np.arange(66,-124,-1.); fl.append(dict(k='strip',z0=66.,st=-1.,x0=[round(float(pc(z)-pw(z)),2) for z in zs],x1=[round(float(pc(z)+pw(z)),2) for z in zs],y=[round(float(py(z)),3) for z in zs]))
# ---- the ground of the way: flags where it is flat, steps where it climbs
def flat(za,zb,mat='slabs',c='#d9cbb4'): ground(mat,lambda z:pc(z)-pw(z)-.7,lambda z:pc(z)+pw(z)+.7,za,zb,c,dz=.7,dt=.8)
flat(66,22);flat(8,2);flat(-10,-63);flat(-75,-124)
for za,zb,ya,yb in((22,8,0,7.4),(2,-10,7.4,13.7),(-63,-75,13.7,20)):
    n=round((yb-ya)/.2);d=(za-zb)/n
    for i in range(n): z=za-(i+.5)*d;g.box('slabs',float(pc(z)),ya+.2*i-.35,z,float(pw(z))*2+.3,.55,d,'#d3c7b2' if i%2 else '#dccfba',skip='ublr',sub=1.2)
def terrain(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);d=x-pc(z);w=pw(z);y=py(z);W=np.maximum(-d-w-.6,0);E_=np.maximum(d-w-.6,0)
    we=y+.35+np.minimum(W,60)*.34*(1+.25*np.sin(z*.13+1)*np.sin(x*.11))+.5*np.sin(x*.5)*np.sin(z*.43)*ss(0,5,W)
    ea=y+.3+E_*.10+.5*np.sin(x*.45+1)*np.sin(z*.4)*ss(0,5,E_)
    return np.where(d<0,we,ea)
# ---- the stream: from the pool under the fall down to the south
SX=lambda z:np.interp(-np.asarray(z,float),[-70,-45,-26,-12,-2,6],[24,19.5,15.5,15,16.5,17]);SYy=lambda z:np.interp(-np.asarray(z,float),[-70,-26,-14,-2],[-3.4,-2.2,-1.7,-1.6]);SW=lambda z:np.interp(-np.asarray(z,float),[-70,-30,-12,-3,4],[4,3.2,3.4,5.2,4.5])
FZ=-1.5;FY=11.6   # the fall
def hill(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);y=terrain(x,z)
    # a terrace on the right for the great hall
    tr=ss(24,21.5,np.abs(x-34)-0)*0
    e=ss(20.5,23.5,x)*ss(3,6,z)*(1-ss(43,47,z)); y=y*(1-e)+1.35*e
    back=ss(48.5,80,x)*24*(1+.22*np.sin(z*.11+x*.05)+.12*np.sin(z*.27+1)); y=np.where(x>20,np.maximum(y,0)+back*ss(-60,-20,z+0*x)*0+back,y)
    # the gorge
    g0=np.abs(x-SX(z)); inn=(z>-4)&(z<72); bed=SYy(z)-1.1; k=ss(SW(z)*.75,SW(z)+1.9,g0); y=np.where(inn,bed*(1-k)+np.minimum(y,np.maximum(y,-9))*k,y)
    # the rock the water falls from
    q=ss(-1.2,-3.2,z)*ss(8.6,10.4,x)*(1-ss(28,36,x)); top=FY+.4-1.0*(np.abs(x-17)<2.6); y=np.where((z<-1.2)&(z>-30),y*(1-q)+np.maximum(top+np.maximum(-z-8,0)*.10,y*0)*q,y)
    # shelves for the two halls on the left and the small one on the right
    for cx_,cz_,hw,hd,yy in SH: s=(1-ss(hw,hw+2.6,np.abs(x-cx_)))*(1-ss(hd,hd+2.6,np.abs(z-cz_)));y=y*(1-s)+yy*s
    return y
SH=[(-25,5,8.5,7.5,7.4),(27,-20,7,6,13.2)]
def terr_mesh(x0,x1,z0,z1,st,cut):
    X,Z=np.meshgrid(np.arange(x0,x1+.01,st),np.arange(z0,z1+.01,st));Y=hill(X,Z);n,m=X.shape;P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[...,1:2]+1e-9)
    i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=P.reshape(-1,3);NN=N.reshape(-1,3);c=PP[F].mean(1);keep=~cut(c[:,0],c[:,2]);F=F[keep];st_=NN[F][:,:,1].mean(1)
    for mat,sel,col_,S in(('grass',st_>=.72,'#c3d08e',4),('moss',st_<.72,'#d8d8cc',2.2)):
        f=F[sel]; 
        if not len(f): continue
        u=np.unique(f);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));p=PP[u];U=np.stack([p[:,0]/S,-p[:,2]/S],1) if mat=='grass' else np.stack([(p[:,0]+p[:,2]*.6)/S,(p[:,1]+p[:,2]*.25)/S],1);g.add(mat,p,NN[u],U,mp[f],col_,2 if mat=='grass' else 0)
onway=lambda x,z:(np.abs(x-pc(z))<pw(z)+.35)&(z>-124)
OFF=np.array([.45,.8,1.4,2.2,3.2,4.4,5.6,7,8.4,9.8,11.2,12.6,14,15.4,16.8,18.2,19.6,21,22.4,23.8,25.2,26.8,28.4,30,32,34,36.5,39,42,45,49,53,58,64])
def side_mesh(s,z0,z1,st,pwz=pw,off=OFF):
    Zs=np.arange(z0,z1+.01,st);Z=np.repeat(Zs[:,None],len(off),1);E0=pc(Zs)+s*pwz(Zs);X=E0[:,None]+s*off[None,:]*np.clip((64-np.abs(E0)[:,None])/64,.6,1);Y=hill(X,Z);Y[:,0]=np.minimum(Y[:,0],py(Zs)-.12);grid(X,Z,Y)
def grid(X,Z,Y):
    n,m=X.shape;P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[...,1:2]+1e-9);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=P.reshape(-1,3);NN=N.reshape(-1,3)
    a,b,c=PP[F[0]];fl_=np.cross(b-a,c-a)[1]<0;F=F[:,::-1] if fl_ else F;st_=NN[F][:,:,1].mean(1)
    for mat,sel,col_,S in(('grass',st_>=.70,'#b4c684',4),('moss',st_<.70,'#d8d8cc',2.2)):
        f=F[sel]
        if not len(f): continue
        u=np.unique(f);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));p=PP[u];U=np.stack([p[:,0]/S,-p[:,2]/S],1) if mat=='grass' else np.stack([(p[:,0]+p[:,2]*.6)/S,(p[:,1]+p[:,2]*.25)/S],1);g.add(mat,p,NN[u],U,mp[f],col_,2 if mat=='grass' else 0)
for s in(-1,1): side_mesh(s,-124,68,1.5)
XX,ZZ=np.meshgrid(np.arange(-62,62.1,2.),np.arange(-140,-123.9,2.));grid(XX,ZZ,np.where(ZZ>-124.5,np.minimum(hill(XX,ZZ),np.where(np.abs(XX)<17,19.9,99)),hill(XX,ZZ)))
# ---- edges of the way: low walls of mossy stone, stone lanterns
def slant(za,zb,side,h=.75,w=.5):
    n=max(1,round(abs(za-zb)/2.6));Z=np.linspace(za,zb,n+1)
    for a,b in zip(Z,Z[1:]):
        P=[(float(pc(q)+side*(pw(q)+w/2)),float(py(q)),q) for q in(a,b)];p,q=np.array(P[0]),np.array(P[1]);l=math.hypot(p[0]-q[0],p[2]-q[2]);t=np.array([(q-p)[0],0,(q-p)[2]])/l;o=np.array([t[2],0,-t[0]])*w/2
        for s in(1,-1):
            A,B_=(p+o*s,q+o*s) if s<0 else (q+o*s,p+o*s); g.quad('moss',A-[0,1.6,0],B_-[0,1.6,0],B_+[0,h,0],A+[0,h,0],'#dcd8cc',sub=.9)
        g.bar('stone',p+[0,h+.05,0],q+[0,h+.05,0],w+.16,.14,ST); m=(p+q)/2;B(float(m[0]),float(m[2]),l/2+.05,w/2,float(np.arctan2(-t[2],t[0])),min(p[1],q[1])-3,max(p[1],q[1])+h+.15)
def slantern(x,z,y,k=1.):
    for w,y0,h in((1.0,0,.28),(.74,.28,.62),(.86,.90,.14),(.34,1.04,.42),(.72,1.46,.14)): g.box('stone',x,y+y0*k,z,w*k,h*k,w*k,ST,skip='u' if y0==0 else '',sub=1)
    g.box('lamp',x,y+1.6*k,z,.46*k,.44*k,.46*k,'#ffd27a',sub=9)
    for a in(-1,1):
        for b in(-1,1): g.box('stone',x+a*.25*k,y+1.6*k,z+b*.25*k,.1*k,.44*k,.1*k,ST,sub=9)
    e=.62*k
    for q in range(4):
        with g.push(x,y+2.04*k,z,q*pi/2): g.quad('stone',(-e,.10*k,e),(e,.10*k,e),(.14*k,.44*k,.14*k),(-.14*k,.44*k,.14*k),ST,sub=9);g.quad('stone',(-e*.8,0,e*.8),(e*.8,0,e*.8),(e,.10*k,e),(-e,.10*k,e),ST,sub=9)
    g.lathe('stone',x,y+2.44*k,z,[(.14*k,0),(.10*k,.08*k),(.15*k,.18*k),(.10*k,.30*k),(.001,.42*k)],8,ST); B(x,z,.45*k,.45*k,0,y-1,y+3)
W_=lambda z:float(pc(z)-pw(z));E_=lambda z:float(pc(z)+pw(z))
slant(66,25.0,1);slant(20.9,8.4,1);slant(23,8.4,-1);slant(1.6,-13.6,-1);slant(1.6,-13.6,1);slant(-60.4,-78,1);slant(-60.4,-78,-1)
for z,s in((20.3,1),(21.6,-1),(8.3,1),(8.6,-1),(1.4,-1),(1.4,1),(-10.6,1),(-10.6,-1),(-62.6,1),(-62.6,-1),(-75.6,1),(-75.6,-1)): x=float(pc(z)+s*(pw(z)+.55));slantern(x,z,float(py(z))+.1,1.05)
# the open edge of the arena place and of the tower place: a red fence
def rfence(pts,y,h=.95,gold=1,st=2.4,mid=1,coll=1,c=RED):
    for a,b in zip(pts,pts[1:]):
        a,b=np.array([a[0],y,a[1]],float),np.array([b[0],y,b[1]],float);l=np.linalg.norm(b-a);n=max(1,round(l/st))
        for i in range(n+1): p=a+(b-a)*i/n;g.lathe('plain',p[0],p[1],p[2],[(.11,0),(.11,h+.08)],8,c);gold and g.lathe('metal',p[0],p[1]+h+.06,p[2],[(.13,0),(.13,.06),(.09,.10),(.12,.17),(.001,.25)],8,GOLD)
        for yy,t in((h-.04,.11),(h*.55,.08)): g.bar('plain',a+[0,yy,0],b+[0,yy,0],t,t,c)
        if mid: [g.box('plain',*(a+(b-a)*(i+.5)/(n*2)+[0,h*.55,0]),.09,h*.42,.09,c,sub=9) for i in range(n*2)]
        if coll: m=(a+b)/2;B(float(m[0]),float(m[2]),l/2+.08,.1,float(np.arctan2(-(b-a)[2],(b-a)[0])),y-3,y+h+.2)
Y1=13.7
rfence([(-14.6,-24.4),(-14.6,-34),(-14.6,-44),(-14.6,-52),(-14.6,-59.4)],Y1);rfence([(14.6,-24.4),(14.6,-34),(14.6,-44),(14.6,-52),(14.6,-59.4)],Y1);rfence([(-14.6,-24.4),(-9.6,-17.6)],Y1);rfence([(14.6,-24.4),(9.6,-17.6)],Y1,coll=0) if 0 else None
for s in(-1,1): 
    for (xa,za),(xb,zb) in((((float(pc(-13.8))+s*5.3,-13.8),(s*14.6,-18.2))),((s*14.6,-18.2),(s*14.6,-24.4)),((s*14.6,-59.4),(s*5.8,-60.4))): 
        if not(s<0 and za==-13.8): pass
        rfence([(xa,za),(xb,zb)],Y1)
rfence([(-15.6,-81.6),(-15.6,-95),(-15.6,-108),(-15.6,-123)],20.);rfence([(15.6,-81.6),(15.6,-95),(15.6,-108),(15.6,-123)],20.);rfence([(-6,-78.4),(-15.6,-81.6)],20.);rfence([(6,-78.4),(15.6,-81.6)],20.);rfence([(-15.6,-123),(-5.2,-123)],20.);rfence([(5.2,-123),(15.6,-123)],20.)
# ---- roofs that bend up at the corners
def croof(W,D,w2,d2,y,h,lift=.55,n=18,m=6,tips=1,pw_=1.7,under='#a8431f',ridge='#66717c'):
    S=lambda s:np.sign(s)*0+s
    for k,(A,B_,a2,b2) in enumerate(((W,D,w2,d2),(D,W,d2,w2),(W,D,w2,d2),(D,W,d2,w2))):
        with g.push(0,0,0,k*pi/2):
            s=np.linspace(-1,1,n+1);t=np.linspace(0,1,m+1);SS,TT=np.meshgrid(s,t);hx=A/2+(a2/2-A/2)*TT;X=SS*hx;Z=B_/2+(b2/2-B_/2)*TT;up=lift*np.abs(SS)**5*(1-TT)**2;Y=y+h*TT**pw_+up;out=.35*np.abs(SS)**5*(1-TT)**2;Z=Z+out;X=X+np.sign(SS)*out
            P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;q=n+1;i=(np.arange(m)[:,None]*q+np.arange(n)).ravel();F=np.concatenate([np.stack([i,i+1,i+q+1],1),np.stack([i,i+q+1,i+q],1)]);ln=math.hypot(h,(B_-b2)/2);U=np.stack([X/1.9,TT*ln/1.9],-1)
            g.add('gtile',P.reshape(-1,3),N.reshape(-1,3),U.reshape(-1,2),F,'#ffffff')
            # the edge and the painted wood below
            e=P[0];e2=e-[0,.14,0];pp=np.concatenate([e2,e]);f=np.concatenate([np.stack([np.arange(n),np.arange(n)+1,np.arange(n)+q+1],1),np.stack([np.arange(n),np.arange(n)+q+1,np.arange(n)+q],1)]);g.add('gtile',pp,[(0,0,1)]*len(pp),np.concatenate([np.stack([X[0]/1.9,0*X[0]],1),np.stack([X[0]/1.9,0*X[0]+.1],1)]),f,'#c8ccd4')
            inn=np.stack([s*(A/2-min(1.5,(A-a2)/2+.6)),np.full(n+1,y-.38),np.full(n+1,B_/2-min(1.5,(B_-b2)/2+.6))],1);pp=np.concatenate([e2,inn]);g.add('plain',pp,[(0,-1,.2)]*len(pp),[(0,0)]*len(pp),f[:,::-1],under)
            for j in range(int(A/.55)): xx=-A/2+.4+j*(A-.8)/max(1,int(A/.55)-1);g.bar('plain',(xx*.86,y-.36,B_/2-1.15),(xx,y-.16,B_/2-.05),.10,.12,'#c25a26')
            c=[(P[j,n]+[0,.09,0]) for j in range(m+1)];g.tube('plain',c,[.10]+[.13]*m,6,ridge)
            if tips: a=c[0];g.tube('metal',[a+[-.12,-.02,-.12],a+[.10,.06,.10],a+[.24,.24,.24]],[.15,.13,.05],6,GOLD if tips==1 else ridge)
def shoji(x0,x1,y0,y1,z,c='#ffffff',n=None):
    n=n or max(1,round((x1-x0)/1.25));g.quad('shoji',(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),c,uv=(0,0,n/2.,1),sub=1.4)
# ---- a hall of wood: porch all around, paper walls, a bent roof
def oddn(W): n=round(W/4.2);return n+1-n%2
def hall(X,Z,y,W=17.,D=12.,ry=0.,walk=0,k=1.,steps=1):
    c,s=cos(ry),sin(ry);wp=lambda a,b:(X+a*c+b*s,Z-a*s+b*c)
    with g.push(X,y,Z,ry):
        P=1.15;w,d=W+4.4,D+4.4
        g.box('rough',0,-2.5,0,w,2.5+P-.28,d,'#cfcabe',skip='u',sub=1);g.box('wood',0,P-.28,0,w+.3,.28,d+.3,'#b06a34',sub=.9)
        n=oddn(W)
        nx=[-W/2+W*i/n for i in range(n+1)];nz=[-D/2+D*i/3 for i in range(4)]
        def side(L_,off,cols,door):
            for i,(a,b) in enumerate(zip(cols,cols[1:])):
                if door and i==len(cols)//2-1: 
                    q=(b-a);shoji(a+.3,a+q*.30,P+.75,P+2.75,off-.1);shoji(b-q*.30,b-.3,P+.75,P+2.75,off-.1);[g.box('wood',x,P,off-.1,q*.30,.75,.12,WOOD,sub=1) for x in(a+q*.15,b-q*.15)]
                    for x in(a+q*.30,b-q*.30): g.box('wood',x,P,off-.1,.16,2.85,.2,WOOD,sub=2)
                else: shoji(a+.3,b-.3,P+.75,P+2.75,off-.1);g.box('wood',(a+b)/2,P,off-.1,b-a-.5,.75,.14,WOOD,skip='u',sub=1);[g.box('wood',a+.3+(b-a-.6)*j/8,P,off-.02,.05,.72,.05,DARKW,sub=9) for j in range(9)]
                g.box('wood',(a+b)/2,P+2.75,off-.1,b-a,.18,.2,WOOD,sub=1.2);g.box('plain',(a+b)/2,P+2.93,off-.12,b-a,.42,.1,'#ead6ac',sub=1.2);g.box('wood',(a+b)/2,P+3.35,off-.1,b-a+.2,.60,.3,WOOD,sub=1.2)
                shoji(a+.3,b-.3,P+.75,P+2.75,off-.16) if 0 else None
        for q,(cols,off,door) in enumerate(((nx,D/2,1),(nz,W/2,0),(nx,D/2,0),(nz,W/2,0))):
            with g.push(0,0,0,q*pi/2):
                side(0,off,cols,door)
                if walk and not(door):  # the inner face
                    with g.push(0,0,2*off-.2,pi): [shoji(-b+.3,-a-.3,P+.75,P+2.75,off) for a,b in zip(cols,cols[1:])];[g.box('wood',-(a+b)/2,P,off,b-a-.5,.75,.1,WOOD,sub=1.2) for a,b in zip(cols,cols[1:])]
                for x in cols[:-1]:
                    g.lathe('stone',x,P,off+.1,[(.36,0),(.36,.18),(.28,.24)],10,ST);g.lathe('wood',x,P+.22,off+.1,[(.24,0),(.24,3.3)],10,'#b85a24')
                    for j,(a,h) in enumerate(((.5,.16),(.9,.16),(1.4,.16))): g.box('plain',x,P+3.45+j*.19,off+.1,a,h,.24,'#c4632a',sub=9);g.box('plain',x,P+3.45+j*.19,off+.1,.24,h,a,'#c4632a',sub=9)
        g.box('wood',0,P+3.9,0,W+1.2,.3,D+1.2,'#a8562a',sub=1.4)
        with g.push(0,0,0): croof(W+5.4,D+5.4,max(.6,W-D*.72),.5,P+4.45,4.3,.75,22,8,2,1.55)
        xr=max(.6,W-D*.72)/2;g.tube('plain',[(-xr-.3,P+8.95,0),(0,P+8.88,0),(xr+.3,P+8.95,0)],.27,8,'#66717c');[g.lathe('plain',t*(xr+.35),P+8.7,0,[(.34,0),(.36,.5),(.2,.8),(.001,.95)],8,'#5a6570') for t in(-1,1)]
        # the porch rail, open at the front
        a,b=w/2-.1,d/2-.1;gap=2.5
        rf=lambda pts:rfence_l(pts,P)
        for q in([(-gap,b),(-a,b),(-a,-b),(a,-b),(a,b),(gap,b)],): 
            for (x0,z0),(x1,z1) in zip(q,q[1:]):
                p0,p1=np.array([x0,P,z0]),np.array([x1,P,z1]);l=np.linalg.norm(p1-p0);m=max(1,round(l/2.2))
                for i in range(m+1): p=p0+(p1-p0)*i/m;g.box('wood',p[0],P,p[2],.17,.86,.17,WOOD,sub=9)
                for yy in(.80,.45): g.bar('wood',p0+[0,yy,0],p1+[0,yy,0],.12,.10,WOOD)
                cxx,czz=wp((x0+x1)/2,(z0+z1)/2);B(cxx,czz,l/2,.12,ry+(0 if abs(z0-z1)<.1 else pi/2),y-3,y+P+1)
        ns=7
        for i in range(ns): g.box('slabs',0,-.6,d/2+(ns-i)*.36-.18+.1,4.4,.6+P*(i+1)/(ns+1),.36,'#d8d0c0',skip='ub',sub=1)
        for t in(-1,1): g.box('stone',t*2.45,-.6,d/2+1.4,.5,1.5,2.9,ST,skip='u',sub=1)
        # inside
        if walk:
            g.quad('wood',(-W/2,P+.012,D/2),(W/2,P+.012,D/2),(W/2,P+.012,-D/2),(-W/2,P+.012,-D/2),'#d99a52',sub=.8);g.quad('plain',(-4,P+.03,3),(4,P+.03,3),(4,P+.03,-3.6),(-4,P+.03,-3.6),'#c33a2c',sub=.8);g.quad('plain',(-3.4,P+.036,2.4),(3.4,P+.036,2.4),(3.4,P+.036,-3),(-3.4,P+.036,-3),'#e9e2cf',sub=.8);g.quad('plain',(-W/2,P+3.88,-D/2),(W/2,P+3.88,-D/2),(W/2,P+3.88,D/2),(-W/2,P+3.88,D/2),'#8a4a24',sub=1.4)
            for x in(-W/2+2.6,W/2-2.6):
                for zz in(-2.5,2.5): paper(x,P+3.2,zz,.42,'#f0a848')
            for a,b,h in((-1.2,1.2,1.7),): g.box('wood',0,P,-D/2+.6,2.6,.9,.7,DARKW,sub=1);g.quad('plain',(-.9,P+1.2,-D/2+.12),(.9,P+1.2,-D/2+.12),(.9,P+2.9,-D/2+.12),(-.9,P+2.9,-D/2+.12),'#f6efdc',sub=1);g.quad('plain',(-.55,P+1.6,-D/2+.13),(.55,P+1.6,-D/2+.13),(.55,P+2.5,-D/2+.13),(-.55,P+2.5,-D/2+.13),'#c33a2c',sub=1)
    f=lambda pts,yy,**kk:floor('flat',[wp(*p) for p in pts],yy,**kk); f([(-w/2,d/2),(w/2,d/2),(w/2,-d/2),(-w/2,-d/2)],y+P)
    c1,c2,c3,c4=[wp(*p) for p in((-2.2,d/2+2.75),(2.2,d/2+2.75),(2.2,d/2-.1),(-2.2,d/2-.1))]
    zs_=[c1[1],c3[1]];xs_=[c1[0],c3[0]]
    if abs(c1[1]-c4[1])>abs(c1[0]-c4[0]): floor('ramp',[c1,c2,c3,c4],0,z0=c1[1],z1=c4[1],y0=y,y1=y+P)
    else: floor('rampx',[c1,c2,c3,c4],0,x0=c1[0],x1=c4[0],y0=y,y1=y+P)
    for a,b,h,v in((-W/2,0,0,1),(W/2,0,0,1),(0,-D/2,1,1)): q=wp(a,b);B(q[0],q[1],W/2 if h else .2,.2 if h else D/2,ry,y-2,y+6)
    q=(W/ (oddn(W)));o=.5*q*(1 if oddn(W)%2 else 0)
    if walk:
        mid=(nx_mid(W));a,b=mid
        for u,v in((-W/2,a+(b-a)*.3),(b-(b-a)*.3,W/2)): m=wp((u+v)/2,D/2-.1);B(m[0],m[1],(v-u)/2,.2,ry,y-2,y+6)
    else: m=wp(0,D/2-.1);B(m[0],m[1],W/2,.2,ry,y-2,y+6)
    return y+P
def nx_mid(W): n=oddn(W);nx=[-W/2+W*i/n for i in range(n+1)];i=len(nx)//2-1;return nx[i],nx[i+1]
def paper(x,y,z,R=.3,c='#d8180a',k=1.15):
    pr=[(.001,0)]+[(R*(.42+.58*math.sin(pi*t)**.7),R*2*k*t) for t in np.linspace(.03,.97,9)]+[(.001,R*2*k)];g.lathe('lamp',x,y-R*k,z,pr,12,c);[g.lathe('plain',x,y-R*k+v*R*2*k-.03,z,[(R*.5,0),(R*.5,.07)],10,'#2a1a14') for v in(0,1)];g.bar('metal',(x,y+R*k,z),(x,y+R*k+.18,z),.02,col='#2a2a2a')
# ---- the great hall on the right terrace: the door is open. The bridge leads there
GX,GZ=35.,25.; hall(GX,GZ,1.35,17,12,-pi/2,1); marks['hall']=[GX-9.5,2.5,GZ]
def stone_ground(x0,x1,z0,z1,y,c='#d9cbb4'): g.quad('slabs',(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0),c,sub=.8);g.p[-1]['k']=2;floor('flat',[(x0,z1),(x1,z1),(x1,z0),(x0,z0)],y)
stone_ground(21,29,14,36,1.42);floor('flat',[(20.4,43.5),(47,43.5),(47,6.5),(20.4,6.5)],1.38)
slantern(23.6,20.6,1.4,1.15);slantern(23.6,29.4,1.4,1.15)
rfence([(20.6,18.6),(20.6,12),(20.6,6.6),(30,6.6),(46.8,6.6),(46.8,20),(46.8,43.4),(32,43.4),(20.6,43.4),(20.6,36),(20.6,27.4)],1.42)
# the red bridge
bx0,bx1,bz=6.7,21.2,23.; n=22
bya=lambda t:.02+1.4*t+1.25*4*t*(1-t)*.62
pts=[(bx0+(bx1-bx0)*i/n,bya(i/n)) for i in range(n+1)]
for (xa,ya),(xb,yb) in zip(pts,pts[1:]):
    g.quad('wood',(xa,ya+.05,bz+1.7),(xb,yb+.05,bz+1.7),(xb,yb+.05,bz-1.7),(xa,ya+.05,bz-1.7),'#c8743a',sub=1);g.quad('plain',(xb,yb-.2,bz+1.7),(xa,ya-.2,bz+1.7),(xa,ya-.2,bz-1.7),(xb,yb-.2,bz-1.7),'#8a2a1c',sub=1)
    for s in(-1,1): z=bz+s*1.75;q=[(xa,ya-.25,z),(xb,yb-.25,z),(xb,yb+.12,z),(xa,ya+.12,z)];g.quad('plain',*(q if s>0 else [q[1],q[0],q[3],q[2]]),RED,sub=1);g.quad('plain',*(q if s<0 else [q[1],q[0],q[3],q[2]]),RED,sub=1);[g.bar('plain',(xa,ya+v,z),(xb,yb+v,z),t,t,RED) for v,t in((1.0,.13),(.58,.09))]
for i in range(0,n+1,3):
    for s in(-1,1): x,y=pts[i];g.lathe('plain',x,y-.2,bz+s*1.75,[(.12,0),(.12,1.38)],8,RED);g.lathe('metal',x,y+1.16,bz+s*1.75,[(.14,0),(.10,.06),(.13,.14),(.001,.26)],8,GOLD)
for a in range(0,n,2): xa,ya=pts[a];xb,yb=pts[a+2];floor('rampx',[(xa,bz+1.6),(xb+.02,bz+1.6),(xb+.02,bz-1.6),(xa,bz-1.6)],0,x0=xa,x1=xb,y0=ya+.05,y1=yb+.05)
for s in(-1,1): B((bx0+bx1)/2,bz+s*1.75,(bx1-bx0)/2,.1,0,-2,4.2)
floor('flat',[(5.4,24.6),(7.4,24.6),(7.4,21.4),(5.4,21.4)],.03)
# ---- two more halls among the bamboo, only to look at
hall(-25,5,7.4,12.6,9,pi/2*.9);hall(27,-20,13.2,10,8,-.5)
# the way from the landing to the first of them
ground('slabs',lambda z:0*z-15.9,lambda z:pc(z)-pw(z)+.4,8.,2.,'#d9cbb4',dz=.7,dt=.8,y=7.4);floor('flat',[(-15.6,8),(-8.6,8),(-8.6,2),(-15.6,2)],7.4);rfence([(-15.8,8.1),(-11.4,8.1)],7.4);rfence([(-15.8,1.9),(-11.6,1.9)],7.4);B(-15.9,5,.2,3.2,0,5,9);marks['shelf']=[-13.6,7.4,5]
# ---- the night market
def stall(z,c,i,W=4.6):
    x=W_(z)+.2; r3=random.Random(i)
    with g.push(x,0,z,pi/2):   # opens to the way (+z local)
        for a in(-W/2+.1,W/2-.1):
            for b,h in((-.3,2.75),(-3.0,3.2)): g.box('wood',a,0,b,.17,h,.17,DARKW,sub=2)
        g.box('wood',0,0,-.75,W-.3,.95,.75,'#8a4a26',skip='u',sub=1);g.box('wood',0,.95,-.75,W-.1,.07,.95,'#b06a34',sub=1);[g.box('wood',-W/2+.4+j*.5,.08,-.36,.06,.8,.04,DARKW,sub=9) for j in range(int((W-.6)/.5)+1)]
        g.quad('wood',(-W/2,0,-3.05),(W/2,0,-3.05),(W/2,3.1,-3.05),(-W/2,3.1,-3.05),'#7a4424',sub=1.1);shoji(-W/2+.5,W/2-.5,1.1,2.6,-3.0,'#ffd9a0');[g.quad('wood',*(q if s>0 else q[::-1]),'#7a4424',sub=1.1) for s,q in((1,[(-W/2,0,-3.05),(-W/2,0,-1.2),(-W/2,2.9,-1.2),(-W/2,3.1,-3.05)][::-1]),(-1,[(W/2,0,-3.05),(W/2,0,-1.2),(W/2,2.9,-1.2),(W/2,3.1,-3.05)][::-1]))]
        n=9
        for j in range(n):  # the cloth roof
            a,b=-W/2-.2+(W+.4)*j/n,-W/2-.2+(W+.4)*(j+1)/n;sg=lambda u:.10*math.sin(u*9+i);q=[(a,3.35,-3.2),(a,2.72+sg(a),1.0),(b,2.72+sg(b),1.0),(b,3.35,-3.2)];g.quad('plain',*q,c,sub=1.2);g.quad('plain',*q[::-1],c,sub=1.2);q=[(a,2.72+sg(a),1.0),(a,2.34+sg(a),1.03),(b,2.34+sg(b),1.03),(b,2.72+sg(b),1.0)];g.quad('plain',*q,c,sub=1);g.quad('plain',*q[::-1],c,sub=1)
        for a,cc in((-W/2+.7,'#d8180a'),(0,'#f0b050'),(W/2-.7,'#d8180a')): paper(a,2.15,.35,.24,cc)
        for j in range(7):
            xx=-W/2+.45+j*(W-.9)/6;kd=(j+i)%4
            if kd==0: g.lathe('wood',xx,1.02,-.7,[(.001,0),(.26,0),(.32,.2),(.28,.2),(.001,.16)],12,'#c89a5a');[g.lathe('plain',xx+.13*cos(a),1.2+(.11 if a>6 else 0),-.7+.13*sin(a),[(.001,-.08),(.075,-.03),(.085,.02),(.05,.075),(.001,.085)],8,r3.choice(['#f07a1c','#e8482a','#f2a02a'])) for a in(0,1.05,2.1,3.14,4.2,5.2,6.4)]
            elif kd==1: [g.lathe('plain',xx+dx,1.02,-.62+dz,[(.001,0),(.07,0),(.15,.11),(.14,.11),(.001,.03)],12,'#dfe9f4') for dx,dz in((-.12,.1),(.14,-.05))];g.lathe('plain',xx,1.02,-.9,[(.09,0),(.17,.14),(.15,.28),(.07,.34),(.09,.4),(.001,.4)],12,'#3f6fb0')
            elif kd==2: [g.lathe('wood',xx,1.02+h*.17,-.72,[(.001,0),(.24,0),(.24,.15),(.001,.15)],14,'#d8b070') for h in range(1+r3.randrange(3))]
            else: [g.box('plain',xx-.1+a*.2,1.02,-.7+b*.2,.16,.12,.16,r3.choice(['#f3ead2','#e8b0a0','#a8c890']),sub=9) for a in(0,1) for b in(0,1)]
        g.lathe('wood',W/2-.2,0,.55,[(.001,0),(.34,0),(.42,.6),(.38,.6),(.001,.5)],12,'#b98a4a');[g.lathe('plain',W/2-.2+.2*cos(a),.62,.55+.2*sin(a),[(.001,-.09),(.09,0),(.06,.08),(.001,.1)],8,['#e8482a','#f07a1c'][int(a)%2]) for a in(0,1,2.1,3.1,4.2,5.2)]
    B(x-1.0,z,1.4,W/2);C((x+.6,z-W/2+.25,.42,-1,1.2))
for i,(z,c) in enumerate(((56,'#a83244'),(50.6,'#f0e2c4'),(45.2,'#2f5a94'),(39.8,'#b8402e'),(34.4,'#e0a63a'),(29,'#3f7a5c'))): stall(z,c,i)
B(W_(45)-3.2,42,.3,18)
# lanterns on ropes over the way
def rope(a,b,n,sag,cs,R=.26):
    a,b=np.array(a,float),np.array(b,float);P=[a+(b-a)*t-np.array([0,4*sag*t*(1-t),0]) for t in np.linspace(0,1,n+1)];[g.bar('metal',p,q,.03,.03,'#2a2018') for p,q in zip(P,P[1:])];[paper(p[0],p[1]-.42,p[2],R,cs[i%len(cs)]) for i,p in enumerate(P[1:-1])]
for z in(59,53,47.6,42.4,37,31.6,26): g.box('wood',7.35,0,z,.2,4.9,.2,DARKW,sub=2);C((7.35,z,.12,-1,4));rope((W_(z)-2.6,3.9,z+(1 if int(z)%2 else -1)),(7.3,4.8,z),6,.75,['#d8180a','#f0b050'])
g.box('wood',0,0,64.8,.1,.1,.1)
def torii(x,z,y,w=9.,h=6.2,ry=0):
    with g.push(x,y,z,ry):
        for s in(-1,1): g.lathe('plain',s*w/2,0,0,[(.42,0),(.42,.5),(.30,.55),(.27,h)],14,RED);g.lathe('stone',s*w/2,0,0,[(.5,0),(.5,.4),(.4,.5)],14,ST)
        g.box('plain',0,h-1.25,0,w+.9,.42,.34,RED,sub=1);n=10
        for i in range(n): a,b=-(w/2+1.5)+(w+3)*i/n,-(w/2+1.5)+(w+3)*(i+1)/n;q=lambda x:h+.5*(abs(x)/(w/2+1.5))**2.4;g.bar('plain',(a,q(a),0),(b,q(b),0),.5,.42,RED,up=(0,1,0));g.bar('plain',(a,q(a)+.32,0),(b,q(b)+.32,0),.8,.24,'#2f3640')
        g.box('plain',0,h-.85,0,.7,.75,.2,'#2f3640',sub=9)
    for s in(-1,1): C((x+s*w/2*cos(ry),z,.5,y-1,y+7))
torii(0,61.5,0,11.4,6.6);torii(float(pc(-12)),-13.2,Y1,8.6,6.4);torii(0,-77.2,20,9.6,6.6)
# ---- the round arena
AX,AZ=0.,-38.
def arena():
    with g.push(AX,Y1,AZ):
        R=6.6;q=[(0,.9,0)]+[(R*cos(t),.9,R*sin(t)) for t in np.linspace(0,2*pi,49)];g.add('slabs',q,[(0,1,0)]*50,[(p[0]/2.4,p[2]/2.4) for p in q],[(0,i+1,i) for i in range(1,49)],'#e6dccb',2)
        for a,b in((R-.5,R-.42),): kring(a,b,.905,'#a08c70')
        for a,b in((R-.02,R+.18),): kring(a,b,.93,'#d8cdb8','stone')
        g.lathe('rough',0,0,0,[(R+.12,0),(R+.12,.93)],48,'#d8d0c0',uvs=14) if 0 else lring(R+.12,0,.93,'moss','#dcd8cc')
        for i in range(3): g.box('slabs',0,-.1,R+1.35-i*.4,2.6,.1+.24*(i+1),.42,'#dccfba',skip='u',sub=1)
        ga=.30
        for k in range(3):
            r0,r1,h=9.3+k*1.25,9.3+(k+1)*1.25,.5*(k+1);n=40;A=np.linspace(pi/2+ga,pi/2+2*pi-ga,n+1)
            for a,b in zip(A,A[1:]):
                P=lambda rr,t,y:(rr*cos(t),y,rr*sin(t));g.quad('wood',P(r1,b,h),P(r1,a,h),P(r0,a,h),P(r0,b,h),'#b5703a',sub=1.2);g.quad('wood',P(r0,b,h-.12),P(r0,a,h-.12),P(r0,a,h),P(r0,b,h)) if 0 else g.quad('wood',P(r0,a,h-.16),P(r0,b,h-.16),P(r0,b,h),P(r0,a,h),'#8a4a26',sub=1.2);g.quad('plain',P(r0+.25,a,h-.5),P(r0+.25,b,h-.5),P(r0+.25,b,h-.14),P(r0+.25,a,h-.14),'#4a2614',sub=1.2)
                floor('flat',[(AX+r0*cos(a),AZ+r0*sin(a)),(AX+r0*cos(b),AZ+r0*sin(b)),(AX+r1*cos(b),AZ+r1*sin(b)),(AX+r1*cos(a),AZ+r1*sin(a))],Y1+h)
            for t in A[::4]: g.box('plain',(r0+.12)*cos(t),h-.42,(r0+.12)*sin(t),.24,.3,.24,GOLD if 0 else '#c4702c',sub=9)
        RR=13.05;A=np.linspace(pi/2+ga,pi/2+2*pi-ga,33);pt=[(RR*cos(t),RR*sin(t)) for t in A]
        for a,b in zip(A,A[1:]): g.quad('rough',(RR*cos(b),-.2,RR*sin(b)),(RR*cos(a),-.2,RR*sin(a)),(RR*cos(a),1.5,RR*sin(a)),(RR*cos(b),1.5,RR*sin(b)),'#c8beaa',sub=1.2)
        for i,(p,q) in enumerate(zip(pt,pt[1:])):
            for yy,t in((2.35,.12),(1.95,.09)): g.bar('plain',(p[0],yy,p[1]),(q[0],yy,q[1]),t,t,RED)
            if i%2==0: g.lathe('plain',p[0],1.4,p[1],[(.13,0),(.13,1.05)],8,RED);g.lathe('metal',p[0],2.44,p[1],[(.16,0),(.16,.08),(.1,.12),(.14,.2),(.001,.3)],8,GOLD)
            a=(A[i]+A[i+1])/2;l=math.dist(p,q);B(AX+RR*cos(a),AZ+RR*sin(a),l/2+.05,.12,float(-a+pi/2),Y1-1,Y1+4)
        for s in(-1,1):
            t=pi/2-s*ga;m=lambda rr:(rr*cos(t),rr*sin(t));a,b=m(9.3),m(13.05);g.box('wood',(a[0]+b[0])/2,0,(a[1]+b[1])/2,.1,.1,.1);q=[(a[0],0,a[1]),(b[0],0,b[1]),(b[0],1.5,b[1]),(a[0],.5,a[1])];g.quad('wood',*q,'#8a4a26',sub=1.2);g.quad('wood',*[q[1],q[0],q[3],q[2]],'#8a4a26',sub=1.2);B(AX+(a[0]+b[0])/2,AZ+(a[1]+b[1])/2,1.9,.12,float(-t),Y1-1,Y1+1.4);g.lathe('plain',b[0],0,b[1],[(.24,0),(.24,2.5)],10,RED);g.lathe('metal',b[0],2.5,b[1],[(.28,0),(.28,.1),(.18,.16),(.26,.3),(.001,.5)],10,GOLD)
        for k,t in enumerate((pi/4,3*pi/4,5*pi/4,7*pi/4)):
            x,z=13.5*cos(t),13.5*sin(t);g.box('stone',x,-.3,z,1.2,2.4,1.2,ST,sub=1);g.lathe('plain',x,2.1,z,[(.24,0),(.22,6.2)],12,RED);g.lathe('metal',x,8.3,z,[(.30,0),(.32,.14),(.16,.22),(.28,.42),(.24,.6),(.08,.72),(.001,1.0)],12,GOLD);s=-1 if x>0 else 1;g.bar('plain',(x-s*.2,7.5,z),(x+s*2.0,7.5,z),.16,.16,RED);g.lathe('metal',x+s*2.0,7.4,z,[(.12,0),(.12,.2)],8,GOLD)
            for j in range(6):
                y0,y1=7.3-j*.66,7.3-(j+1)*.66;w=lambda y:.10*math.sin(y*1.7+k);q=[(x+s*.5,y1,z+w(y1)),(x+s*1.75,y1,z+w(y1)+.04),(x+s*1.75,y0,z+w(y0)+.04),(x+s*.5,y0,z+w(y0))];g.quad('plain',*q,'#f2b326',sub=1);g.quad('plain',*[q[1],q[0],q[3],q[2]],'#f2b326',sub=1)
        # the drum
        with g.push(-8.0,1.0,-8.6,.76):
            for s in(-1,1):
                for q in(-1,1): g.bar('wood',(s*.95,-.35,q*.75),(s*.55,1.05,q*.35),.2,.2,'#a8562a')
            g.bar('wood',(-.8,.35,.6),(.8,.35,.6),.14,.14,'#a8562a');g.bar('wood',(-.8,.35,-.6),(.8,.35,-.6),.14,.14,'#a8562a')
            with g.push(0,1.75,0,0,1,ax=((1,0,0),(0,0,1),(0,-1,0))): g.lathe('wood',0,-.85,0,[(.82,0),(1.0,.45),(1.05,.85),(1.0,1.25),(.82,1.7)],24,'#b8321f',uvs=3);[g.lathe('plain',0,yy,0,[(.001,0),(.84,0)] if yy<0 else [(.84,0),(.001,0)],24,'#f2e6cc') for yy in(-.86,.86)];[g.lathe('metal',.86*cos(t),yy,.86*sin(t),[(.001,-.05),(.05,0),(.001,.05)],6,'#2a2420') for t in np.linspace(0,2*pi,25)[:-1] for yy in(-.78,.78)]
    floor('flat',[(AX+6.7*cos(t),AZ+6.7*sin(t)) for t in np.linspace(0,2*pi,37)[:-1]],Y1+.9);floor('ramp',[(AX-1.3,AZ+8.2),(AX+1.3,AZ+8.2),(AX+1.3,AZ+6.4),(AX-1.3,AZ+6.4)],0,z0=AZ+8.2,z1=AZ+6.6,y0=Y1,y1=Y1+.9)
    # the raised round stops who does not take the steps
    for t in np.linspace(0,2*pi,41)[:-1]:
        if abs((t-pi/2+pi)%(2*pi)-pi)>.24: B(AX+6.55*cos(t),AZ+6.55*sin(t),.56,.12,float(-t+pi/2),Y1-1,Y1+.6)
def kring(a,b,y,c,mat='plain'):
    n=48;A=np.linspace(0,2*pi,n+1);P=[(rr*cos(t),y,rr*sin(t)) for rr in(a,b) for t in A];g.add(mat,P,[(0,1,0)]*len(P),[(p[0]/2.6,p[2]/2.6) for p in P],[f for i in range(n) for f in((i,i+1,n+1+i+1),(i,n+1+i+1,n+1+i))],c,2)
def lring(R,y0,y1,mat,c):
    A=np.linspace(0,2*pi,49)
    for a,b in zip(A,A[1:]): g.quad(mat,(R*cos(b),y0,R*sin(b)),(R*cos(a),y0,R*sin(a)),(R*cos(a),y1,R*sin(a)),(R*cos(b),y1,R*sin(b)),c,uv=(-b*R/2.2,y0/2.2,-a*R/2.2,y1/2.2),sub=1.2)
arena();marks['arena']=[AX,Y1+.9,AZ];marks['drum']=[-8,Y1+1,AZ-8.6]
# ---- the tower of fifty floors
PX,PZ=0.,-105.
def pagoda():
    with g.push(PX,20.,PZ):
        P=1.5;W0=13.4;g.box('rough',0,-1,0,W0+4.6,1+P,W0+4.6,'#d2cabb',skip='u',sub=1);ns=8
        for i in range(ns): g.box('slabs',0,-.4,(W0+4.6)/2+(ns-i)*.38-.1,7.2,.4+P*(i+1)/(ns+.0),.38,'#dccfba',skip='ub',sub=1)
        for t in(-1,1): g.box('stone',t*3.9,-.4,(W0+4.6)/2+1.7,.7,1.6,3.5,ST,sub=1)
        y=P;w=W0
        for i in range(8):
            h=3.6 if i==0 else (1.5 if i==1 else 2.35);n=3
            for k in range(4):
                with g.push(0,y,0,k*pi/2):
                    g.quad('plain',(-w/2,0,w/2),(w/2,0,w/2),(w/2,h,w/2),(-w/2,h,w/2),'#5a2a18',sub=1.4);cols=[-w/2+w*j/n for j in range(n+1)]
                    for j,(a,b) in enumerate(zip(cols,cols[1:])):
                        if i==0 and k==0 and j==1: g.quad('pdoor',(a+.3,0,w/2+.1),(b-.3,0,w/2+.1),(b-.3,3.1,w/2+.1),(a+.3,3.1,w/2+.1),uv=(0,0,1,1),sub=1.2)
                        else: y0,y1=(1.0,2.8) if i==0 else((.3,1.1) if i==1 else(.75,1.85));shoji(a+.42,b-.42,y0,y1,w/2+.06,'#ffc472');[g.box('plain',(a+b)/2,yy,w/2+.08,b-a-.6,.1,.12,'#7a3418',sub=2) for yy in(y0-.1,y1)]
                    for x in cols[:-1]: g.lathe('plain',x,0,w/2+.12,[(.30 if i==0 else .19,0),(.30 if i==0 else .19,h)],10,RED);i==0 and g.lathe('stone',x,0,w/2+.12,[(.42,0),(.42,.2),(.32,.28)],10,ST);[g.box('plain',x,h-.3+q*.14,w/2+.3,.4+q*.35,.13,.5,'#c4632a',sub=9) for q in range(3)]
                    if i>1: # a rail all around
                        a=w/2+.62;g.quad('wood',(-a,0,a),(a,0,a),(w/2,0.02,w/2),(-w/2,0.02,w/2),'#8a4a26',sub=1.4);[g.bar('plain',(-a,v,a),(a,v,a),.08,.08,'#9a3a20') for v in(.25,.45,.66)];[g.box('plain',-a+2*a*j/6,0,a,.1,.72,.1,'#9a3a20',sub=9) for j in range(7)]
            y+=h; W2=w-(.25 if i==0 else 1.0); over=2.35
            with g.push(0,0,0): croof(w+2*over,w+2*over,(W2+.6 if i<7 else .5),(W2+.6 if i<7 else .5),y+.35,1.35 if i<7 else 3.4,.62,16,5,1,1.5)
            if i<7: y+=1.55
            else: y+=3.6
            w=W2
        g.box('metal',0,y-.2,0,1.5,.5,1.5,GOLD,sub=1);g.lathe('metal',0,y+.3,0,[(.62,0),(.5,.3),(.18,.4),(.16,.8)]+[q for j in range(5) for q in((.16,.9+j*.55),(.62-j*.07,1.0+j*.55),(.62-j*.07,1.14+j*.55),(.16,1.24+j*.55))]+[(.12,3.8),(.34,4.2),(.3,4.6),(.06,5.2),(.001,6.0)],14,GOLD)
    B(PX,PZ,W0/2+.3,W0/2+.3,0,19,60);a=(W0+4.6)/2;floor('flat',[(PX-a,PZ+a),(PX+a,PZ+a),(PX+a,PZ-a),(PX-a,PZ-a)],20+P);floor('ramp',[(PX-3.6,PZ+a+3),(PX+3.6,PZ+a+3),(PX+3.6,PZ+a-.1),(PX-3.6,PZ+a-.1)],0,z0=PZ+a+3,z1=PZ+a,y0=20,y1=20+P)
    for x,z,hw,hd in((PX-a,PZ,.1,a),(PX+a,PZ,.1,a),(PX,PZ-a,a,.1),(PX-(a+3.6)/2,PZ+a,(a-3.6)/2,.1),(PX+(a+3.6)/2,PZ+a,(a-3.6)/2,.1)): B(x,z,hw,hd,0,18,20.8)
pagoda();marks['tower']=[PX,21.5,PZ+8]
for s in(-1,1): slantern(s*5.4,-91.5,20,1.3);slantern(s*12.8,-85,20,1.2)
# ---- posts to train on, beside the arena
marks['dummy']=[]
for x,z in((-11.4,-20.6),(-8.6,-19.4),(11.4,-20.6),(8.8,-19.4)): marks['dummy'].append([x,Y1,z]);C((x,z,.32,Y1-1,Y1+2))
# ---- rocks, ferns, maples
def rock(x,y,z,s,seed,c='#cfcfc6'):
    q=random.Random(seed);n,m=9,6;V=[];ph=[q.uniform(0,6.28) for _ in range(6)]
    for j in range(m+1):
        for i in range(n+1):
            a=2*pi*(i%n)/n;e=-.5+(j/m)*(pi/2+.5);d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);k=1+.22*math.sin(3*a+ph[0])*cos(e)+.16*math.sin(5*a+ph[1]+e*3)+.12*math.sin(e*5+ph[2]);V.append(d*k*np.array([1.15,.8,1.])*s)
    V=np.array(V);w=n+1;F=[f for j in range(m) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))]
    with g.push(x,y,z,q.uniform(0,6.28)):
        for f in F:
            p=V[list(f)];nn=np.cross(p[1]-p[0],p[2]-p[0]);l=np.linalg.norm(nn)
            if l>1e-6: nn/=l;p,nn=(p,nn) if nn@p.mean(0)>0 else (p[::-1],-nn);ax=np.argmax(np.abs(nn));U=p[:,[2,1]] if ax==0 else (p[:,[0,2]] if ax==1 else p[:,[0,1]]);g.add('moss',p,[nn]*3,U/2.2+[q.random(),q.random()],[(0,1,2)],c)
q=random.Random(4)
for i in range(74):
    z=q.uniform(-2,66);s=q.choice([-1,1]);x=float(SX(z))+s*(float(SW(z))+q.uniform(-.9,1.3)); 
    if abs(z-23)<2.6 and abs(x-15)>3: continue
    if x<8.6 or(x>19.6 and 6<z<44): continue
    rock(x,float(hill(x,z))-.25,z,q.uniform(.5,1.35),i)
for i in range(16): z=q.uniform(4,62);x=float(SX(z))+q.uniform(-2,2);rock(x,float(SYy(z))-.5,z,q.uniform(.4,.8),200+i)
for x,z,s in((9.6,-2.2,1.9),(11.4,-1.2,1.6),(23.4,-1.6,2.2),(21.6,-.6,1.4),(12.9,.2,1.1),(20.2,.6,1.0),(25.8,-3.4,2.4)): 
    for h in(0,2.4,4.9,7.4): rock(x+q.uniform(-.4,.4),-1.6+h,z-h*.06,s*q.uniform(.9,1.2),int(x*10+h))
def fern(x,y,z,s=1,n=9,col='#d8ffb0'): [g.card(x+cos(a)*.24*s,y+.26*s,z+sin(a)*.24*s,.62*s,.8*s,a+pi/2,.75,12,lin(hexc(col))[None]*q.uniform(.6,.95),nrm=(cos(a)*.5,.8,sin(a)*.5)) for a in np.linspace(0,2*pi,n)[:-1]]
def free(x,z,pad=.8):
    if abs(x-float(pc(z)))<float(pw(z))+pad and z>-125: return False
    if z>-6 and abs(x-float(SX(z)))<float(SW(z))+.3: return False
    if 19.5<x<48 and 5.5<z<44.5: return False
    for a,b,hw,hd,_ in SH:
        if abs(x-a)<hw+1.2 and abs(z-b)<hd+1.2: return False
    if -16.4<x<-9 and 1<z<9: return False
    return True
for i in range(210):
    z=q.uniform(-78,64);s=q.choice([-1,1]);x=float(pc(z))+s*(float(pw(z))+.9+abs(q.gauss(0,1))*3)
    if s<0 and z>25: x-=4
    if free(x,z,.7): (fern(x,float(hill(x,z)),z,q.uniform(.7,1.3)) if q.random()<.6 else bush(g,x,float(hill(x,z))+.35,z,.7,.42,.7,q.choice([[4,5],[14],[10,2],[10]]),16,r,(.36,.6)))
def maple(x,z,h,rad,y=None): y=float(hill(x,z)) if y is None else y;leaftree(g,x,y-.1,z,h,rad,[15,15,11],r,130,trunk='#5a4030');C((x,z,.28,y-1,y+3))
for a in((10.3,30,4.8,2.2),(24.4,39,5.6,2.6,1.4),(-12.4,-8,5.4,2.5),(12.6,-10.6,5.2,2.4),(-12.6,-84.5,5.4,2.4,20),(12.8,-118,5.6,2.5,20),(-12.8,-119,5.6,2.6,20),(43.6,9.6,5.2,2.3,1.4),(-14,12.4,5.,2.3)): maple(*a[:4],*(a[4:] or (None,)))
# ---- bamboo
def bamboo(x,z,h,far=0):
    y=float(hill(x,z))-.2;a=q.uniform(0,6.28);l=q.uniform(.02,.10)*h;n=4 if not far else 2;R=q.uniform(.05,.085);P=[(x+cos(a)*l*(t**2),y+h*t,z+sin(a)*l*(t**2)) for t in np.linspace(0,1,n)];c=q.choice(['#6f9a3a','#86a844','#5f8a36','#98b050']);g.tube('plain',P,[R*(1-.55*t) for t in np.linspace(0,1,n)],5 if not far else 3,c)
    if not far: [g.lathe('plain',x+cos(a)*l*t*t,y+h*t,z+sin(a)*l*t*t,[(R*1.25,0),(R*1.25,.03)],5,'#c8cf86') for t in np.arange(.08,.7,.62/h*1.1)]
    for i in range(10 if not far else 5): t=q.uniform(.45,1.);w=q.uniform(1.0,1.75)*(1 if not far else 1.7);b=q.uniform(0,6.28);d=q.uniform(.2,.9);p=(x+cos(a)*l*t*t+cos(b)*d,y+h*t,z+sin(a)*l*t*t+sin(b)*d);g.card(*p,w,w,b+pi/2,q.uniform(-.3,.5),13,lin(hexc(q.choice(['#b9c98a','#a9c088','#c8cc8c'])))[None]*q.uniform(.6,1.),nrm=(cos(b)*.6,.7,sin(b)*.6),roll=q.uniform(-.6,.6))
nb=0
for _ in range(9000):
    z=q.uniform(-134,64);s=q.choice([-1,-1,1]);d=abs(q.gauss(0,1))*9;x=float(pc(z))+s*(float(pw(z))+1.4+d+(4.6 if s<0 and z>24 else 0))
    if abs(x)>61 or not free(x,z,1.3): continue
    if s>0 and z>-4 and x<49: 
        if q.random()<.8: continue
    if z<-124.5 and abs(x)<16 and q.random()<.5: continue
    bamboo(x,z,q.uniform(7.5,12.5),d>13 or nb>300);nb+=1
    if nb>=700: break
gate(0,65.6,0,24,pi,2); gate(0,-123.9,20,12,0,4); marks['gates']=[[0,0,63.1,'Central Station','central'],[0,20,-122.5,'Frost Peak','frost']]
marks['stream']=[[round(float(SX(z)),2),z,round(float(SYy(z)),2),round(float(SW(z))+.9,2)] for z in np.arange(-3.4,74,2.)];marks['fall']=[17,FY-.25,-3.0,-1.7,5.4]
# ---- far away: misty hills and the sea of trees
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);b=hill(np.clip(x,-60,60),np.clip(z,-138,66));e=np.maximum(np.abs(x)-60,0);n=np.maximum(-138-z,0);so=np.maximum(z-66,0);f=1+.3*np.sin(x*.019+1.)*np.sin(z*.023)+.2*np.sin(x*.041)*np.sin(z*.037+2);y=b+(np.minimum(e,220)*.22+np.minimum(n,240)*.12)*f;y=np.where(x>60,b+(np.minimum(e,34)*.5+e*.1)*f,y);return y*(1-ss(0,160,so))-14*ss(0,160,so)
def patch(x0,x1,z0,z1,st):
    X,Z=np.meshgrid(np.arange(x0,x1+.1,st),np.arange(z0,z1+.1,st));Y=hh(X,Z);n,m=X.shape
    if st>9: Y=Y-14*ss(0,60,np.minimum(np.minimum(X+240,240-X),np.minimum(Z+320,200-Z))+30)-1.5
    N=np.stack([hh(X-1.5,Z)-hh(X+1.5,Z),np.full_like(X,3.),hh(X,Z-1.5)-hh(X,Z+1.5)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);c=P[F].mean(1);core=(abs(c[:,0])<60)&(c[:,2]>-138)&(c[:,2]<66);F=F[~core];u=np.unique(F);mp=np.zeros(len(P),int);mp[u]=np.arange(len(u));vn=(.75+.4*(np.sin(P[:,0]*.031+P[:,2]*.017)*np.sin(P[:,2]*.043-P[:,0]*.011)*.5+.5))[:,None];g.add('forest',P[u],N[u],(P[u][:,[0,2]]*[1,-1])/14,mp[F],(lin(hexc('#f2e4b8'))*vn)[u])
patch(-240,240,-320,200,10.);patch(-880,880,-1040,640,44.)
for k,(R0,hgt,c) in enumerate(((330,64,'#7a83a6'),(470,105,'#8f90b4'),(640,160,'#a59dc0'))):
    A=np.linspace(-pi*1.2,pi*.2,220);hs=hgt*(.55+.45*np.sin(A*5+k*2)*np.sin(A*11.3+k)+.18*np.sin(A*23+k*3));P=[];n=len(A)
    for rr,f in((R0,0.),(R0+hgt*.9,1.),(R0+hgt*1.8,0.)): P+=[(cos(a)*rr,-16+max(6,h)*f,sin(a)*rr-30) for a,h in zip(A,hs)]
    P=np.array(P);F=[f for j in range(2) for i in range(n-1) for f in((j*n+i,(j+1)*n+i,(j+1)*n+i+1),(j*n+i,(j+1)*n+i+1,j*n+i+1))];t=np.cross(P[F[0][1]]-P[F[0][0]],P[F[0][2]]-P[F[0][0]]);F=[(a,c_,b) for a,b,c_ in F] if t[1]<0 else F;g.add('plain',P,[(0,1,.2)]*len(P),[(0,0)]*len(P),F,c)
SUNRECT=(-30.,50.,-126.,68.,16)
def top(x,z):
    y=np.where(np.abs(x-pc(z))<pw(z)+.8,py(z),hill(x,z));y=np.where((x>21)&(x<29)&(z>14)&(z<36),1.42,y);y=np.where(np.hypot(x-AX,z-AZ)<6.8,Y1+.9,y);return y

BOX=[(28.8,41.2,2.3,6.6,16.4,33.6,(.62,.42,.24))]
