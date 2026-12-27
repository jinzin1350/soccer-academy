# Frost Peak: a frozen lake, a skate chalet, the ice hall, a cable car up to the peak and a long sledge run down.
import sport; from sport import *
rnd=random.Random(5);r=random.Random(12);SUN=[.60,.58,.42];SKY=[.60,.78,1.05];HOR=[.92,.98,1.08]
IP=lambda z,Z,V:np.interp(-np.asarray(z,float),[-a for a in Z],V)
ZS=[66,40,20,0,-20,-34];sm=lambda z,V:(IP(np.asarray(z,float)+3,ZS,V)+IP(z,ZS,V)+IP(np.asarray(z,float)-3,ZS,V))/3
def pc(z): return sm(z,[0,0,1.6,.2,-3.6,-4.])
def py(z): return IP(z,[66,2,-30,-60],[0,0,3.2,3.2])
def pw(z): return IP(z,[66,44,36,22,14,-26,-33],[4.4,4.4,5.4,5.4,4.3,4.3,5.5])
K.H=staticmethod(py);K.cx=staticmethod(pc);PLY=3.2;AY=5.2;SY=6.4;PY=30.;IC=-2.
marks.update(cell=34,mid=[30,-20],farat=150,spawn=[0,0,58,pi],name='Frost Peak')
TI='#d98a3e';TD='#a85f26';SN='#ffffff';DK='#22272d';GR='#3a4048'
zs=np.arange(66,-36,-1.);fl.append(dict(k='strip',z0=66.,st=-1.,x0=[round(float(pc(z)-pw(z)),2) for z in zs],x1=[round(float(pc(z)+pw(z)),2) for z in zs],y=[round(float(py(z)),3) for z in zs]))
# ================= the land
LX,LZ,LA,LB=36.,3.,27.,33.
def lk(x,z): return (np.abs((x-LX)/LA)**2.6+np.abs((z-LZ)/LB)**2.6)**(1/2.6)   # below 1 is the lake
CT=[(112,17),(116,30),(108,45),(94,48),(84,39),(89,26),(96,13),(88,1),(77,-3),(66,3),(55,6)]
def cr_(P,n):   # a smooth line through points
    P=np.array([2*np.array(P[0])-P[1]]+list(P)+[2*np.array(P[-1])-P[-2]],float);o=[]
    for i in range(1,len(P)-2):
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*P[i])+(P[i+1]-P[i-1])*t+(2*P[i-1]-5*P[i]+4*P[i+1]-P[i+2])*t*t+(3*P[i]-P[i-1]-3*P[i+1]+P[i+2])*t**3))
    return np.array(o+[P[-2]])
TR=cr_(CT,24);sl=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(TR,axis=0).T))]);nn=int(sl[-1]);q=np.linspace(0,sl[-1],nn+1);TR=np.stack([np.interp(q,sl,TR[:,k]) for k in(0,1)],1);LE=sl[-1]
SH_=float(q[np.argmax(lk(TR[:,0],TR[:,1])<1.0)]);u=np.clip(q/SH_,0,1);TY=PY+(IC-.05-PY)*(u*.92+.08*(u-np.sin(2*pi*u)/2/pi)) ;TY=np.where(q>SH_,IC+.02,TY)
def track(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);d=np.full(x.shape,1e9);a=np.zeros(x.shape);b=np.zeros(x.shape)
    for i in range(0,len(TR),2): e=(x-TR[i,0])**2+(z-TR[i,1])**2;d=np.minimum(d,e);w=1/(e+.6)**2.5;a+=w*TY[i];b+=w
    return np.sqrt(d),a/b
VY=-36.
rs=np.random.RandomState(12);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z)
    zz=np.clip(z,-40,66);yp=py(zz);W=np.maximum(pc(zz)-pw(zz)-x,0);E_=np.maximum(x-pc(zz)-pw(zz),0);bump=.35*np.sin(x*.42+1)*np.sin(z*.37)+.25*np.sin(x*.9)*np.sin(z*.8+2)
    # to the west: a shelf for the chalet, then the cliff
    wsh=np.interp(-z,[-50,-42,-20,-12],[5,17,17,6.5]);we=yp+.25+W*.05+bump*ss(0,4,W)+24*ss(wsh,wsh+13+3*np.sin(z*.21),W)+np.clip(W-wsh-12,0,110)*(.42+.12*fn(x*2,z*2))
    # to the east: down to the lake, or woods in the south
    ea=yp+.2+np.minimum(E_,9)*.10+bump*ss(0,4,E_);l=lk(x,z);ea=np.where(z>LZ+LB*.55,np.maximum(ea,0)+ss(6,30,E_)*2.4,ea)
    y=np.where(W>0,we,ea);y=np.where((W<=0)&(E_<=0),yp-.3,y)
    # behind the place: cliffs around the ice hall
    n=np.maximum(-34-z,0);cl=np.maximum(np.maximum(-25.5-x,0),np.maximum(-112-z,0));pl=PLY-.3+0*x;pl=np.where(cl>0,PLY+27*ss(0,13+3*np.sin(z*.2+x*.17),cl)+np.clip(cl-12,0,110)*(.42+.12*fn(x*2,z*2)),pl)
    # the mound of the cable car, between hall and valley
    mo=(1-ss(9.6,15.5,np.abs(x-36)))*(1-ss(8.6,13.5,np.abs(z+66.5)));pl=np.maximum(pl,PLY-.3+(SY-.35-PLY+.3)*mo+0*x);pl=np.where((x>16.5)&(x<26)&(z<-59),np.maximum(pl,PLY+1.6*ss(16.5,20,x)+bump),pl);pl=np.where((x>16)&(z<-78),pl+ss(-78,-96,z)*9*(1-ss(40,70,x)),pl)
    y=np.where(z<-34,np.where(z<-41,pl,y+(pl-y)*ss(-34,-41,z)),y)
    # the valley in the north-east
    v=ss(47,96,x)*ss(-26,-46,z);y=y*(1-v)+(VY+4)*v
    # the peak on the far side of the lake
    d=np.hypot((x-118)*1.0,(z-9)*.92);pk=PY-.3-(PY+34)*ss(8.6,98,d)*1.0;pk=np.where(d<66,PY-.3-33.*ss(8.6,66,d),-3.3-(VY*-1-3.3)*ss(66,116,d)*ss(100,140,x+0*z)*1.0);pk=pk+(bump*1.4+2.2*fn(x*2.4,z*2.4))*ss(9,20,d);sidex=ss(60,72,x)*(1-ss(-30,-46,z))
    far_e=ss(140,190,x);pk=pk*(1-far_e)+(VY+6*fn(x,z))*far_e;y=y*(1-sidex)+pk*sidex
    td,ty=track(x,z);k=(1-ss(3.0,24.,td))*ss(60,67,x);y=y*(1-k)+(ty-.12)*k
    # the lake itself
    y=np.where(l<1.6,np.minimum(y,IC-1.0+np.maximum(l-.96,0)*17),y)
    tt=np.clip(((x-12.3)*4.7+(z+25)*10)/122.,0,1);ch=np.hypot(x-12.3-4.7*tt,z+25-10*tt);y=np.where(ch<6.5,np.minimum(y,IC-.7+np.maximum(ch-3.4,0)*1.2),y)
    # south of the gate, and everything far off
    so=ss(66,130,z);y=y*(1-so)+(np.where(x<-20,y,VY))*so;return y
def tintsnow(P,N): return lin(hexc('#ffffff'))[None]*np.ones((len(P),1))
def land(x0,x1,z0,z1,st,core,sink=None):
    X,Z=np.meshgrid(np.arange(x0,x1+.01,st),np.arange(z0,z1+.01,st));Y=hh(X,Z);n,m=X.shape
    if sink: a,b,c,d=sink;Y=Y-10*ss(0,40,np.minimum(np.minimum(X-a,b-X),np.minimum(Z-c,d-Z))+24)-1.2
    P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]+1e-9);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);PP=P.reshape(-1,3);NN=N.reshape(-1,3);ce=PP[F].mean(1);F=F[~core(ce[:,0],ce[:,2])];s=NN[F][:,:,1].mean(1);fr=ss(120,420,np.hypot(PP[:,0],PP[:,2]))[:,None]
    low=ss(VY+22,VY+4,PP[:,1])[:,None]*ss(66,100,np.abs(PP[:,0]-10)+0*PP[:,1])[:,None];cs=(lin(hexc('#ffffff'))*(1-low)+lin(hexc('#a9bfb0'))*low)*(1-fr*.25)+lin(hexc('#b9d0ea'))*fr*.25;cc=np.ones((len(PP),3))*lin(hexc('#f2f4fa'))
    for mat,sel,col_,S in(('snow',s>=.80,cs,5.),('cliff',s<.80,cc,10.)):
        f=F[sel]
        if not len(f): continue
        u=np.unique(f);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));p=PP[u];U=np.stack([p[:,0]/S,-p[:,2]/S],1) if mat=='snow' else np.stack([(p[:,0]*.7+p[:,2]*.7)/S,(p[:,1]+p[:,2]*.12)/S],1);g.add(mat,p,NN[u],U,mp[f],col_[u],2 if mat=='snow' and st<4 else 0)
land(-64,152,-132,68,2.,lambda x,z:(lk(x,z)<.93)|((np.abs(x+4)<17)&(z<-63)&(z>-107)))
land(-260,360,-330,260,10.,lambda x,z:(x>-63)&(x<150)&(z>-130)&(z<66),sink=None);land(-900,980,-1060,700,44.,lambda x,z:(x>-250)&(x<350)&(z>-320)&(z<250),sink=(-260,360,-330,260))
# ================= snow that lies on things: a sheet with a round edge
def noise3(x,z): return .5*np.sin(x*2.1+1.3*np.sin(z*1.7))*np.sin(z*2.3+.7)+.3*np.sin(x*4.7+z*1.1)*np.sin(z*3.9)
def sheet(f,L1,L2,th=.42,n=24,m=16,edge=.55,mat='snow',sub=1,nz=.35):
    # f(u,v) gives the place under the snow; u,v run 0..1 over L1 x L2 metres; the edge goes down round to the thing under it
    ue=np.unique(np.concatenate([np.linspace(0,1,n+1),np.array([.05,.15,.4,.7,1.])*edge/L1,1-np.array([.05,.15,.4,.7,1.])*edge/L1]));ve=np.unique(np.concatenate([np.linspace(0,1,m+1),np.array([.05,.15,.4,.7,1.])*edge/L2,1-np.array([.05,.15,.4,.7,1.])*edge/L2]));U,V=np.meshgrid(ue,ve);P=f(U,V);e=1e-3;Du=f(np.minimum(U+e,1),V)-f(np.maximum(U-e,0),V);Dv=f(U,np.minimum(V+e,1))-f(U,np.maximum(V-e,0));N=np.cross(Dv,Du);N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-12;N*=np.sign(N[...,1:2]+1e-9)
    d=np.minimum(np.minimum(U,1-U)*L1,np.minimum(V,1-V)*L2);k=np.sqrt(np.clip(1-(1-np.clip(d/edge,0,1))**2,0,1));T_=th*k*(1+nz*noise3(U*L1,V*L2));out=np.zeros_like(P);du=Du/(np.linalg.norm(Du,axis=-1,keepdims=True)+1e-9);dv=Dv/(np.linalg.norm(Dv,axis=-1,keepdims=True)+1e-9);bu=np.where(U*L1<edge,-1,np.where((1-U)*L1<edge,1,0))*np.sin(np.clip(np.minimum(U,1-U)*L1/edge,0,1)*pi)*.12;bv=np.where(V*L2<edge,-1,np.where((1-V)*L2<edge,1,0))*np.sin(np.clip(np.minimum(V,1-V)*L2/edge,0,1)*pi)*.12
    P=P+N*T_[...,None]+du*bu[...,None]+dv*bv[...,None];P[...,1]-=.02;NN=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));NN/=np.linalg.norm(NN,axis=-1,keepdims=True)+1e-12;s=np.sign((NN*N).sum(-1,keepdims=True)+1e-12);NN=NN*s;b,a=U.shape;i=(np.arange(b-1)[:,None]*a+np.arange(a-1)).ravel();F=np.concatenate([np.stack([i,i+a,i+a+1],1),np.stack([i,i+a+1,i+1],1)]);PP=P.reshape(-1,3);k_=F[len(F)//4];t=np.cross(PP[k_[1]]-PP[k_[0]],PP[k_[2]]-PP[k_[0]]);F=F if t@NN.reshape(-1,3)[k_[0]]>0 else F[:,::-1];g.add(mat,PP,NN.reshape(-1,3),np.stack([U*L1/4,V*L2/4],-1).reshape(-1,2),F,SN,Q=PP+NN.reshape(-1,3)*.06)
def slabsnow(x,y,z,w,d,th=.16,ry=0.): 
    with g.push(x,y,z,ry): sheet(lambda u,v:np.stack([(u-.5)*w,0*u,(v-.5)*d],-1),w,d,th,max(2,int(w/.7)),max(2,int(d/.7)),min(.16,w*.3,d*.3),nz=.25)
def ridge(pts,w=.75,h=.55,y=None,n=6,seed=0,mat='snow'):   # a bank of snow along a line
    P=np.array(pts,float);L_=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]);k=max(2,int(L_[-1]/.55));s=np.linspace(0,L_[-1],k+1);P=np.stack([np.interp(s,L_,P[:,j]) for j in range(3)],1);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;S=np.stack([-T[:,2],0*s,T[:,0]],1);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-9;a=np.linspace(0,pi,n+1);kk=1+.30*np.sin(s*1.9+seed)*np.sin(s*.83+seed*2)+.16*np.sin(s*4.3+seed);kk[0]*=.5;kk[-1]*=.5
    Q=P[:,None]+S[:,None]*(np.cos(a)*w)[None,:,None]*(.85+.15*kk[:,None,None])+np.array([0,1,0])*(np.sin(a)**.8*h)[None,:,None]*kk[:,None,None]-np.array([0,.10,0]);N=np.cross(np.gradient(Q,axis=0),np.gradient(Q,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;c=Q-P[:,None]+[0,.05,0];N*=np.sign((N*c).sum(-1,keepdims=True)+1e-9);b=n+1;i=(np.arange(k)[:,None]*b+np.arange(n)).ravel();F=np.concatenate([np.stack([i,i+b,i+b+1],1),np.stack([i,i+b+1,i+1],1)]);PP=Q.reshape(-1,3);NN=N.reshape(-1,3);t=np.cross(PP[F[:,1]]-PP[F[:,0]],PP[F[:,2]]-PP[F[:,0]]);F=F if (t*NN[F[:,0]]).sum()>0 else F[:,::-1];g.add(mat,PP,NN,np.stack([np.repeat(s,b)/4,np.tile(a,k+1)*.3],1),F,SN)
def rockk(x,y,z,s,seed,snow=1):
    q=random.Random(seed);n,m=9,6;ph=[q.uniform(0,6.28) for _ in range(6)];V=[]
    for j in range(m+1):
        for i in range(n+1): a=2*pi*(i%n)/n;e=-.5+(j/m)*(pi/2+.5);d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);k=1+.22*math.sin(3*a+ph[0])*cos(e)+.16*math.sin(5*a+ph[1]+e*3)+.12*math.sin(e*5+ph[2]);V.append(d*k*np.array([1.15,.8,1.])*s)
    V=np.array(V);w=n+1;F=[f for j in range(m) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))]
    with g.push(x,y,z,q.uniform(0,6.28)):
        for f in F:
            p=V[list(f)];nq=np.cross(p[1]-p[0],p[2]-p[0]);l=np.linalg.norm(nq)
            if l<1e-6: continue
            nq/=l;p,nq=(p,nq) if nq@p.mean(0)>0 else (p[::-1],-nq)
            if snow and nq[1]>.62: continue
            ax=np.argmax(np.abs(nq));U=p[:,[2,1]] if ax==0 else (p[:,[0,2]] if ax==1 else p[:,[0,1]]);g.add('cliff',p,[nq]*3,U/3.2+[q.random(),q.random()],[(0,1,2)],'#eef0f6')
        if snow:   # a round cap of snow
            tj=[j for j in range(m+1)];P=[];N=[]
            for j in range(2,m+1):
                for i in range(n+1): p=V[j*w+i];d=p/np.linalg.norm(p);k=ss(2,3.6,j);P.append(p*(1.0+.02)+np.array([0,.17*s**.5*k,0])+d*.05*k);N.append(d*[.6,1.4,.6])
            F=[f for j in range(m-2) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))];P=np.array(P);t=np.cross(P[F[0][1]]-P[F[0][0]],P[F[0][2]]-P[F[0][0]]);F=F if t@N[F[0][0]]>0 else [f[::-1] for f in F];g.add('snow',P,N,P[:,[0,2]]/4,F,SN)
def fir(x,y,z,h,R,n=70,col=None,tiles=(0,0,0,1)):
    g.lathe('wood',x,y-.3,z,[(h*.030,0),(h*.022,h*.35)],7,'#5a4636');C((x,z,.32,y-1,y+4));w0=lin(hexc('#ffffff'))[None]
    for i in range(n):
        t=((i+.5)/n)**.82;yy=h*(.10+.86*t);Rr=R*(1-t)**.92+.10;a=i*2.39996+r.uniform(-.3,.3);w=max(.42,(Rr*1.0+.25));d=(cos(a),sin(a));g.card(x+d[0]*Rr*.56,y+yy-Rr*.20,z+d[1]*Rr*.56,w*1.0,w*1.18,np.arctan2(d[0],d[1])+r.uniform(-.2,.2),1.12+r.uniform(-.12,.16),r.choice(tiles),w0*r.uniform(.80,1.02)*(.72+.28*t),nrm=(d[0]*.6,.75,d[1]*.6),roll=pi+r.uniform(-.12,.12))
    for k in range(2): g.card(x,y+h*.94,z,h*.13,h*.22,k*pi/2,0,4,w0)
def far_fir(x,z,h,y=None):
    y=float(hh(x,z))-.5 if y is None else y;t=r.choice([4,5,6,7]);a=r.uniform(0,3);v=lin(hexc('#ffffff'))[None]*r.uniform(.78,1.02);[g.card(x,y+h*.48,z,h*.98,h,a+k*pi/2,0,t,v,nrm=(.2,.8,.3)) for k in range(2)]
def tim(a,b,w=.3,h=None,c=TI,up=(0,1,0)): g.bar('wood',a,b,w,h or w,c,up)
def lamp4(x,y,z,k=1.):   # a lantern with four panes
    g.box('metal',x,y,z,.40*k,.07*k,.40*k,DK,sub=9);g.box('lamp',x,y+.07*k,z,.28*k,.42*k,.28*k,'#ffd07a',sub=9)
    for a in(-1,1):
        for b in(-1,1): g.box('metal',x+a*.16*k,y+.07*k,z+b*.16*k,.045*k,.42*k,.045*k,DK,sub=9)
    for q in range(4):
        with g.push(x,y+.49*k,z,q*pi/2): g.quad('metal',(-.27*k,0,.27*k),(.27*k,0,.27*k),(.05*k,.22*k,.05*k),(-.05*k,.22*k,.05*k),DK,sub=9)
def stonepost(x,z,y,k=1.,lamp=1): g.box('fstone',x,y-.6,z,.86*k,1.75,.86*k,'#ffffff',skip='u',sub=.9);g.box('conc',x,y+1.15,z,1.04*k,.12,1.04*k,'#e8e6e4',sub=9);slabsnow(x,y+1.27,z,1.04*k,1.04*k,.20);B(x,z,.45*k,.45*k,0,y-2,y+1.5);lamp and lamp4(x,y+1.40,z,1.25)
def woodrail(pts,ys=None,snow=1,coll=1):
    for a,b in zip(pts,pts[1:]):
        a,b=np.array(a,float),np.array(b,float);l=np.linalg.norm(b-a);n=max(1,round(l/1.9));up=np.array([0,1,0.])
        for i in range(n+1): p=a+(b-a)*i/n;g.lathe('wood',p[0],p[1]-.4,p[2],[(.10,0),(.10,1.42)],8,TD);snow and g.lathe('snow',p[0],p[1]+1.02,p[2],[(.13,0),(.13,.05),(.09,.12),(.001,.15)],8,SN)
        for v in(.45,.82): tim(a+up*v,b+up*v,.10,.10,TD)
        if snow: ridge([tuple(a+up*.90),tuple(b+up*.90)],.09,.11,n=4,seed=a[0])
        if coll: m=(a+b)/2;t=(b-a)/l;B(m[0],m[2],l/2+.05,.12,float(np.arctan2(-t[2],t[0])),min(a[1],b[1])-1,max(a[1],b[1])+1.1)
# ================= the way
ground('psnow',lambda z:pc(z)-pw(z)-.6,lambda z:pc(z)+pw(z)+.6,66,-36,SN,dz=.8,dt=.8)
g.quad('psnow',(-24.6,PLY+.004,-33),(16,PLY+.004,-33),(16,PLY+.004,-62),(-24.6,PLY+.004,-62),SN,sub=.9);g.p[-1]['k']=2;floor('flat',[(-24.4,-33),(16,-33),(16,-62),(-24.4,-62)],PLY)
g.quad('psnow',(15.9,PLY+.004,-42),(33.6,PLY+.004,-42),(33.6,PLY+.004,-53),(15.9,PLY+.004,-53),SN,sub=.9);g.p[-1]['k']=2;floor('flat',[(15.8,-42.2),(33.4,-42.2),(33.4,-52.6),(15.8,-52.6)],PLY)
WL=lambda z:float(pc(z)-pw(z));EL=lambda z:float(pc(z)+pw(z))
def alongE(za,zb,off=.35,st=1.2): return [(EL(z)+off,float(py(z)),z) for z in np.arange(za,zb-.01,-st)]
def alongW(za,zb,off=.35,st=1.2): return [(WL(z)-off,float(py(z)),z) for z in np.arange(za,zb-.01,-st)]
ridge(alongW(64.6,41),.8,.62,seed=1);ridge(alongW(17.4,-32.5),.8,.62,seed=2);ridge(alongE(64.6,16.6),.8,.62,seed=3);ridge(alongE(9.6,-32.5),.62,.5,seed=4)
for P in(alongW(64.6,41),alongW(17.4,-32.5),alongE(64.6,16.6),alongE(9.6,-32.5)):
    for a,b in zip(P[::4],P[4::4]+([P[-1]] if (len(P)-1)%4 else [])): l=math.hypot(b[0]-a[0],b[2]-a[2]);B((a[0]+b[0])/2,(a[2]+b[2])/2,l/2+.05,.45,float(np.arctan2(-(b[2]-a[2]),b[0]-a[0])),min(a[1],b[1])-2,max(a[1],b[1])+1.0)
P=alongE(9.0,-32.,.9,1.);woodrail(P[::6]+[P[-1]],coll=0)
ridge([(-24.3,PLY,-33.4),(-16,PLY,-33.6),(-9.9,PLY,-33.2)],.7,.6,seed=5);ridge([(1.8,PLY,-33.2),(8.8,PLY,-33.6)],.7,.6,seed=6);ridge([(15.4,PLY,-33.5),(16.2,PLY,-36),(16.4,PLY,-41.6),(22,PLY,-42.0),(33.,PLY,-42.2),(33.7,PLY,-47),(33.6,PLY,-52)],.7,.6,seed=7);ridge([(-24.6,PLY,-34),(-25,PLY,-46),(-24.6,PLY,-60)],.8,.7,seed=8);ridge([(16.4,PLY,-61),(16.6,PLY,-53.4),(22,PLY,-53.2),(27.4,PLY,-53.4)],.7,.6,seed=9)
for x0,z0,x1,z1 in((-24.6,-33.4,-9.8,-33.4),(1.8,-33.4,8.9,-33.4),(16.3,-33.4,16.3,-42),(16.3,-42.1,33.7,-42.1),(33.6,-42,33.6,-53),(-24.8,-33,-24.8,-62),(16.4,-53,16.4,-62),(16.4,-53.2,27.8,-53.2)): l=math.hypot(x1-x0,z1-z0);B((x0+x1)/2,(z0+z1)/2,l/2,.4,0 if z0==z1 else pi/2,PLY-2,PLY+1.0)
# ================= the lake and its ice
A=np.linspace(0,2*pi,97)[:-1];co=lambda t,k:(LX+LA*k*np.sign(cos(t))*abs(cos(t))**(2/2.6),LZ+LB*k*np.sign(sin(t))*abs(sin(t))**(2/2.6))
XX,ZZ=np.meshgrid(np.arange(LX-LA-3,LX+LA+3.1,1.5),np.arange(LZ-LB-3,LZ+LB+3.1,1.5));P=np.stack([XX,0*XX+IC,ZZ],-1).reshape(-1,3);b=XX.shape[1];i=(np.arange(XX.shape[0]-1)[:,None]*b+np.arange(b-1)).ravel();F=np.concatenate([np.stack([i,i+b,i+b+1],1),np.stack([i,i+b+1,i+1],1)]);ce=P[F].mean(1);F=F[lk(ce[:,0],ce[:,2])<1.07];g.add('ice',P,[(0,1,0)]*len(P),P[:,[0,2]]/9,F,'#e8f2ff',2)
floor('flat',[co(t,1.0) for t in np.linspace(0,2*pi,49)[:-1]],IC,ice=1);marks['ice']=IC
# around it: snow on the shore, rocks with caps
for i in range(150):
    t=r.uniform(0,2*pi);k=r.uniform(1.0,1.10);x,z=co(t,k)
    if 4<z<18 and x<20: continue
    if x>58 and -8<z<14: continue
    if x<24 and -31<z<-20 and 0: continue
    if x<21 and z<-13: continue
    rockk(x,IC-.15+max(0,(k-1.0)*9),z,r.uniform(.45,1.35),i)
SB=np.array([[*co(t,1.01)] for t in A]);[ridge([(a,IC,b) for a,b in SB[i:j]],.9,.42,seed=i) for i,j in((0,12),(24,36),(60,72),(76,97)) if 1]
# the rink on the lake
RX_,RZ_,ra_,rb_=38.,3.,18.,10.5
ridge([(RX_+ra_*cos(t),IC,RZ_+rb_*sin(t)) for t in np.linspace(.12,2*pi-.12,90)],.62,.46,seed=3) if 0 else ridge([(RX_+ra_*cos(t),IC,RZ_+rb_*sin(t)) for t in np.linspace(pi+.14,3*pi-.14,90)],.62,.46,seed=3)
RED='#d23a30';BL_='#2a62c0';line([(RX_,RZ_-rb_+.6),(RX_,RZ_+rb_-.6)],IC+.012,.16,RED);line(arc(RX_,RZ_,2.6,0,2*pi,44),IC+.012,.12,RED);line([(RX_-.3,RZ_),(RX_+.3,RZ_)],IC+.013,.6,RED)
for s in(-1,1): X=RX_+s*13.2;line([(X,RZ_-3.2),(X,RZ_+3.2)],IC+.012,.12,RED);line([(RX_+s*5.4,RZ_-9.2),(RX_+s*5.4,RZ_+9.2)],IC+.012,.2,BL_);line(arc(X,RZ_,1.7,pi/2,3*pi/2) if s>0 else arc(X,RZ_,1.7,-pi/2,pi/2),IC+.012,.1,BL_)
def hgoal(x,z,y,ry):
    w,h,d=1.9,1.25,.85
    with g.push(x,y,z,ry):
        for s in(-1,1): g.tube('plain',[(s*w/2,0,0),(s*w/2,h/2,0),(s*w/2,h,0)],.045,8,RED);g.tube('plain',[(s*w/2,h,0),(s*w/2,h,-d*.4),(s*w/2,h*.5,-d*.8),(s*w/2,.03,-d)],.03,6,RED);g.tube('plain',[(s*w/2,.03,0),(s*w/2,.03,-d)],.03,6,RED)
        for q in((h,0),(h,-d*.4),(.03,-d)): g.tube('plain',[(-w/2,q[0],q[1]),(w/2,q[0],q[1])],.045 if q[1]==0 else .03,7,RED)
        for q in([(-w/2,.03,-d),(w/2,.03,-d),(w/2,h,-d*.4),(-w/2,h,-d*.4)],[(-w/2,h,-d*.4),(w/2,h,-d*.4),(w/2,h,0),(-w/2,h,0)],[(-w/2,0,0),(-w/2,0,-d),(-w/2,h,-d*.4),(-w/2,h,0)],[(w/2,0,-d),(w/2,0,0),(w/2,h,0),(w/2,h,-d*.4)]): g.quad('mesh',*q,col=SN,sub=2);g.quad('mesh',q[1],q[0],q[3],q[2],col=SN,sub=2)
hgoal(RX_-13.2,RZ_,IC,pi/2);hgoal(RX_+13.2,RZ_,IC,-pi/2)
marks['fields']=[dict(y=IC+.0,x0=RX_-ra_+.6,x1=RX_+ra_-.6,z0=RZ_-rb_+.6,z1=RZ_+rb_-.6,axis='x',goals=[[RX_-13.2,RZ_,-1],[RX_+13.2,RZ_,1]],gw=1.9,gh=1.25,n='The lake',puck=1,rx=ra_-.7,rz=rb_-.7)]
for s,z in((-1,13.8),(1,13.8)): bench(g,RX_+s*6,IC,RZ_+rb_+1.6,pi);B(RX_+s*6,RZ_+rb_+1.6,.9,.4,0,IC-1,IC+1)
# the jetty: planks over the shore, steps down to the ice
JZ0,JZ1=10.6,15.8;jx0=EL(13)-.3;jx1=9.6
for i in range(int((jx1-jx0)/.34)): x=jx0+.17+i*.34;g.box('wood',x,-.10,(JZ0+JZ1)/2,.31,.12,JZ1-JZ0,['#b9793f','#a96a34','#c48849'][i%3],sub=1.2)
for z in(JZ0+.2,JZ1-.2): tim((jx0,-.24,z),(jx1,-.24,z),.2,.3,TD)
floor('flat',[(jx0-.3,JZ1),(jx1,JZ1),(jx1,JZ0),(jx0-.3,JZ0)],.02)
for x in np.linspace(jx0+1.2,jx1-.1,3):
    for z in(JZ0,JZ1): g.lathe('wood',x,IC-1.4,z,[(.19,0),(.19,4.6)],10,TD);g.lathe('metal',x,.75,z,[(.20,0),(.20,.08)],10,GR);g.lathe('snow',x,1.18,z,[(.24,0),(.25,.09),(.17,.22),(.001,.28)],10,SN);C((x,z,.22,-3,1.3))
for z in(JZ0,JZ1): 
    for v in(.5,.9): tim((jx0+1.2,v,z),(jx1-.1,v,z),.1,.12,TD)
    B((jx0+1.2+jx1)/2,z,(jx1-jx0-1.2)/2,.12,0,-2.6,1.1);ridge([(jx0+1.2,.95,z),(jx1-.1,.95,z)],.09,.11,n=4,seed=z)
nst=10
for i in range(nst): g.box('wood',jx1+.17+i*.34,-.02-.2*(i+1),(JZ0+JZ1)/2,.36,.10,3.4,'#b9793f',sub=1.2);
for z in((JZ0+JZ1)/2-1.75,(JZ0+JZ1)/2+1.75): tim((jx1-.05,-.2,z),(jx1+3.45,IC-.05,z),.14,.34,TD);tim((jx1,.95,z),(jx1+3.4,IC+1.0,z),.1,.1,TD);[g.lathe('wood',jx1+q,(-.0-.59*q)-.1,z,[(.08,0),(.08,1.15)],8,TD) for q in(1.1,2.3,3.4)];B(jx1+1.7,z,1.75,.1,0,IC-1,1.)
floor('rampx',[(jx1-.02,JZ0+.9),(jx1+3.42,JZ0+.9),(jx1+3.42,JZ1-.9),(jx1-.02,JZ1-.9)],0,x0=jx1,x1=jx1+3.4,y0=.02,y1=IC);B(jx1,JZ0+.35,.12,.45,0,-1.,1.1);B(jx1,JZ1-.35,.12,.45,0,-1.,1.1)
# the second way to the ice, from the place in front of the hall
floor('flat',[(9.8,-24.5),(14.8,-24.5),(21,-14),(14,-10)],IC,ice=1)
n=26
for i in range(n): g.box('conc',12.3,PLY-1.4-.2*i-.2,-33.6+i*.36+.18,5.4,1.4,.37,'#eceef2',skip='u',sub=1.1);slabsnow(12.3,PLY-.2*i-.2+.0,-33.6+i*.36+.18,1.2,.34,.05) if i%5==2 else 0
floor('ramp',[(9.7,-33.7),(14.9,-33.7),(14.9,-24.2),(9.7,-24.2)],0,z0=-33.6,z1=-24.24,y0=PLY,y1=IC)
for s in(-1,1): x=12.3+s*2.75;woodrail([(x,PLY,-33.6),(x,IC,-24.3)],snow=1);g.box('fstone',x+s*.25,IC-2,-29,.5,3.4,9.6,'#ffffff',skip='u',sub=1.2)
stonepost(9.2,-34.3,PLY);stonepost(15.4,-34.3,PLY)
# ================= wood and stone houses
def panes(x0,y0,x1,y1,z,nx=2,ny=3,c=TD,col='#ffffff',uv=(.02,.25,.98,1)):   # a warm window with wooden bars
    g.quad('lwin',(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),'#ffffff',uv=(.27,.69,.48,.82),sub=2)
    for i in range(nx+1): x=x0+(x1-x0)*i/nx;g.box('wood',x,y0,z+.03,.10 if i in(0,nx) else .055,y1-y0,.08,c,skip='b',sub=9)
    for j in range(ny+1): y=y0+(y1-y0)*j/ny;g.box('wood',(x0+x1)/2,y-.04,z+.03,x1-x0+.1,.10 if j in(0,ny) else .05,.08,c,skip='b',sub=9)
def planks(x0,x1,y0,y1,z,top=None,c=TI,holes=()):   # upright boards; top(x) for a gable
    n=max(1,round((x1-x0)/.30));w=(x1-x0)/n
    for i in range(n):
        a=x0+i*w;xm=a+w/2;t=top(xm) if top else y1
        if t<=y0+.05: continue
        t0,t1=(top(a),top(a+w)) if top else (y1,y1);segs=[(y0,None)];cut=sorted([(h[1],h[3]) for h in holes if h[0]<xm<h[2]]);ys_=[y0];
        for p,q in cut: ys_+=[p,q]
        ys_.append(None);k=.86+.26*((i*7919)%13)/13;cc='#%02x%02x%02x'%tuple(int(min(255,v*255*k**.5)) for v in hexc(c))
        for p,q in zip(ys_[::2],ys_[1::2]):
            g.quad('wood',(a,p,z),(a+w,p,z),(a+w,q if q is not None else max(p+.01,t1),z),(a,q if q is not None else max(p+.01,t0),z),cc,uv=(0+(i%6)*.15,i*.13,((q if q is not None else t)-p)/2+(i%6)*.15,i*.13+.12) if 0 else None,sub=1.6);g.box('wood',a,p,z+.012,.045,(q if q is not None else max(p+.02,t0))-p,.03,TD,skip='bu',sub=9)
def gable(W,D,y0,pitch,over=1.0,zo=1.1,th=.5,barge=1,rn=0):   # local: ridge along z, front at z=0, back at -D
    hr_=y0+W/2*pitch;xo=W/2+over;ye=y0-over*pitch;Z0,Z1=-D-zo,zo
    for s in(-1,1):
        q=[(s*xo,ye,Z1),(s*xo,ye,Z0),(0,hr_,Z0),(0,hr_,Z1)];g.quad('wood',*(q if s>0 else [q[1],q[0],q[3],q[2]]),TD,sub=1.4);g.quad('wood',*([(a,b-.16,c) for a,b,c in(q[::-1] if s>0 else [q[1],q[0],q[3],q[2]][::-1])]),'#b8743a',sub=1.4)
        for z in(Z1,Z0): tim((s*(xo+.03),ye-.05,z),(0,hr_-.02,z),.14,.44,TI)
        for z in np.arange(Z0+.5,Z1-.2,.8): tim((s*(xo-.02),ye-.16,z),(s*(W/2-.1),y0-.10,z),.12,.18,TD)
        g.box('wood',s*xo,ye-.2,(Z0+Z1)/2,.08,.26,Z1-Z0,TI,sub=2)
    f=lambda u,v:np.stack([(u*2-1)*(xo+.10),hr_+.05-np.abs(u*2-1)*(xo+.10)*pitch+.10*np.exp(-((u-.5)*2*xo/.5)**2)*0,Z0-.12+(Z1-Z0+.24)*v],-1);sheet(f,2*math.hypot(xo,xo*pitch),Z1-Z0+.24,th,30,max(8,int(D/.8)),.6)
    for s in(-1,1):
        for k in range(int((Z1-Z0)/.42)):
            if r.random()<.45: l=r.uniform(.18,.62);z=Z0+.3+k*.42;g.lathe('plain',s*(xo+.05),ye-.18-l,z,[(.001,0),(.035,l*.6),(.05,l)],5,'#dcefff')
    return hr_
def chalet():
    with g.push(CHX,CHY,CHZ,CHR):   # front looks to +z
        W,D=10.4,8.6;yb=.75;wh=3.3;pit=.92;top=lambda x:yb+wh+(W/2-abs(x))*pit
        for(ax,az,ry,L_) in((0,0,0,W),(W/2,-D/2,pi/2,D),(0,-D,pi,W),(-W/2,-D/2,-pi/2,D)):
            with g.push(ax,0,az,ry): g.quad('fstone',(-L_/2-.12,-1.6,.12),(L_/2+.12,-1.6,.12),(L_/2+.12,yb,.12),(-L_/2-.12,yb,.12),sub=1.1);g.box('conc',0,yb-.04,.06,L_+.4,.12,.26,'#d8d6d2',sub=2)
        fh=[(-4.4,yb+.9,-2.9,yb+2.4),(-2.2,yb+.9,-.75,yb+2.4),(1.25,yb+.9,2.7,yb+2.4),(3.1,yb+.9,4.5,yb+2.4),(-2.35,yb+4.35,-.85,yb+5.9),(.85,yb+4.35,2.35,yb+5.9)]
        planks(-W/2,W/2,yb,0,0,top,holes=fh)
        for h in fh[1:3]+fh[4:]: panes(*h,-.10);g.box('wood',(h[0]+h[2])/2,h[1]-.16,.07,h[2]-h[0]+.5,.14,.26,TD,sub=2);slabsnow((h[0]+h[2])/2,h[1]-.02,.09,h[2]-h[0]+.4,.18,.08)
        for h in fh[4:]:
            for s in(-1,1): x=(h[0]+h[2])/2+s*(.75+.36);g.box('plain',x,h[1]-.05,.07,.60,1.65,.07,'#2f5a40',sub=2);[g.box('plain',x,h[1]+.12+k*.2,.115,.44,.05,.03,'#24482f',sub=9) for k in range(7)]
        for h in(fh[0],fh[3]):   # shelves with skates
            xm=(h[0]+h[2])/2;g.box('wood',xm,yb,.32,1.6,2.75,.05,TD,skip='',sub=1.4);[g.box('wood',xm,yb+.35+k*.75,.60,1.6,.06,.56,TI,sub=2) for k in range(4)];[g.box('wood',xm+s*.8,yb,.60,.08,2.75,.6,TI,sub=2) for s in(-1,1)]
            for k in range(3):
                for m in(-.45,0,.45): c=['#f2efe8','#23272d','#a8642e'][(k+int(m*10))%3];x=xm+m;y=yb+.41+k*.75;[(g.box('plain',x+t*.09,y+.07,.66,.10,.13,.30,c,sub=9),g.box('plain',x+t*.09,y+.18,.58,.10,.22,.14,c,sub=9),g.box('metal',x+t*.09,y,.66,.02,.07,.34,'#c8d2da',sub=9)) for t in(-1,1)]
        g.box('wood',.25,yb,.05,1.3,2.35,.14,'#8a4a20',sub=1.2);panes(-.2,yb+1.05,.7,yb+2.15,.13,2,2);g.box('wood',.25,yb+2.35,.08,1.6,.16,.24,TI,sub=2);lamp4(-.55,yb+1.75,.22,.8);lamp4(1.02,yb+1.75,.22,.8)
        for x in(-1.6,2.0): g.box('wood',x,yb+.42,.62,1.5,.09,.46,TI,sub=2);[g.box('wood',x+s*.6,yb,.62,.12,.42,.4,TD,sub=9) for s in(-1,1)]
        # the porch
        dp=2.9;g.box('fstone',0,-1.4,dp/2,W+.6,1.4+yb-.14,dp,'#ffffff',skip='ub',sub=1.1);[g.box('wood',0,yb-.14,.16+k*.30,W+.6,.14,.28,['#b9793f','#a96a34','#c48849'][k%3],skip='u',sub=1.4) for k in range(int(dp/.3))]
        for i in range(3): g.box('conc',0,-.6,dp+.18+i*.36,W+.3-i*.0,.6+yb-.2*(i+1)+.0,.37,'#eceef2',skip='ub',sub=1.1)
        for x in(-W/2+.1,-1.55,2.05,W/2-.1):
            if abs(x)>4: g.box('fstone',x,yb-1.6,dp-.35,.95,2.5,.95,'#ffffff',skip='u',sub=1.);g.box('conc',x,yb+.9,dp-.35,1.05,.10,1.05,'#d8d6d2',sub=9)
            tim((x,yb+(.95 if abs(x)>4 else 0),dp-.35),(x,yb+2.75,dp-.35),.26,.26,TI,(1,0,0))
            for s in(-1,1):
                if abs(x+s*.8)<W/2: tim((x,yb+2.05,dp-.35),(x+s*.72,yb+2.68,dp-.35),.14,.16,TI)
        tim((-W/2-.4,yb+2.82,dp-.35),(W/2+.4,yb+2.82,dp-.35),.24,.28,TI);yy=lambda z:yb+3.72-(z)*.26
        g.quad('wood',(-W/2-.7,yy(dp+.35),dp+.35),(W/2+.7,yy(dp+.35),dp+.35),(W/2+.7,yy(0),0),(-W/2-.7,yy(0),0),TD,sub=1.4);g.quad('wood',(-W/2-.7,yy(0)-.12,0),(W/2+.7,yy(0)-.12,0),(W/2+.7,yy(dp+.35)-.12,dp+.35),(-W/2-.7,yy(dp+.35)-.12,dp+.35),'#c8803e',sub=1.4);g.box('wood',0,yy(dp+.35)-.22,dp+.37,W+1.5,.30,.08,TI,sub=2)
        sheet(lambda u,v:np.stack([(u-.5)*(W+1.6),yy(v*(dp+.5))+.02,v*(dp+.5)-.02],-1),W+1.6,dp+.5,.46,22,7,.5)
        for k in range(24): l=r.uniform(.15,.5);r.random()<.6 and g.lathe('plain',-W/2-.5+k*(W+1)/23,yy(dp+.35)-.2-l,dp+.38,[(.001,0),(.03,l*.6),(.045,l)],5,'#dcefff')
        # beams in the gable, sides, back, roof, chimney
        for s in(-1,1): tim((s*W/2,yb+wh-.1,1.05),(0,yb+wh+W/2*pit-.35,1.05),.2,.26,TI);tim((s*1.75,yb+wh+W/2*pit-2.0,1.05),(0,yb+wh+W/2*pit-3.0,1.05),.16,.2,TI)
        tim((0,yb+wh+W/2*pit-3.1,1.05),(0,yb+wh+W/2*pit-.3,1.05),.24,.24,TI,(1,0,0))
        for(ax,az,ry,L_,gb) in((W/2,-D/2,pi/2,D,0),(0,-D,pi,W,1),(-W/2,-D/2,-pi/2,D,0)):
            with g.push(ax,0,az,ry):
                hs=[(-2.9,yb+.9,-1.3,yb+2.4),(1.3,yb+.9,2.9,yb+2.4)];planks(-L_/2,L_/2,yb,yb+wh+.35,0,top if gb else None,holes=hs)
                for h in hs: panes(*h,-.10);g.box('wood',(h[0]+h[2])/2,h[1]-.16,.07,h[2]-h[0]+.5,.14,.26,TD,sub=2);g.box('wood',(h[0]+h[2])/2,h[3],.05,h[2]-h[0]+.5,.16,.16,TD,sub=2)
        gable(W,D,yb+wh+.15,pit,1.15,1.15,.55)
        g.box('fstone',2.6,yb+wh+1,-5.6,1.35,5.6,1.35,'#ffffff',skip='u',sub=1.);[g.box('fstone',2.6+a*.5,yb+wh+6.6,-5.6+b*.5,.26,.42,.26,sub=9) for a in(-1,1) for b in(-1,1)];slabsnow(2.6,yb+wh+7.05,-5.6,1.9,1.9,.34);g.box('metal',2.6,yb+wh+6.98,-5.6,1.8,.08,1.8,GR,sub=9)
    c_,s_=cos(CHR),sin(CHR);wp=lambda a,b:(CHX+a*c_+b*s_,CHZ-a*s_+b*c_);q=wp(0,-4.3);B(q[0],q[1],5.3,4.35,CHR,CHY-2,CHY+12)
    floor('flat',[wp(-5.4,2.95),wp(5.4,2.95),wp(5.4,-.1),wp(-5.4,-.1)],CHY+.75);p0,p1=wp(0,4.05),wp(0,2.85);
    # steps along the whole front: a slope that looks to the way
    if abs(p0[0]-p1[0])>abs(p0[1]-p1[1]): floor('rampx',[wp(-5.2,4.1),wp(5.2,4.1),wp(5.2,2.8),wp(-5.2,2.8)],0,x0=p0[0],x1=p1[0],y0=CHY,y1=CHY+.75)
    for x in(-5.1,5.1): q=wp(x,2.55);B(q[0],q[1],.5,.5,CHR,CHY-1,CHY+4)
    for x in(-1.55,2.05): q=wp(x,2.55);C((q[0],q[1],.2,CHY-1,CHY+4))
    for x in(-5.35,5.35): q=wp(x,1.1);B(q[0],q[1],.12,1.3,CHR,CHY,CHY+3)
    for x in(-3.65,3.8): q=wp(x,.45);B(q[0],q[1],.85,.5,CHR,CHY-1,CHY+4)
    for x in(-1.6,2.0): q=wp(x,.62);B(q[0],q[1],.75,.25,CHR,CHY-1,CHY+1.2)
    q=wp(.25,1.6);marks['chalet']=[q[0],CHY+.75,q[1]]
CHX,CHZ,CHY,CHR=WL(29)-4.0,29.,0.,pi/2;chalet()
g.quad('psnow',(WL(29)-4.6,.006,39.6),(WL(29)+1.6,.006,39.6),(WL(29)+1.6,.006,18.6),(WL(29)-4.6,.006,18.6),SN,sub=.9);g.p[-1]['k']=2;floor('flat',[(WL(29)-4.4,39.4),(WL(29)+2,39.4),(WL(29)+2,18.8),(WL(29)-4.4,18.8)],0)
ridge([(WL(29)-4.8,0,40.2),(WL(40)+.2,0,40.4)],.8,.6,seed=11);ridge([(WL(29)-4.8,0,18.2),(WL(18)-.0,0,18.)],.8,.6,seed=12);B(WL(29)-2.4,40.2,3.,.4,0,-2,1);B(WL(29)-2.2,18.1,3.2,.4,0,-2,1);B(WL(29)-4.5,37.4,.3,3.1,0,-2,1.2);B(WL(29)-4.5,20.7,.3,3.0,0,-2,1.2)
def hut(x,y,z,ry,k=1.):   # a tiny house
    with g.push(x,y,z,ry,k):
        W,D=3.2,2.8;top=lambda x:2.2+(W/2-abs(x))*.8;g.box('fstone',0,-1.2,-D/2,W+.2,1.5,D+.2,'#ffffff',skip='u',sub=1.2)
        for(ax,az,q,L_,gb) in((0,0,0,W,1),(W/2,-D/2,pi/2,D,0),(0,-D,pi,W,1),(-W/2,-D/2,-pi/2,D,0)):
            with g.push(ax,0,az,q): hs=[(-.65,.9,.65,1.85)];planks(-L_/2,L_/2,.3,2.3,0,top if gb else None,holes=hs);panes(*hs[0],-.08)
        gable(W,D,2.25,.8,.5,.5,.34)
    B(x-sin(ry)*D_(k),z-cos(ry)*D_(k),1.8*k,1.6*k,ry,y-1,y+5)
D_=lambda k:1.4*k
hut(-14.6,PLY-.2,-24.0,.9,1.05);hut(23.2,PLY,-55.6,-.1,1.15)
# ================= the ice hall
AX,AZF,AZB,HW=-4.,-63.,-110.,19.;AZ=(AZF+AZB)/2
def hall():
    W=HW;yw=5.2;ha=8.2;L_=AZF-AZB;arch=lambda x:yw+ha*(1-(x/W)**2);dar=lambda x:-2*ha*x/W/W
    with g.push(AX,AY,AZF):   # front at z=0, inside to -z
        XS_=np.linspace(-W-1.9,W+1.9,27)
        # roof: boards below, snow above, arches of wood
        for a,b in zip(XS_,XS_[1:]): g.quad('wood',(a,arch(a)+.62,-L_-1.6),(b,arch(b)+.62,-L_-1.6),(b,arch(b)+.62,2.4),(a,arch(a)+.62,2.4),'#c98444',sub=2.6);g.quad('wood',(a,arch(a)+.62,2.4),(b,arch(b)+.62,2.4),(b,arch(b)+.95,2.4),(a,arch(a)+.95,2.4),TI,sub=2);g.quad('wood',(b,arch(b)+.62,-L_-1.6),(a,arch(a)+.62,-L_-1.6),(a,arch(a)+.95,-L_-1.6),(b,arch(b)+.95,-L_-1.6),TI,sub=2)
        X0=W+1.95;sheet(lambda u,v:np.stack([(u*2-1)*X0,arch((u*2-1)*X0)+.95,2.55-(L_+4.3)*v],-1),2*X0*1.12,L_+4.3,.85,40,34,.9)
        ZF=[1.5,-.2]+[-L_*k/6 for k in range(1,6)]+[-L_+.3,-L_-1.1]
        for k,z in enumerate(ZF):
            P=[(x,arch(x)+.30,z) for x in np.linspace(-W-1.2,W+1.2,19)];[tim(p,q,.42,.62,TI if k in(0,8) else '#d08a46',(0,1,0)) for p,q in zip(P,P[1:])]
            if k in(0,8):
                for x in np.linspace(-W*.8,W*.8,9): g.box('wood',x,arch(x)-.25,z+(.35 if k==0 else -.35),.3,.36,.5,TD,sub=9)
            for s in(-1,1):   # posts on stone feet
                g.box('fstone',s*(W+.35),-2.4,z,1.9,4.6,1.5,'#ffffff',skip='u',sub=1.2);g.box('conc',s*(W+.35),2.2,z,2.0,.14,1.6,'#d8d6d2',sub=9);slabsnow(s*(W+1.1),2.34,z,.6,1.5,.14);tim((s*(W+.2),2.3,z),(s*(W+.2),yw+.5,z),.6,.6,TI,(1,0,0));tim((s*(W+.1),yw-1.4,z),(s*(W-2.6),arch(W-2.6)+.1,z),.34,.4,TI)
        # side walls of stone with a row of windows under the roof
        for s in(-1,1):
            for k in range(6):
                z0,z1=-L_*k/6,-L_*(k+1)/6
                with g.push(s*W,0,(z0+z1)/2,s*pi/2):
                    l=abs(z1-z0);g.quad('fstone',(-l/2,-2.4,0),(l/2,-2.4,0),(l/2,3.6,0),(-l/2,3.6,0),sub=1.4);g.box('conc',0,3.55,.1,l,.14,.4,'#d8d6d2',sub=2);g.quad('lwin',(-l/2,3.7,-.1),(l/2,3.7,-.1),(l/2,yw+.6,-.1),(-l/2,yw+.6,-.1),uv=(0,.5,2,1),sub=1.6);[g.box('wood',x,3.7,.0,.16,yw-3.1,.2,TI,sub=2) for x in np.linspace(-l/2,l/2,6)]
                with g.push(s*(W-.5),0,(z0+z1)/2,-s*pi/2): g.quad('fstone',(-l/2,0,0),(l/2,0,0),(l/2,3.7,0),(-l/2,3.7,0),'#d8d4d0',sub=1.6);g.quad('lwin',(-l/2,3.7,.02),(l/2,3.7,.02),(l/2,yw+.7,.02),(-l/2,yw+.7,.02),uv=(0,.5,2,1),sub=1.6)
        # back wall
        for sg,z,ry in((1,-L_,pi),(0,-L_+.5,0)):
            with g.push(0,0,z,ry):
                for a,b in zip(XS_[1:-1],XS_[2:-1]):
                    a,b=max(a,-W),min(b,W)
                    if b-a<.05: continue
                    ta,tb_=arch(a)-1.2,arch(b)-1.2;g.quad('fstone',(a,-2.4 if sg else 0,0),(b,-2.4 if sg else 0,0),(b,max(.2,tb_),0),(a,max(.2,ta),0),'#ffffff' if sg else '#d8d4d0',sub=1.7);g.quad('lwin',(a,ta,-.06),(b,tb_,-.06),(b,tb_+1.75,-.06),(a,ta+1.75,-.06),uv=(a/3.5,.5,b/3.5,1.),sub=1.8)
        # the glass front
        zf=-.35;n=24
        for i in range(n):
            a,b=-W+2*W*i/n,-W+2*W*(i+1)/n;g.quad('glass',(a,3.6 if abs((a+b)/2)<3.1 else 0,zf),(b,3.6 if abs((a+b)/2)<3.1 else 0,zf),(b,arch(b)+.2,zf),(a,arch(a)+.2,zf),sub=3)
        for i in range(n+1): x=-W+2*W*i/n;abs(x)>2.9 and g.box('plain',x,0,zf,.10,arch(x)+.2,.2,DK,sub=3);abs(x)<=2.9 and g.box('plain',x,3.6,zf,.10,arch(x)-3.4,.2,DK,sub=3)
        for x in(-W*.62,-W*.27,W*.27,W*.62): tim((x,0,zf+.2),(x,arch(x)+.2,zf+.2),.36,.36,TI,(1,0,0))
        for y in(1.2,3.6,6.0,8.4,10.8): w=W*math.sqrt(max(0,1-(y-yw)/ha)) if y>yw else W;g.box('plain',0,y,zf,2*w if y!=1.2 else 0.01,.14,.2,DK,sub=3);y==1.2 and [g.box('plain',s*(W+3.)/2,y,zf,W-3.,.1,.2,DK,sub=3) for s in(-1,1)]
        for s in(-1,1): g.box('fstone',s*(W+3.4)/2,-.2,zf+.05,W-3.4,.9,.6,'#ffffff',sub=1.2)
        # the small roof over the door
        cw=9.2;ca=lambda x:4.6+1.5*(1-(x/cw)**2)
        for s in(-1,1):
            g.box('fstone',s*7.2,-2.2,3.9,1.7,3.6,1.7,'#ffffff',skip='u',sub=1.1);g.box('conc',s*7.2,1.4,3.9,1.8,.14,1.8,'#d8d6d2',sub=9)
            for dx in(-1.5,1.5): tim((s*7.2,1.5,3.9),(s*7.2+dx,ca(s*7.2+dx)-.2,3.9),.34,.34,TI,(0,0,1))
            tim((s*7.2,1.5,3.9),(s*7.2,ca(7.2)-.2,3.9),.34,.34,TI,(1,0,0));tim((s*7.2,4.5,3.9),(s*7.2,4.5,-.2),.3,.36,TI)
        Q_=np.linspace(-cw,cw,15)
        for z in(4.7,2.4): [tim((a,ca(a)-.05,z),(b,ca(b)-.05,z),.34,.42,TI) for a,b in zip(Q_,Q_[1:])]
        for a,b in zip(Q_,Q_[1:]): g.quad('wood',(a,ca(a)+.16,0),(b,ca(b)+.16,0),(b,ca(b)+.16,5.1),(a,ca(a)+.16,5.1),'#c98444',sub=1.6) if 0 else g.quad('wood',(b,ca(b)+.16,0),(a,ca(a)+.16,0),(a,ca(a)+.16,5.1),(b,ca(b)+.16,5.1),'#c98444',sub=1.6)
        for a,b in zip(Q_,Q_[1:]): q=[(b,ca(b)+.16,0),(a,ca(a)+.16,0),(a,ca(a)+.16,5.1),(b,ca(b)+.16,5.1)];g.quad('wood',*q[::-1],'#c98444',sub=1.6)
        sheet(lambda u,v:np.stack([(u*2-1)*(cw+.1),ca((u*2-1)*(cw+.1))+.3,5.2-5.3*v],-1),2*cw*1.05,5.3,.6,24,9,.6);[g.lathe('lamp',x,ca(x)-.35,2.6,[(.001,0),(.2,0),(.2,.1)],10,'#ffdf9a') for x in(-5,-1.7,1.7,5)]
        # inside
        rx,rz,zc=11.6,19.4,-L_/2-.2;N=72;E_=lambda t,a,b,h:(a*np.sign(cos(t))*abs(cos(t))**.62,h,zc+b*np.sign(sin(t))*abs(sin(t))**.62)
        gate_=lambda t:sin(t)>0 and abs(cos(t))<.14
        Pq=[(0,.03,zc)]+[E_(t,rx,rz,.03) for t in np.linspace(0,2*pi,N+1)];XX,ZZ=np.meshgrid(np.arange(-12,12.1,1.5),np.arange(zc-20,zc+20.1,1.5));P=np.stack([XX,0*XX+.03,ZZ],-1).reshape(-1,3);b=XX.shape[1];i=(np.arange(XX.shape[0]-1)[:,None]*b+np.arange(b-1)).ravel();F=np.concatenate([np.stack([i,i+b,i+b+1],1),np.stack([i,i+b+1,i+1],1)]);g.add('ice',P,[(0,1,0)]*len(P),P[:,[0,2]]/9,F,'#f4f8ff',2)
        def ring(mat,a0,b0,h0,a1,b1,h1,col=SN,skip=None,sub=2.4,flip=0):
            u=0
            for i in range(N):
                t0,t1=2*pi*i/N,2*pi*(i+1)/N;p=[E_(t0,a0,b0,h0),E_(t1,a0,b0,h0),E_(t1,a1,b1,h1),E_(t0,a1,b1,h1)];l_=math.dist(p[0],p[1]);z_=SIZE.get(mat,1);h_=math.dist(p[0],p[3])
                if not(skip and skip((t0+t1)/2)) and l_>1e-3: g.quad(mat,*(p if not flip else [p[1],p[0],p[3],p[2]]),col,uv=(u/z_,0,(u+l_)/z_,h_/z_),sub=sub)
                u+=l_
        for a_,b_,h0,h1,cc in((rx,rz,.0,.18,'#f0c838'),(rx,rz,.18,1.05,'#f6f8fa'),(rx,rz,1.05,1.14,RED)): ring('plain',a_,b_,h0,a_,b_,h1,cc,gate_);ring('plain',a_+.14,b_+.14,h0,a_+.14,b_+.14,h1,cc,gate_,flip=1)
        ring('plain',rx,rz,1.14,rx+.14,rz+.14,1.14,RED,gate_);ring('glass',rx+.07,rz+.07,1.14,rx+.07,rz+.07,2.1,SN,gate_,sub=3);ring('conc',rx+.14,rz+.14,.015,rx+7.,rz+4.6,.015,'#c8ccd4',sub=2)
        for t in np.linspace(0,2*pi,41)[:-1]: gate_(t) or g.box('metal',*[E_(t,rx+.07,rz+.07,1.1)[k] for k in range(3)],.05,1.05,.05,'#aab4bc',sub=9)
        Y=.05;rl=lambda pts,w=.12,c=RED:line([(p[0],p[1]) for p in pts],Y,w,c)
        for z,w,c in((zc,.3,RED),(zc-6.2,.3,BL_),(zc+6.2,.3,BL_)): rl([(-rx+.1,z),(rx-.1,z)],w,c)
        for s in(-1,1): z=zc+s*16.;rl([(-rx+.9,z),(rx-.9,z)],.08);rl(arc(0,z,1.7,0,pi) if s<0 else arc(0,z,1.7,pi,2*pi),.08,BL_);[rl(arc(x,zc+s*11.2,2.6,0,2*pi,36),.08) for x in(-5.4,5.4)];hgoal(0,z,.03,0 if s<0 else pi)
        rl(arc(0,zc,2.6,0,2*pi,40),.1,BL_);rl([(-.28,zc),(.28,zc)],.56,BL_)
        for s in(-1,1):   # five rows of seats on both sides
            for k in range(5):
                x0,x1=12.9+k*1.05,12.9+(k+1)*1.05;y=.45*(k+1);q=[(s*x0,y,zc+15.5),(s*x1,y,zc+15.5),(s*x1,y,zc-15.5),(s*x0,y,zc-15.5)];g.quad('conc',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#b8bec8',sub=1.8);q=[(s*x0,y-.45,zc-15.5),(s*x0,y-.45,zc+15.5),(s*x0,y,zc+15.5),(s*x0,y,zc-15.5)];g.quad('conc',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#8f98a4',sub=1.8)
                q=[(s*(x0+.35),y+.06,zc+15.2),(s*(x1-.05),y+.62,zc+15.2),(s*(x1-.05),y+.62,zc-15.2),(s*(x0+.35),y+.06,zc-15.2)];q=q if s>0 else [q[1],q[0],q[3],q[2]];g.quad('seatb',*q,uv=(0,0,.25,12.6) if 0 else None,sub=2.);
            g.box('conc',s*12.9,0,zc+15.7,.01,.01,.01);[g.quad('conc',*(q_ if e>0 else q_[::-1]),'#8f98a4',sub=2) for e in(1,-1) for q_ in([(s*12.9,0,zc+e*15.5),(s*18.15,0,zc+e*15.5),(s*18.15,2.25,zc+e*15.5),(s*12.9,.45,zc+e*15.5)] if s>0 else [(s*18.15,0,zc+e*15.5),(s*12.9,0,zc+e*15.5),(s*12.9,.45,zc+e*15.5),(s*18.15,2.25,zc+e*15.5)],)]
        for x in(-9,-3,3,9):
            for z in np.linspace(zc-15,zc+15,5): h=arch(x)-1.3;g.box('metal',x,h,z,1.5,.12,.5,DK,sub=9);g.box('lamp',x,h-.05,z,1.4,.06,.4,'#f4f9ff',sub=9);[g.bar('metal',(x+t*.6,h+.1,z),(x+t*.6,arch(x)+.5,z),.03,.03,DK) for t in(-1,1)]
        g.box('plain',0,7.6,zc,4.4,2.3,2.4,'#141a22',sub=2);g.box('plain',0,7.35,zc,4.6,.25,2.6,RED,sub=2);g.box('plain',0,9.9,zc,4.6,.25,2.6,RED,sub=2);[g.bar('metal',(a*1.8,10,zc+b*.9),(a*1.8,arch(1.8)+.4,zc+b*.9),.05,.05,DK) for a in(-1,1) for b in(-1,1)]
        g.quad('psnow',(-5.,.006,.4),(5.,.006,.4),(5.,.006,-3.6),(-5,.006,-3.6),'#d8dce4',sub=1);g.p[-1]['k']=2
        marks['fields'].append(dict(y=AY+.03,x0=AX-rx+.3,x1=AX+rx-.3,z0=AZF+zc-rz+.3,z1=AZF+zc+rz-.3,axis='z',goals=[[AX,AZF+zc-16.,-1],[AX,AZF+zc+16.,1]],gw=1.9,gh=1.25,n='Ice hall',puck=1,sq=1,rx=rx-.2,rz=rz-.2))
        el=lambda t,a,b:(AX+E_(t,a,b,0)[0],AZF+E_(t,a,b,0)[2])
    floor('flat',[el(t,rx-.05,rz-.05) for t in np.linspace(0,2*pi,49)[:-1]],AY+.03,ice=1);zc_=AZF+zc
    floor('flat',[(AX-2.4,AZF+.6),(AX+2.4,AZF+.6),(AX+2.4,zc_+rz-1.),(AX-2.4,zc_+rz-1.)],AY+.02);floor('flat',[(AX-18.3,AZF+.4),(AX+18.3,AZF+.4),(AX+18.3,zc_+rz+.05),(AX-18.3,zc_+rz+.05)],AY)
    for s in(-1,1): floor('flat',[(AX+s*11.4,zc_+rz+.2),(AX+s*18.3,zc_+rz+.2),(AX+s*18.3,zc_-rz-2),(AX+s*11.4,zc_-rz-2)],AY-.0);[floor('flat',[(AX+s*(12.9+k*1.05),zc_+15.5),(AX+s*18.2,zc_+15.5),(AX+s*18.2,zc_-15.5),(AX+s*(12.9+k*1.05),zc_-15.5)],AY+.45*(k+1)) for k in range(5)]
    for i in range(N):
        t=2*pi*(i+.5)/N
        if gate_(t): continue
        a,b=el(2*pi*i/N,rx+.07,rz+.07),el(2*pi*(i+1)/N,rx+.07,rz+.07);l=math.dist(a,b);l>1e-3 and B((a[0]+b[0])/2,(a[1]+b[1])/2,l/2+.03,.14,float(np.arctan2(-(b[1]-a[1]),b[0]-a[0])),AY-1,AY+3)
    for s in(-1,1): B(AX+s*(W+.2),AZ,1.0,L_/2+1,0,-3,AY+14);B(AX+s*(W+3.)/2,AZF-.35,(W-3.)/2,.25,0,-3,AY+9);B(AX+s*7.2,AZF+3.9,.85,.85,0,-1,AY+5);B(AX+s*(W+.3),AZF+1.5,1.,.8,0,-1,AY+6)
    B(AX,AZB,W,.6,0,-3,AY+14)
hall();marks['hall']=[AX,AY,AZF+.4]
nst=10
for i in range(nst): g.box('conc',AX,PLY-.5,-56.0-i*.36-.18,15.2,.5+.2*(i+1),.37,'#eceef2',skip='ub',sub=1.1)
floor('ramp',[(AX-7.5,-55.9),(AX+7.5,-55.9),(AX+7.5,-59.7),(AX-7.5,-59.7)],0,z0=-56.,z1=-59.6,y0=PLY,y1=AY);g.quad('psnow',(AX-HW-.6,AY+.004,-59.6),(AX+HW+.6,AY+.004,-59.6),(AX+HW+.6,AY+.004,AZF+.4),(AX-HW-.6,AY+.004,AZF+.4),'#eef2f8',sub=1.);g.p[-1]['k']=2;floor('flat',[(AX-HW,-59.55),(AX+HW,-59.55),(AX+HW,AZF+.4),(AX-HW,AZF+.4)],AY)
for s in(-1,1): g.box('fstone',AX+s*(7.6+(HW-7.)/2),PLY-1,-59.8,HW-7.,3.0,.5,'#ffffff',skip='u',sub=1.1);x0,x1=AX+s*8.1,AX+s*(HW+.5);woodrail([(x0,AY,-59.8),(x1,AY,-59.8)]);g.box('fstone',AX+s*7.85,PLY-1,-57.8,.6,2.9,3.6,'#ffffff',skip='u',sub=1.);slabsnow(AX+s*7.85,PLY+1.9,-57.8,.7,3.6,.14);B(AX+s*7.85,-57.8,.35,1.9,0,PLY-1,AY+.6);rail(g,[(AX+s*2.6,PLY,-56.),(AX+s*2.6,AY,-59.6)],.95,.3);B(AX+s*2.6,-57.8,.06,1.8,0,PLY-1,AY+1);stonepost(AX+s*8.6,-55.4,PLY);stonepost(AX+s*5.6,-34.9,PLY) if 0 else None
BOX=[(lambda Q:(np.abs(Q[:,0]-AX)<HW-.45)&(Q[:,2]<AZF-.3)&(Q[:,2]>AZB+.4)&(Q[:,1]>AY-.05)&(Q[:,1]<AY+14),(.62,.66,.70))]
# ================= the cable car
SXA,SXB,SZA,SZB=27.,45.,-58.,-73.;DX,DZ=39.6,-60.2;PX,PZ=113.4,1.2;CA=[DX,SY+4.,DZ];CB=[PX,PY+4.,PZ]
def station():
    xm=(SXA+SXB)/2;W=SXB-SXA;D=SZA-SZB
    # a thick floor with a place for the car
    g.box('conc',(SXA+37.6)/2,SY-6,(SZA+SZB)/2,37.6-SXA,6,D,'#f0f0ee',skip='u',sub=1.1);g.box('conc',(37.6+SXB)/2,SY-6,(SZB-64.)/2,SXB-37.6,6,-64.-SZB,'#f0f0ee',skip='u',sub=1.1);g.box('conc',(37.6+SXB)/2,SY-6,(SZA-64.)/2,SXB-37.6,5.2,SZA+64.,'#d8d8d6',skip='u',sub=1.1);g.box('plain',37.5,SY+.012,-61,.22,.01,6,'#f2c21c',sub=2);g.box('plain',41.3,SY+.012,-64.1,7.4,.01,.22,'#f2c21c',sub=2)
    floor('flat',[(SXA,SZA),(37.6,SZA),(37.6,SZB),(SXA,SZB)],SY);floor('flat',[(37.5,-64.),(SXB,-64.),(SXB,SZB),(37.5,SZB)],SY)
    pit=.55;yw=4.7
    for x in(SXA+.3,36.9,SXB-.3):
        for z in(SZA-.3,(SZA+SZB)/2,SZB+.3):
            if x==36.9 and z==(SZA+SZB)/2: continue
            tim((x,SY,z),(x,SY+yw+(1.6 if x==36.9 else 0),z),.46,.46,TI,(1,0,0));g.box('metal',x,SY,z,.56,.5,.56,GR,sub=9);C((x,z,.3,SY-1,SY+6))
            for s in(-1,1):
                if SXA<x+s*1.5<SXB: tim((x,SY+yw-1.3,z),(x+s*1.4,SY+yw-.05+(1.4*pit if (x+s*1.4-xm)*(x-xm)<(x-xm)**2 else 0)*0,z),.2,.24,TI)
    for z in(SZA-.3,(SZA+SZB)/2,SZB+.3): tim((SXA,SY+yw,z),(SXB,SY+yw,z),.3,.44,TI);tim((xm,SY+yw,z),(xm,SY+yw+W/2*pit,z),.34,.34,TI,(1,0,0));[tim((xm+s*W/2*.98,SY+yw+.1,z),(xm,SY+yw+W/2*pit-.1,z),.26,.4,TI) for s in(-1,1)]
    for x in(SXA+.3,SXB-.3): tim((x,SY+yw,SZA),(x,SY+yw,SZB),.3,.4,TI)
    with g.push(xm,0,SZA): gable(W,D,SY+yw+.25,pit,1.2,1.4,.6)
    # walls behind and on the left
    with g.push(xm,0,SZB,pi): planks(-W/2,W/2,SY,0,.05,lambda x:SY+yw+(W/2-abs(x))*pit,holes=[])
    with g.push(xm,0,SZB+.15): planks(-W/2,W/2,SY,0,.05,lambda x:SY+yw+(W/2-abs(x))*pit)
    for ry,x in((-pi/2,SXA),(pi/2,SXA+.12)):
        with g.push(x,0,(SZA+SZB)/2,ry): hs=[(-6.2,SY+1.3,-3.2,SY+3.5),(-1.6,SY+1.3,1.4,SY+3.5),(3.,SY+1.3,6.,SY+3.5)];planks(-D/2,D/2,SY,SY+yw,.02,holes=hs);[panes(*h,-.02,4,3) for h in hs]
    B(SXA,(SZA+SZB)/2,.25,D/2,0,-2,SY+9);B(xm,SZB,W/2,.25,0,-2,SY+9)
    # the big wheel, the motor, the small room with the clerk's desk
    wx,wz=xm+2.6,-66.;wy=SY+4.0
    for rr,t in((2.6,.13),(2.3,.07)): g.tube('metal',[(wx+rr*cos(a),wy,wz+rr*sin(a)) for a in np.linspace(0,2*pi,33)],t,7,GR)
    for a in np.linspace(0,2*pi,9)[:-1]: g.bar('metal',(wx,wy,wz),(wx+2.5*cos(a),wy,wz+2.5*sin(a)),.16,.14,GR)
    g.lathe('metal',wx,wy-.4,wz,[(.5,0),(.5,.8),(.3,.9)],14,'#5a626b');tim((wx,wy+.4,wz),(wx,SY+yw+3.6,wz),.3,.3,TD,(1,0,0));g.box('metal',wx,wy+.5,wz,3.4,.24,.4,DK,sub=9)
    bx,bz=30.,-70.;g.box('wood',bx,SY,bz,4.2,1.1,3.6,TI,skip='u',sub=1.);[g.quad('glass',*q,sub=3) for q in(((bx-2.1,SY+1.1,bz+1.8),(bx+2.1,SY+1.1,bz+1.8),(bx+2.1,SY+2.5,bz+1.8),(bx-2.1,SY+2.5,bz+1.8)),((bx+2.1,SY+1.1,bz+1.8),(bx+2.1,SY+1.1,bz-1.8),(bx+2.1,SY+2.5,bz-1.8),(bx+2.1,SY+2.5,bz+1.8)))];[g.box('wood',bx+a,SY+1.1,bz+b,.14,1.4,.14,TD,sub=9) for a in(-2.05,0,2.05) for b in(-1.75,1.75)];g.box('metal',bx,SY+2.5,bz,4.6,.22,4.,GR,sub=2);g.box('metal',bx+.5,SY+2.72,bz,1.6,.7,1.,'#5a626b',sub=9);g.box('lamp',bx,SY+2.4,bz,1.2,.06,.4,'#ffd890',sub=9);B(bx,bz,2.2,1.9,0,SY-1,SY+4)
    for x,z in((SXA+.6,-60),(36.9,SZB+.6),(SXA+.6,-66)): lamp4(x+.1,SY+2.4,z,.95)
    rail(g,[(SXB-.1,SY,-64.2),(SXB-.1,SY,SZB)],1.,.2,GR);B(SXB-.1,-68.5,.1,4.5,0,SY-1,SY+1.2);rail(g,[(33.2,SY,SZA),(36.8,SY,SZA)],1.,.2,GR);B(35.2,SZA,2.4,.1,0,SY-1,SY+1.2);B(37.62,-61.,.06,3.,0,SY-3,SY-.7)
    marks['wheel']=[wx,wy,wz]
station()
for i in range(16): g.box('conc',30.4,PLY-.6,-52.3-i*.36-.18,5.4,.6+.2*(i+1),.37,'#eceef2',skip='ub',sub=1.1)
floor('ramp',[(27.8,-52.2),(33.,-52.2),(33.,-58.06),(27.8,-58.06)],0,z0=-52.3,z1=-58.06,y0=PLY,y1=SY)
for s in(-1,1): x=30.4+s*2.75;woodrail([(x,PLY,-52.3),(x,SY,-58.)]);g.box('fstone',x+s*.2,PLY-1.5,-55.2,.5,2.8,5.6,'#ffffff',skip='u',sub=1.1)
for i in range(26): t=r.uniform(0,2*pi);x,z=36+11.6*cos(t),-64+10.6*sin(t); (z>-55 and x<35) or rockk(x,float(hh(x,z))-.1,z,r.uniform(.8,1.9),300+i)
# the deck on the peak
DP=[(108.6,17),(127,17),(127,-2),(108.6,-2)]
g.quad('wood',(108.6,PY,17),(127,PY,17),(127,PY,-2),(108.6,PY,-2),'#c08048',sub=.9);g.p[-1]['k']=2;floor('flat',DP,PY);[g.box('wood',117.8,PY+.004,-1.8+k*.5,18.4,.006,.03,'#6a4426',sub=3) for k in range(38)]
for(ax,az,ry,L_) in((117.8,17,0,18.4),(127,7.5,pi/2,19),(117.8,-2,pi,18.4),(108.6,7.5,-pi/2,19)):
    with g.push(ax,0,az,ry): g.quad('fstone',(-L_/2,PY-7,0),(L_/2,PY-7,0),(L_/2,PY-.1,0),(-L_/2,PY-.1,0),sub=1.5);g.box('wood',0,PY-.3,.06,L_+.1,.34,.2,TI,sub=2)
woodrail([(114.4,PY,16.9),(126.9,PY,16.9),(126.9,PY,-1.9),(116.8,PY,-1.9)]);woodrail([(109.8,PY,16.9),(108.7,PY,16.9),(108.7,PY,3.6)]);B(110.6,-1.9,2.1,.1,0,PY-1,PY-.7)
for x,z in((109.2,3.2),(117.6,3.2),(109.2,-1.4),(117.6,-1.4)): tim((x,PY,z),(x,PY+4.6,z),.36,.36,TI,(1,0,0));C((x,z,.25,PY-1,PY+5))
for z in(3.2,-1.4): tim((108.8,PY+4.6,z),(118,PY+4.6,z),.26,.36,TI)
with g.push(113.4,0,3.4): gable(8.8,5.,PY+4.7,.6,.7,.7,.45)
g.tube('metal',[(113.4+1.5*cos(a),PY+4.0,-.2+1.5*sin(a)) for a in np.linspace(0,2*pi,25)],.10,7,GR);[g.bar('metal',(113.4,PY+4.,-.2),(113.4+1.45*cos(a),PY+4.,-.2+1.45*sin(a)),.1,.1,GR) for a in np.linspace(0,2*pi,7)[:-1]]
g.box('plain',113.4,PY+.012,3.45,8.,.01,.2,'#f2c21c',sub=2)
bench(g,124.6,PY,14.6,pi);B(124.6,14.6,.9,.4,0,PY-1,PY+1);bench(g,125.4,PY,8,-pi/2);B(125.4,8,.4,.9,0,PY-1,PY+1);lamp4(118.9,PY+1.2,16.6,1.2);g.box('wood',118.9,PY,16.6,.3,1.2,.3,TD,sub=9)
g.lathe('metal',123.6,PY,1.4,[(.2,0),(.06,.1),(.06,1.05)],10,GR);g.tube('metal',[(123.2,PY+1.1,1.7),(123.9,PY+1.25,1.1)],[.10,.15],10,DK);C((123.6,1.4,.25,PY-1,PY+2));marks['scope']=[123.6,PY,1.4]
marks['peak']=[113.4,PY,6.4];marks['lift']=dict(a=CA,b=CB,ga=[36.2,SY,-61.4],gb=[113.4,PY,4.6])
# pylons
for t in(.30,.70):
    x,z=DX+(PX-DX)*t,DZ+(PZ-DZ)*t;yl=CA[1]+(CB[1]-CA[1])*t-2.4*4*t*(1-t);y0=float(hh(x,z))-1.;d=np.array([PX-DX,PZ-DZ]);d/=np.linalg.norm(d);s=np.array([-d[1],d[0]]);g.lathe('metal',x,y0,z,[(.75,0),(.75,1.4),(.42,1.5),(.28,yl-y0+.6)],14,'#8a949e');a,b=(x-s[0]*2.4,yl+.25,z-s[1]*2.4),(x+s[0]*2.4,yl+.25,z+s[1]*2.4);g.bar('metal',a,b,.34,.4,GR)
    for q in(-1,1): X,Z=x+s[0]*1.5*q,z+s[1]*1.5*q;[g.lathe('metal',X+d[0]*k*.4,yl-.02,Z+d[1]*k*.4,[(.10,0),(.16,.05),(.10,.1)],8,DK) for k in(-2,-1,1,2)];g.bar('metal',(X-d[0]*1.,yl+.06,Z-d[1]*1.),(X+d[0]*1.,yl+.06,Z+d[1]*1.),.08,.12,GR)
# ================= the sledge run
S_=np.stack([-np.gradient(TR[:,1]),np.gradient(TR[:,0])],1);S_/=np.linalg.norm(S_,axis=1,keepdims=True);ie=int(np.argmax(q>SH_-1)) if 0 else int(SH_)
k=ie+1;W3=2.5;P=[];U=[]
for i in range(k):
    for j in range(7): t=-1+j/3;p=TR[i]+S_[i]*W3*t;P.append((p[0],TY[i]+.10+.30*abs(t)**3,p[1]));U.append((j/6,i/5.))
P=np.array(P);i=(np.arange(k-1)[:,None]*7+np.arange(6)).ravel();F=np.concatenate([np.stack([i,i+1,i+8],1),np.stack([i,i+8,i+7],1)]);t=np.cross(P[F[0][1]]-P[F[0][0]],P[F[0][2]]-P[F[0][0]]);F=F if t[1]>0 else F[:,::-1];Nn=np.cross(np.gradient(P.reshape(k,7,3),axis=0),np.gradient(P.reshape(k,7,3),axis=1));Nn/=np.linalg.norm(Nn,axis=-1,keepdims=True);Nn*=np.sign(Nn[...,1:2]);g.add('snow',P,Nn.reshape(-1,3),U,F,'#e2ecfa',2)
for s in(-1,1): ridge([(TR[i][0]+S_[i][0]*(W3+.45)*s,TY[i]+.05,TR[i][1]+S_[i][1]*(W3+.45)*s) for i in range(0,k-1,1)],.75,.75,seed=s+5)
for i in range(4,k-4,9):
    for s in(-1,1): x,z=TR[i]+S_[i]*(W3+1.0)*s;c=[RED,BL_][(i//9)%2];g.lathe('wood',x,TY[i],z,[(.04,0),(.035,2.1)],6,TD);a=np.array([x,TY[i]+2.05,z]);d=np.array([*(TR[i]-TR[i-1]),0])[[0,2,1]];d[1]=0;d=d/np.linalg.norm(d)*.7;q_=[a-[0,.45,0],a,a-[0,.225,0]-d];g.tri('plain',*q_,c);g.tri('plain',*q_[::-1],c)
marks['sled']=[[round(float(a),2),round(float(y),2),round(float(b),2)] for (a,b),y in zip(TR,TY+.14)];marks['shore']=int(SH_);marks['start']=[112.,PY,15.6]
for s in(-1,1): x,z=TR[3]+S_[3]*2.9*s;tim((x,PY-1.6,z),(x,PY+3.4,z),.3,.3,TI,(1,0,0))
a,b=TR[3]+S_[3]*3.3,TR[3]-S_[3]*3.3;tim((a[0],PY+3.4,a[1]),(b[0],PY+3.4,b[1]),.3,.6,TI);ridge([(a[0],PY+3.75,a[1]),(b[0],PY+3.75,b[1])],.18,.2,n=4);marks['arch']=[float(TR[3][0]),PY+3.4,float(TR[3][1]),float(np.arctan2(*(TR[4]-TR[2])))]
def sledge(x,y,z,ry,c):
    with g.push(x,y,z,ry):
        for s in(-1,1): g.tube('wood',[(s*.24,.06,-.55),(s*.24,.05,.3),(s*.24,.10,.55),(s*.24,.28,.66),(s*.24,.38,.58)],.03,6,TI);[g.box('wood',s*.24,.06,q,.05,.2,.05,TI,sub=9) for q in(-.4,.25)]
        for k in range(4): g.box('plain',-.21+k*.14,.26,-.05,.12,.03,1.05,c,sub=9)
for i,c in enumerate((RED,'#f2b428',BL_)): sledge(109.8,PY,14.6-i*1.15,pi/2,c)
# ================= firs, berries, a snowman, lanterns
def okp(x,z,p=1.2):
    if lk(x,z)<1.16: return 0
    if z>-36 and abs(x-float(pc(z)))<float(pw(z))+p+.6: return 0
    if -26<x<17.5 and -114<z<-32: return 0
    if 14<x<35 and -56<z<-40: return 0
    if 25<x<48 and -76<z<-51: return 0
    if WL(29)-16<x<WL(29)+2 and 17<z<41.5: return 0
    if 106<x<129 and -5<z<20: return 0
    if x>60 and float(track(np.array([x]),np.array([z]))[0][0])<6.0: return 0
    if 6.5<x<18 and -36<z<-20: return 0
    t=np.clip(((x-DX)*(PX-DX)+(z-DZ)*(PZ-DZ))/((PX-DX)**2+(PZ-DZ)**2),0,1);
    if math.hypot(x-DX-(PX-DX)*t,z-DZ-(PZ-DZ)*t)<4 and x<62: return 0
    return 1
used=[]
def put_(x,z,gap): 
    if any((x-a)**2+(z-b)**2<gap for a,b in used): return 0
    used.append((x,z));return 1
nf=0
for _ in range(4000):
    s=r.random();z=r.uniform(-40,64);x=(WL(z)-r.uniform(1.6,13)) if s<.45 else ((EL(z)+r.uniform(1.6,16)) if s<.75 else r.uniform(14,60))
    if s>=.75: z=r.uniform(38,56) if r.random()<.6 else r.uniform(-40,-32)
    if not okp(x,z) or not put_(x,z,9): continue
    y=float(hh(x,z))
    if abs(float(hh(x+.8,z))-float(hh(x-.8,z)))>2.6: used.pop();continue
    h=r.uniform(4.2,8.2);fir(x,y-.15,z,h,h*.27,int(34+h*5.5));nf+=1
    if nf>=58: break
for x,z,h in((-23.,21.5,5.6),(-22.6,37.2,6.4),(19.6,-57.8,5.2),(24.6,-60.4,6.),(47.2,-54,5.4),(48.6,-60,6.2),(18.6,-64,6.6),(-21.6,-55.6,5.4),(12.6,-55.6,5.),(29.6,-43.8,3.2),(-18.6,-36.4,4.6)): used.append((x,z));fir(x,max(float(hh(x,z)),PLY if -62<z<-33 and x<16 else -9)-.1,z,h,h*.27,int(34+h*5.5))
nb=0
for _ in range(9000):
    s=r.random();x,z=(r.uniform(66,142),r.uniform(-34,64)) if s<.42 else ((r.uniform(-62,-14),r.uniform(-128,64)) if s<.75 else (r.uniform(-40,72),r.uniform(-130,-76) if r.random()<.5 else r.uniform(42,66)))
    if not okp(x,z) or not put_(x,z,11): continue
    if abs(float(hh(x+.8,z))-float(hh(x-.8,z)))>3.0: used.pop();continue
    if x>60 and float(track(np.array([x]),np.array([z]))[0][0])<13:
        h=r.uniform(4.5,8);fir(x,float(hh(x,z))-.2,z,h,h*.26,int(18+h*3.6));nb+=1;continue
    far_fir(x,z,r.uniform(5,10));nb+=1
    if nb>=330: break
for _ in range(430):
    x,z=r.uniform(-240,330),r.uniform(-310,230)
    if -64<x<152 and -132<z<68: continue
    far_fir(x,z,r.uniform(8,15))
for i in range(90):
    z=r.uniform(-32,62);s=r.choice([-1,1]);x=(EL(z)+r.uniform(1.4,3.2)) if s>0 else WL(z)-r.uniform(1.4,3.4)
    if not okp(x,z,.6): continue
    y=float(hh(x,z));t=r.choice([2,2,3,8,3]);w=r.uniform(.9,1.5);[g.card(x+r.uniform(-.2,.2),y+w*.42,z+r.uniform(-.2,.2),w,w,q,.05,t,lin(hexc('#ffffff'))[None],nrm=(.1,.9,.2)) for q in(0,pi/3,2*pi/3)]
def snowman(x,y,z,ry,k=1.):
    with g.push(x,y,z,ry,k):
        for yy,rr in((.42,.52),(1.10,.38),(1.62,.26)): g.lathe('snow',0,yy-rr,0,[(max(.001,rr*sin(a)),rr-rr*cos(a)) for a in np.linspace(0,pi,9)],16,SN)
        g.tube('plain',[(0,1.63,.24),(0,1.61,.52)],[.05,.008],7,'#ee7a1c');[g.lathe('plain',s*.09,1.68,.225,[(.001,0),(.028,.03),(.001,.06)],6,'#15171a') for s in(-1,1)];[g.lathe('plain',0,.95+j*.16,.355-j*.02,[(.001,0),(.03,.03),(.001,.06)],6,'#15171a') for j in range(3)]
        g.tube('plain',[(.27*cos(a),1.40+.02*sin(3*a),.27*sin(a)) for a in np.linspace(0,2*pi,17)],.075,7,RED);g.box('plain',.16,1.0,.30,.14,.42,.06,RED,sub=9);g.lathe('plain',0,1.80,0,[(.36,0),(.36,.04),(.20,.05),(.20,.30),(.001,.31)],14,'#1d2126');g.lathe('plain',0,1.86,0,[(.206,0),(.206,.07)],14,RED);[g.tube('wood',[(s*.34,1.16,0),(s*.62,1.34,.05),(s*.84,1.56,.08)],.022,5,'#5a3f2a') for s in(-1,1)]
    C((x,z,.5*k,y-1,y+2))
snowman(-7.0,PLY,-36.6,.5,1.1);snowman(WL(20)-1.4,0,20.4,1.2,.95);snowman(120.6,PY,14.6,2.6,1.)
for z,s in((60,-1),(47,1),(18.6,1),(9.4,1),(-4,-1),(-16,1),(-29,-1)): x=(EL(z)+.75) if s>0 else (WL(z)-.75);stonepost(x,z,float(py(z)))
stonepost(WL(41)-.6,41.4,0);stonepost(WL(17)-.6,16.8,0);stonepost(-22.6,-35.2,PLY);stonepost(33.,-43.2,PLY);stonepost(17.4,-43.2,PLY)
for x,z,a in((-13,-35.6,0),(3.6,-35.4,0),(-22.8,-46,pi/2),(27,-43.6,0)): bench(g,x,PLY,z,a);slabsnow(x,PLY+.50,z,1.5,.4,.08,a);B(x,z,.9 if a==0 else .4,.4 if a==0 else .9)
# the wooden frame we come through
with g.push(0,0,64.2):
    for s in(-1,1): g.box('fstone',s*5.4,-1,0,1.3,2.2,1.3,'#ffffff',skip='u',sub=1.);tim((s*5.4,1.2,0),(s*5.4,5.4,0),.5,.5,TI,(1,0,0));tim((s*5.4,3.6,0),(s*3.4,5.3,0),.3,.34,TI);C((s*5.4,64.2,.7,-1,6))
    tim((-6.6,5.5,0),(6.6,5.5,0),.46,.6,TI);ridge([(-6.6,5.8,0),(6.6,5.8,0)],.3,.3,n=5,seed=2);[g.lathe('plain',x,5.2-l,.1,[(.001,0),(.03,l*.6),(.05,l)],5,'#dcefff') for x,l in((-4,.5),(-2.2,.3),(-.6,.6),(1.2,.4),(3,.55),(4.4,.3))]
g.box('fstone',0,-1,66.4,13,7.4,.8,'#e8e4de',skip='u',sub=1.3);g.quad('plain',(-2.7,0,65.96),(2.7,0,65.96),(2.7,4.4,65.96),(-2.7,4.4,65.96),'#141c26',sub=3) if 0 else g.quad('plain',(2.7,0,65.96),(-2.7,0,65.96),(-2.7,4.4,65.96),(2.7,4.4,65.96),'#141c26',sub=3)
for s in(-1,1): tim((s*2.75,0,65.8),(s*2.75,4.5,65.8),.4,.4,TI,(1,0,0))
tim((-3.2,4.6,65.8),(3.2,4.6,65.8),.4,.5,TI);slabsnow(0,6.4,66.4,13,.9,.35);B(0,66.2,6.5,.5);marks['gates']=[[0,-1.6,65.0,'Dojo Hill','dojo']]
# ================= far around
rf=random.Random(31);uh=[]
for _ in range(3000):
    x,z=rf.uniform(66,330),rf.uniform(-300,-60) if rf.random()<.75 else rf.uniform(60,220)
    if x<150 and z>-70: continue
    if any((x-a)**2+(z-b)**2<150 for a,b in uh): continue
    if float(hh(x,z))>VY+16: continue
    uh.append((x,z));y=float(hh(x,z))-1.;w,d,h=rf.uniform(7,12),rf.uniform(6,8),rf.choice([5,6,8]);
    with g.push(x,y,z,rf.uniform(-.5,.5)):
        for k_,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k_*pi/2): g.quad('wing',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),rf.choice(['#f3dfb8','#e8b894','#d99a72']),uv=(0,0,round(a/3)/4,round(h/3)/4),sub=99)
        o=.6;R_=[(-w/2+d*.2,h+d*.42,0),(w/2-d*.2,h+d*.42,0)];g.quad('snow',(-w/2-o,h,d/2+o),(w/2+o,h,d/2+o),R_[1],R_[0],sub=99);g.quad('snow',(w/2+o,h,-d/2-o),(-w/2-o,h,-d/2-o),R_[0],R_[1],sub=99);g.quad('snow',(w/2+o,h,d/2+o),(w/2+o,h,-d/2-o),R_[1],R_[1],sub=99);g.quad('snow',(-w/2-o,h,-d/2-o),(-w/2-o,h,d/2+o),R_[0],R_[0],sub=99)
    if len(uh)>=95: break
peaks(-pi*1.02,pi*.62,620,1.15,-50,30,'#7d97ae','#8ea6c6',5)
SUNRECT=(-28.,130.,-114.,68.,12)
def top(x,z):
    y=np.maximum(hh(x,z),-3);y=np.where((lk(x,z)<1.02),IC,y);y=np.where((z>-36)&(np.abs(x-pc(z))<pw(z)+.6),py(z),y);y=np.where((x>-24.6)&(x<16)&(z<-33)&(z>-60),PLY,y);y=np.where((x>15.9)&(x<33.6)&(z<-42)&(z>-53),PLY,y);y=np.where((np.abs(x-AX)<HW)&(z<-59.6)&(z>AZB),AY+.03,y);y=np.where((x>SXA)&(x<SXB)&(z<SZA)&(z>SZB),SY,y);y=np.where((x>108.6)&(x<127)&(z>-2)&(z<17),PY,y);y=np.where((x<WL(29)+2)&(x>WL(29)-4.6)&(z>18.6)&(z<39.6),0,y)
    td,ty=track(x,z);return np.where((td<2.5)&(x>62),ty+.15,y)
