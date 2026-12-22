"""Models the player: every garment is a signed-distance shape, meshed, reduced, weighted to the skeleton and saved
as one compact binary (public/player.bin + src/player-meta.json). Rest pose: arms 35 degrees out, facing +z."""
import numpy as np, json, sys
from skimage.measure import marching_cubes
import fast_simplification as fs
F=np.float32
def V(*a): return np.array(a,F)
A35=np.radians(35); ADIR=V(np.sin(A35),-np.cos(A35),0)
SH=V(.146,1.172,-.006); EL=SH+ADIR*.235; WR=EL+ADIR*.215; HP=V(.082,.775,0); KN=V(.085,.425,.004); AN=V(.086,.085,-.012); TOE=V(.092,.03,.085)
BONES=dict(hips=V(0,.80,0),spine=V(0,.92,0),chest=V(0,1.05,0),neck=V(0,1.225,-.008),head=V(0,1.30,0),
 armL=SH,foreL=EL,handL=WR,thighL=HP,shinL=KN,footL=AN,toeL=TOE)
M=V(-1,1,1)
for k in ['arm','fore','hand','thigh','shin','foot','toe']: BONES[k+'R']=BONES[k+'L']*M
NAMES=['hips','spine','chest','neck','head','armL','foreL','handL','armR','foreR','handR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR']
I={n:i for i,n in enumerate(NAMES)}
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def cone(p,a,b,r1,r2,sz=1):
    a=np.asarray(a,F).copy(); b=np.asarray(b,F).copy(); q=p*V(1,1,sz) if sz!=1 else p; a[2]*=sz; b[2]*=sz
    d=b-a; t=np.clip(((q-a)@d)/(d@d),0,1); return np.linalg.norm(q-a-t[...,None]*d,axis=-1)-(r1+(r2-r1)*t)
def ell(p,c,r):
    r=np.asarray(r,F); q=(p-np.asarray(c,F)); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def ssub(a,b,k): return -su(-a,b,k)     # a minus b
def noise(p,f): x,y,z=(p*f)[...,0],(p*f)[...,1],(p*f)[...,2]; return np.sin(x+1.7*np.sin(y*.9+z))*np.sin(y*1.1+1.3*np.sin(z*1.2+x*.7))*np.cos(z+.6*np.sin(x))
# ---------------------------------------------------------------- shapes
def head(p):
    x=np.abs(p[...,0]); q=np.stack([x,p[...,1],p[...,2]],-1)
    d=ell(q,(0,1.452,-.008),(.113,.118,.124))
    d=su(d,ell(q,(0,1.375,.018),(.086,.088,.094)),.06)           # face
    d=su(d,ell(q,(0,1.318,.062),(.036,.027,.034)),.045)          # chin
    d=su(d,ell(q,(.052,1.382,.076),(.034,.03,.028)),.035)        # cheeks
    d=su(d,cone(q,(.012,1.458,.106),(.055,1.458,.090),.011,.009),.025)  # brow
    d=ssub(d,ell(q,(.044,1.421,.129),(.031,.026,.024)),.018)      # eye sockets
    n=su(cone(q,(0,1.432,.112),(0,1.392,.134),.009,.013),ell(q,(.013,1.388,.122),(.011,.009,.012)),.012)
    d=su(d,n,.016)
    lip=ell(q,(0,1.3475,.1035),(.027,.0085,.012)); d=su(d,lip,.008)
    e=ell(q,(.113,1.41,-.008),(.014,.033,.022)); e=ssub(e,ell(q,(.128,1.412,.0),(.010,.021,.012)),.006); d=su(d,e,.012)
    nk=cone(q,(0,1.17,-.02),(0,1.33,-.012),.057,.05); d=su(d,nk,.03)
    return d
def arm(p):
    d=cone(p,SH,EL,.042,.033); d=su(d,cone(p,SH+ADIR*.09+V(0,0,.012),SH+ADIR*.16+V(0,0,.012),.03,.026),.02)
    d=su(d,cone(p,EL,EL+ADIR*.07,.032,.034),.02); d=su(d,cone(p,EL+ADIR*.07,WR,.034,.0225),.02)
    return su(d,hand(p),.015)
def hand(p):
    side=V(np.cos(A35),np.sin(A35),0); fw=V(0,0,1)
    def at(l,f,s=0): return WR+ADIR*l+fw*f+side*s      # l along the arm, f to the front, s away from the body
    d=cone(p,at(.02,-.008),at(.058,-.014),.0165,.0145); d=su(d,cone(p,at(.02,.008),at(.058,.014),.0165,.0145),.014)
    for i,f in enumerate([.0225,.0078,-.0075,-.0215]):
        L=[.034,.038,.035,.028][i]; a=at(.062,f); b=at(.062+L*.62,f*1.06,-.006); c=at(.062+L*.95,f*1.06,-.021)
        d=su(d,su(cone(p,a,b,.0098,.0088),cone(p,b,c,.0088,.0078),.004),.0055)
    t=su(cone(p,at(.014,.02),at(.036,.036,-.005),.0125,.0105),cone(p,at(.036,.036,-.005),at(.06,.038,-.014),.0105,.0088),.005)
    return su(d,t,.01)
def leg(p):
    d=cone(p,HP+V(.004,-.02,0),KN+V(0,.03,0),.077,.05); d=su(d,cone(p,V(.09,.68,.022),V(.088,.52,.018),.05,.04),.03)
    d=su(d,ell(p,KN+V(0,.004,.03),(.034,.04,.026)),.022); d=su(d,cone(p,KN+V(0,.02,0),V(.088,.30,-.014),.047,.046),.03)
    return su(d,cone(p,V(.088,.30,-.014),AN+V(0,.03,0),.043,.03),.03)
def sock(p):
    d=cone(p,V(.086,.372,-.002),V(.088,.29,-.016),.051,.053); d=su(d,cone(p,V(.088,.29,-.016),AN+V(0,.05,0),.05,.035),.03)
    d=su(d,cone(p,V(.087,.31,.022),V(.087,.17,.018),.03,.024),.02)                       # shin pad
    d=su(d,cone(p,AN+V(0,.05,0),AN+V(0,-.02,.02),.036,.036),.03)
    d=np.maximum(d,p[...,1]-.372); y=p[...,1]
    cuff=np.maximum(cone(p,V(.086,.372,-.002),V(.087,.335,-.006),.0545,.0545),np.abs(y-.354)-.016); d=su(d,cuff,.008)
    inner=cone(p,V(.086,.42,-.002),V(.087,.362,-.004),.0465,.0465); d=ssub(d,inner,.004)
    d=d+.0012*np.sin(y*260)*ss(.13,.1,y)
    return d
def boot(p):
    c=V(.088,0,0); q=p-c; x,y,z=q[...,0],q[...,1],q[...,2]
    q=np.stack([x-.006*ss(.0,.13,z),y,z],-1)
    d=ell(q,(0,.04,-.042),(.037,.044,.042)); d=su(d,ell(q,(.0,.034,.03),(.04,.036,.075)),.03); d=su(d,ell(q,(.002,.027,.098),(.044,.028,.052)),.035)
    d=su(d,cone(q,(0,.07,-.02),(0,.108,-.018),.037,.0375),.025)                          # knitted collar
    d=ssub(d,cone(q,(0,.10,-.018),(0,.2,-.018),.0325,.036),.004); d=np.maximum(d,q[...,1]-.118-.12*(q[...,2]*-1-.02)*.5)
    d=np.maximum(d,.012-y)
    ridge=.0016*np.sin((z*.8+x*.9)*190)*ss(.03,.06,z)*ss(.12,.1,z)*ss(.03,.045,y); return d-ridge
def sole(p):
    q=p-V(.088,0,0); q=np.stack([q[...,0]-.006*ss(0,.13,q[...,2]),q[...,1],q[...,2]],-1)
    f=su(ell(q*V(1,0,1),(0,0,-.038),(.036,.05,.046)),ell(q*V(1,0,1),(.002,0,.09),(.045,.05,.063)),.03)
    f=su(f,ell(q*V(1,0,1),(0,0,.025),(.033,.05,.07)),.03)
    lift=.012*ss(.09,.15,q[...,2]); return np.maximum(f,np.abs(q[...,1]-.0095-lift)-.0085)-.0015
def laces(p):
    q=p-V(.088,0,0); d=np.full(p.shape[:-1],9,F)
    for i,z in enumerate([.018,.034,.05,.066]):
        y=.0745-.0115*i-.0004*i*i; s=1 if i%2 else -1
        d=np.minimum(d,cone(q,(-.017,y-.004,z-.003*s),(.019,y-.004,z+.003*s),.0038,.0038))
        d=np.minimum(d,cone(q,(0.001,y+.0015,z),(.001,y+.0015,z+.001),.0046,.0046))
    return d
def folds(p,amp,ax,f):
    return amp*(np.sin(p@V(*ax)*f+1.6*np.sin(p[...,0]*17)+p[...,2]*9))
def torso(p,g=0.):
    x,y,z=p[...,0],p[...,1],p[...,2]
    d=cone(p,(-.052,1.10,-.004),(.052,1.10,-.004),.108+g,.108+g,1.28)
    d=su(d,cone(p,(-.035,.90,0),(.035,.90,0),.098+g,.098+g,1.2),.10)
    sh=np.minimum(cone(p,(0,1.196,-.012),SH+V(-.004,.004,-.004),.05+g,.05+g),cone(p,(0,1.196,-.012),(SH+V(-.004,.004,-.004))*M,.05+g,.05+g))
    return su(d,sh,.05)
def neckcone(p): return cone(p,(0,1.185,-.008),(0,1.40,.03),.062,.074)
def jersey(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]; t=(q-SH)@ADIR
    def tr(g):
        d=torso(q,g+.010); hem=np.full_like(d,9)
        for x in (0,.045): hem=np.minimum(hem,cone(q,(x,.92,0),(x,.76,.004),.098+g,.118+g,1.2))
        return su(d,hem,.05)
    def sl(g): return cone(q,SH-ADIR*.02,SH+ADIR*.19,.054+g,.068+g)
    fo=folds(q,.0032,(.35,1,.2),58)*ss(1.0,.86,y)+folds(q,.0022,(.9,.8,.1),62)*ss(.13,.06,np.linalg.norm(q-V(.12,1.08,.03),axis=-1))
    hemy=.782+.004*np.sin(a*30+p[...,2]*20)
    body=np.maximum(tr(0.)-fo,hemy-y); body=ssub(body,np.maximum(tr(-.013),y-.825),.004)
    sv=np.maximum(sl(0.)-folds(q,.0028,(1,.55,.4),74)*ss(.02,.09,t),t-.15); sv=ssub(sv,np.maximum(sl(-.013),.115-t),.004)
    d=su(body,sv,.035); d=np.where(t>.115,np.minimum(d,sv),d)
    n=neckcone(p); d=ssub(d,n,.006); full=tr(0.); col=np.maximum(np.abs(n-.005)-.009,np.abs(full-.001)-.010); return su(d,col,.008)
def shorts(p):
    a=np.abs(p[...,0]); q=np.stack([a,p[...,1],p[...,2]],-1); y=p[...,1]
    def shape(g):
        d=cone(q,(-.03,.86,0),(.035,.86,0),.10+g,.10+g,1.14); return su(d,cone(q,V(.074,.78,-.002),V(.094,.52,.004),.09+g,.099+g,1.02),.04)
    o=shape(0.)-folds(q,.0036,(.8,.6,.35),46)*ss(.84,.66,y)-folds(q,.002,(1.2,.2,.8),70)*ss(.7,.56,y)
    d=np.maximum(o,np.maximum(.535-y,y-.93)); d=np.maximum(d,.008*ss(.76,.70,y)-a-.02*ss(.70,.78,y))
    return ssub(d,np.maximum(shape(-.013),y-.60),.004)
CR=(0,1.452,-.008)
def scalp(p,g): 
    q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return su(ell(q,CR,(.113+g,.118+g,.124+g)),ell(q,(0,1.40,-.055),(.084+g,.085+g,.07+g)),.03)
def hairline(p,front=1.492,side=1.415,back=1.345):
    x,y,z=np.abs(p[...,0]),p[...,1],p[...,2]; lim=np.where(z>0,side+(front-side)*ss(.03,.095,z),back+(side-back)*ss(-.10,0,z)); return lim-y
def dirs(n):
    i=np.arange(n)+.5; ph=np.arccos(1-2*i/n); th=np.pi*(1+5**.5)*i; return np.stack([np.cos(th)*np.sin(ph),np.cos(ph),np.sin(th)*np.sin(ph)],-1).astype(F)
def hair_short(p):          # textured crop, swept forward and up
    d=ssub(scalp(p,.013),-hairline(p,1.5,1.43,1.36),.012); 
    for u in dirs(170):
        c=V(*CR)+u*V(.12,.124,.128)
        if u[1]<.12 or (u[2]>.55 and u[1]<.42): continue
        tip=c+u*.016+V(.006*np.sin(c[2]*90),.008,.018); d=su(d,cone(p,c-u*.008,tip,.0125,.0035),.007)
    return d
def hair_curly(p):
    d=ssub(scalp(p,.02),-hairline(p,1.5,1.425,1.34),.015)
    for i,u in enumerate(dirs(230)):
        c=V(*CR)+u*V(.138,.147,.146)*(1+.05*np.sin(i*2.4)); 
        if c[1]<1.40 and c[2]>-.05: continue
        if c[1]<1.35 or (c[2]>.075 and c[1]<1.50): continue
        d=su(d,np.linalg.norm(p-c,axis=-1)-(.0185+.004*np.sin(i*7.1)),.006)
    return d
def hair_tail(p):           # pulled back, ponytail
    d=ssub(scalp(p,.009),-hairline(p,1.505,1.44,1.352),.008); d=d-.0014*np.sin(np.arctan2(p[...,0],p[...,1]-1.44)*34)*ss(-.13,-.02,p[...,2]*-1+.0)
    pts=[V(0,1.512,-.135),V(0,1.515,-.175),V(.004,1.46,-.212),V(.006,1.38,-.222),V(0,1.30,-.205),V(-.004,1.245,-.19)]; r=[.02,.031,.036,.033,.024,.006]
    for i in range(5): d=su(d,cone(p,pts[i],pts[i+1],r[i],r[i+1]),.012)
    return d-.0016*np.sin(p[...,0]*330)*ss(-.16,-.19,p[...,2])
def hair_side(p):           # longer top swept to one side, short sides
    d=ssub(scalp(p,.006),-hairline(p,1.5,1.42,1.35),.006)
    for u in dirs(260):
        if u[1]<.42 or (u[2]>.72 and u[1]<.5): continue
        c=V(*CR)+u*V(.115,.12,.126); tip=c+V(.044,.016+.022*max(0,u[2]),.012)+u*.018; mid=(c+tip)/2+u*.014
        d=su(d,su(cone(p,c,mid,.0135,.012),cone(p,mid,tip,.012,.004),.004),.006)
    return d
def hair_flat(p):           # tall curly top with a fade
    d=ssub(scalp(p,.004),-hairline(p,1.5,1.425,1.36),.004)
    for i,u in enumerate(dirs(260)):
        if u[1]<.45: continue
        c=V(*CR)+u*V(.108,.13,.118)+V(0,.022,0); c[1]=min(c[1]+.012,1.622)
        if c[2]>.085 and c[1]<1.51: continue
        d=su(d,np.linalg.norm(p-c,axis=-1)-(.0175+.004*np.sin(i*5.3)),.005)
    return d
def eyes(p): q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return ell(q,(.043,1.4205,.0905),(.0285,.0262,.0205))
def band(p): return np.maximum(np.abs(scalp(p,.0085)+0)-.0045,np.abs((p[...,1]-1.492)-.18*(p[...,2]))-.0105)
# ---------------------------------------------------------------- weights
def W(n): return np.zeros((n,len(NAMES)),F)
def wleg(p,S,lo=False):
    w=W(len(p)); y=p[:,1]; a=ss(.72,.83,y); k=ss(.375,.475,y); f=ss(.065,.115,y); t=ss(.045,.075,p[:,2])*ss(.1,.06,y)
    w[:,0]=a; w[:,I['thigh'+S]]=(1-a)*k; w[:,I['shin'+S]]=(1-a)*(1-k)*f; r=(1-a)*(1-k)*(1-f); w[:,I['toe'+S]]=r*t; w[:,I['foot'+S]]=r*(1-t); return w
def wboot(p,S):
    w=W(len(p)); y=p[:,1]; f=ss(.075,.115,y); t=ss(.045,.085,p[:,2]); w[:,I['shin'+S]]=f; w[:,I['toe'+S]]=(1-f)*t; w[:,I['foot'+S]]=(1-f)*(1-t); return w
def warm(p,S):
    s=V(1,1,1) if S=='L' else M; q=p*s; w=W(len(p)); t=(q-SH)@ADIR; a=ss(-.05,.06,t); e=ss(.205,.265,t); h=ss(.43,.47,t)
    w[:,2]=1-a; w[:,I['arm'+S]]=a*(1-e); w[:,I['fore'+S]]=a*e*(1-h); w[:,I['hand'+S]]=a*e*h; return w
def wtorso(p):
    w=W(len(p)); y=p[:,1]; c=ss(.94,1.08,y); h=ss(.94,.82,y); w[:,2]=c; w[:,0]=(1-c)*h; w[:,1]=(1-c)*(1-h)
    x=p[:,0]
    for S,s in (('L',1),('R',-1)):
        q=p*V(s,1,1); t=(q-SH)@ADIR; perp=np.linalg.norm(q-SH-t[:,None]*ADIR,axis=1); a=ss(-.055,.075,t)*ss(.095,.150,q[:,0])*ss(.135,.085,perp); w*=(1-a)[:,None]; w[:,I['arm'+S]]+=a
        l=ss(.0,.09,q[:,0])*ss(.84,.76,y)*.45; w[:,0]-=np.minimum(l,w[:,0]); w[:,I['thigh'+S]]+=l
    w=np.clip(w,0,None); return w/w.sum(1,keepdims=True)
def wshorts(p):
    w=W(len(p)); y=p[:,1]; a=ss(.70,.84,y); l=ss(-.03,.03,p[:,0]); w[:,0]=a; w[:,I['thighL']]=(1-a)*l; w[:,I['thighR']]=(1-a)*(1-l); return w
def whead(p): w=W(len(p)); y=p[:,1]; h=ss(1.24,1.33,y); c=ss(1.25,1.19,y); w[:,4]=h; w[:,2]=c*(1-h); w[:,3]=(1-c)*(1-h); return w
def one(n): 
    def f(p): w=W(len(p)); w[:,I[n]]=1; return w
    return f
# ---------------------------------------------------------------- meshing
def mesh(f,lo,hi,h,target):
    ax=[np.arange(l-h*2,u+h*3,h,dtype=F) for l,u in zip(lo,hi)]; g=np.empty([len(a) for a in ax],F)
    Y,Z=np.meshgrid(ax[1],ax[2],indexing='ij')
    for i in range(0,len(ax[0]),12):
        xs=ax[0][i:i+12]; P=np.stack(np.broadcast_arrays(xs[:,None,None],Y[None],Z[None]),-1).astype(F); g[i:i+12]=f(P)
    v,t,_,_=marching_cubes(g,0,spacing=(h,h,h)); v=(v+np.array([a[0] for a in ax])).astype(F); t=t[:,::-1].astype(np.int32) if True else t
    # drop specks
    if len(t)>target: v,t=fs.simplify(v,t,target_count=target,agg=4); v=v.astype(F)
    return clean(f,v,t)
def grad(f,v,e=.0016):
    n=np.stack([f(v+V(*(e if k==j else 0 for k in range(3))))-f(v-V(*(e if k==j else 0 for k in range(3)))) for j in range(3)],-1); return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def clean(f,v,t):
    n=grad(f,v); d=f(v); v=v-n*np.clip(d,-.003,.003)[:,None]     # settle on the surface
    fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); 
    if (fn*n[t].mean(1)).sum()<0: t=t[:,::-1]
    return v,n.astype(F),t
def mir(m): v,n,t=m; return v*M,n*M,t[:,::-1]
Z=dict(skin=0,jersey=1,shorts=2,sock=3,boot=4,sole=5,lace=6,eye=7,hair=8,band=9)
q=float(sys.argv[1]) if len(sys.argv)>1 else 1
def occl(p): 
    d=np.minimum(np.minimum(jersey(p),shorts(p)),head(p)); a=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); return np.minimum(d,np.minimum(np.minimum(leg(a),sock(a)),np.minimum(boot(a),arm(a))))
def ao(v,n):
    o=np.zeros(len(v),F); t=0
    for h,w in ((.012,1),(.028,.8),(.055,.6),(.10,.4)): o+=w*np.clip((h-occl(v+n*h))/h,0,1); t+=w
    return np.clip(1-1.05*o/t,.25,1)
def build(parts):
    P,N,T,Zn,Ws,off=[],[],[],[],[],0
    for (v,n,t),z,w in parts: P.append(v);N.append(n);T.append(t+off);Zn.append(np.full(len(v),Z[z]));Ws.append(w(v));off+=len(v)
    P=np.concatenate(P);N=np.concatenate(N);T=np.concatenate(T);Zn=np.concatenate(Zn);w=np.concatenate(Ws); o=ao(P,N)
    idx=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,idx,1); ww/=ww.sum(1,keepdims=True); wi=np.round(ww*255).astype(int); wi[:,0]+=255-wi.sum(1)
    return P,N,T,Zn,o,idx,wi
L='L'; R='R'
def body(k,h):
    j=mesh(jersey,(-.34,.75,-.17),(.34,1.27,.17),h,int(7600*k)); s=mesh(shorts,(-.27,.5,-.17),(.27,.95,.17),h,int(4200*k)); hd=mesh(head,(-.14,1.15,-.15),(.14,1.59,.17),h*.72,int(6600*k))
    a=mesh(arm,(.13,.60,-.07),(.56,1.26,.08),h*.8,int(3400*k)); lg=mesh(lambda p:np.maximum(leg(p),np.maximum(p[...,1]-.66,.34-p[...,1])),(.0,.32,-.10),(.19,.68,.12),h,int(900*k))
    sk=mesh(lambda p:np.maximum(sock(p),.07-p[...,1]),(.0,.06,-.10),(.17,.40,.10),h*.8,int(1900*k)); bt=mesh(boot,(.02,.0,-.10),(.16,.15,.17),h*.6,int(2300*k)); sl=mesh(sole,(.02,-.01,-.10),(.16,.04,.17),h*.6,int(500*k)); lc=mesh(laces,(.05,.02,.0),(.13,.09,.08),h*.4,int(360*k))
    ey=mesh(eyes,(-.08,1.38,.06),(.08,1.45,.12),h*.4,int(700*k))
    P=[(j,'jersey',wtorso),(s,'shorts',wshorts),(hd,'skin',whead),(ey,'eye',one('head'))]
    for S,m in ((L,lambda x:x),(R,mir)):
        P+=[(m(a),'skin',lambda p,S=S:warm(p,S)),(m(lg),'skin',lambda p,S=S:wleg(p,S)),(m(sk),'sock',lambda p,S=S:wboot(p,S) if 0 else wleg(p,S)),(m(bt),'boot',lambda p,S=S:wboot(p,S)),(m(sl),'sole',lambda p,S=S:wboot(p,S)),(m(lc),'lace',lambda p,S=S:wboot(p,S))]
    return build(P)
out=bytearray(); meta=dict(names=NAMES,bones={k:[round(float(x),5) for x in v] for k,v in BONES.items()},meshes={})
def put(a):
    while len(out)%4: out.append(0)
    o=len(out); out.extend(a.tobytes()); return o
def save(name,b):
    P,N,T,Zn,o,idx,wi=b; assert len(P)<65535
    # vertices of the two triangles that share an edge sit together: smaller file, better cache use
    used=np.unique(T); mp=np.full(len(P),-1); order=[]; 
    flat=T.reshape(-1); _,first=np.unique(flat,return_index=True); order=flat[np.sort(first)]; mp[order]=np.arange(len(order))
    P,N,Zn,o,idx,wi=P[order],N[order],Zn[order],o[order],idx[order],wi[order]; T=mp[T]
    m=dict(n=len(P),t=len(T),pos=put(np.round(P*20000).astype(np.int16)),nrm=put(np.pad(np.round(N*127).astype(np.int8),((0,0),(0,1)))),
      za=put(np.stack([Zn,np.round(o*255)],1).astype(np.uint8)),si=put(idx.astype(np.uint8)),sw=put(wi.astype(np.uint8)),idx=put(T.astype(np.uint16)))
    meta['meshes'][name]=m; print(name,len(P),'verts',len(T),'tris',flush=True)
def crowd():
    h=.013; f=lambda a: a
    P=[(mesh(jersey,(-.34,.75,-.17),(.34,1.27,.17),h,120),'jersey',wtorso),(mesh(shorts,(-.27,.5,-.17),(.27,.95,.17),h,70),'shorts',wshorts),(mesh(head,(-.14,1.15,-.15),(.14,1.59,.17),h*.8,120),'skin',whead),(mesh(lambda p:hair_short(p),(-.19,1.17,-.28),(.19,1.70,.20),h,80),'hair',one('head'))]
    a=mesh(arm,(.13,.60,-.07),(.56,1.26,.08),h*.7,60); lg=mesh(lambda p:np.minimum(leg(p),boot(p)),(-.01,.0,-.10),(.19,.68,.17),h*.8,40)
    for S,m in ((L,lambda x:x),(R,mir)): P+=[(m(a),'skin',lambda p,S=S:warm(p,S)),(m(lg),'sock',lambda p,S=S:wleg(p,S))]
    return build(P)
save('crowd',crowd())
save('body',body(1.0*q,.0055)); save('mid',body(.2,.0065)); save('low',body(.075,.011))
for nm,f,t in (('short',hair_short,4200),('curly',hair_curly,5200),('tail',hair_tail,4200),('side',hair_side,4600),('flat',hair_flat,4600)):
    m=mesh(f,(-.19,1.17,-.28),(.19,1.70,.20),.0055,int(t*q)); save('hair_'+nm,build([(m,'hair',one('head'))]))
save('band',build([(mesh(band,(-.15,1.42,-.17),(.15,1.56,.17),.004,1200),'band',one('head'))]))
open('public/player.bin','wb').write(out); json.dump(meta,open('src/player-meta.json','w')); print(len(out)//1024,'KB')
