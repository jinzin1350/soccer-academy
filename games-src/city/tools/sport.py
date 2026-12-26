# Pieces for sport places and for the land far away, used by the newer parts of the city.
import kit; from kit import *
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
def rope(a,b,n,fn,sag=.8,col='#2c2c2c'):
    a,b=np.array(a,float),np.array(b,float);P=[a+(b-a)*t-np.array([0,4*sag*t*(1-t),0]) for t in np.linspace(0,1,n+1)];[g.bar('metal',p,q,.03,.03,col) for p,q in zip(P,P[1:])];[fn(i,(p+q)/2,(b-a)/np.linalg.norm(b-a)) for i,(p,q) in enumerate(zip(P,P[1:]))]
def fhouse(hh,x,z,w,d,h,ry,c,y=None,roof='#ffffff'):
    y=float(hh(x,z))-1.2 if y is None else y
    rq=lambda c_,*a,**k:g.quad('roof',*a,col=c_,**k)
    with g.push(x,y,z,ry):
        for k,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('wing',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),c,uv=(0,0,round(a/3)/4,round(h/3)/4),sub=99)
        o=.5;rr=[(-w/2+d*.3,h+d*.28,0),(w/2-d*.3,h+d*.28,0)]
        rq(roof,(-w/2-o,h,d/2+o),(w/2+o,h,d/2+o),rr[1],rr[0],sub=99);rq(roof,(w/2+o,h,-d/2-o),(-w/2-o,h,-d/2-o),rr[0],rr[1],sub=99);rq(roof,(w/2+o,h,d/2+o),(w/2+o,h,-d/2-o),rr[1],rr[1],sub=99);rq(roof,(-w/2-o,h,-d/2-o),(-w/2-o,h,d/2+o),rr[0],rr[0],sub=99)
def meshland(hh,x0,x1,z0,z1,st,core,tint,far=(260,700,'#b8d2e8'),sink=None,mat='forest'):
    # land as a grid; core(x,z) says what is left out, tint(P,N) gives the colour
    X,Z=np.meshgrid(np.arange(x0,x1+.1,st),np.arange(z0,z1+.1,st));Y=hh(X,Z);n,m=X.shape
    if sink: a,b,c,d=sink;Y=Y-14*ss(0,60,np.minimum(np.minimum(X-a,b-X),np.minimum(Z-c,d-Z))+30)-1.5
    e=1.5;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);ce=P[F].mean(1);F=F[~core(ce[:,0],ce[:,2])];u=np.unique(F);mp=np.full(len(P),-1);mp[u]=np.arange(len(u));Nn=N/np.linalg.norm(N,axis=1,keepdims=True)
    c=tint(P,Nn)*(.80+.4*(np.sin(P[:,0]*.031+P[:,2]*.017)*np.sin(P[:,2]*.043-P[:,0]*.011)*.5+.5))[:,None];k=ss(far[0],far[1],np.hypot(P[:,0],P[:,2]))[:,None];c=c*(1-k*.45)+lin(hexc(far[2]))*k*.45
    g.add(mat,P[u],N[u],(P[u][:,[0,2]]*[1,-1])/SIZE[mat],mp[F],c[u])
def vnoise(x,z,seed):
    rs=np.random.RandomState(seed);T=rs.uniform(-1,1,(64,64));xi=np.floor(x).astype(int);zi=np.floor(z).astype(int);u=x-xi;v=z-zi;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);t=lambda a,b:T[a%64,b%64];return (t(xi,zi)*(1-u)+t(xi+1,zi)*u)*(1-v)+(t(xi,zi+1)*(1-u)+t(xi+1,zi+1)*u)*v
def ridged(x,z,sc,octv=5,seed=3):
    v=0;am=1;w=1;tot=0
    for k in range(octv): n=1-np.abs(vnoise(x/sc*2**k+7.3*k,z/sc*2**k+3.1*k,seed+k))*1.7;n=np.clip(n,0,1)**2;v=v+am*n*w;tot+=am;w=np.clip(n*1.6,0,1);am*=.5
    return v/tot
def peaks(a0,a1,D=620,H=1.,base=-40,snow=120,low='#4f7d6c',mid='#566b8a',seed=3):
    A=np.linspace(a0,a1,520);AA,RR=np.meshgrid(A,np.linspace(0,1,64));D0=D+560*RR;X=np.cos(AA)*D0;Z=np.sin(AA)*D0;t=(AA-a0)/(a1-a0);env=(ss(0,.1,t)*ss(0,.1,1-t))**.7*np.sin(np.clip(RR*1.02,0,1)*pi)**.7;big=.70+.30*np.sin(AA*3.1+1.2)*np.sin(AA*1.3+.4);Y=H*env*big*(60+330*ridged(X,Z,300.,5,seed))+base
    P=np.stack([X,Y,Z],-1);n,m=X.shape;N=np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0));N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]+1e-9);w2=vnoise(X/40,Z/40,9);sn=ss(snow,snow+60,Y+30*w2)*ss(.42,.62,N[...,1]+.08*w2);k=ss(10,120,Y)[...,None];c=lin(hexc(low))*(1-k)+lin(hexc(mid))*k;c=c*(1-sn[...,None])+lin(hexc('#dbe8f5'))*sn[...,None];i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+1,i+m+1],1),np.stack([i,i+m+1,i+m],1)]);PP=P.reshape(-1,3);t=np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]]);F=F[:,::-1] if t[1]<0 else F;ce=PP[F].mean(1);nn=np.cross(PP[F[:,1]]-PP[F[:,0]],PP[F[:,2]]-PP[F[:,0]]);see=(nn*(-ce+[0,20,-40])).sum(1)>-1e3*0-np.linalg.norm(nn,axis=1)*60;F=F[see];u=np.unique(F);mp=np.zeros(len(PP),int);mp[u]=np.arange(len(u));g.add('plain',PP[u],N.reshape(-1,3)[u],np.zeros((len(u),2)),mp[F],c.reshape(-1,3)[u])
