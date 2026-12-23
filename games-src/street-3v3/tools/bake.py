import os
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
def head(p):      # the eyes are painted on: the lids and the ball are one smooth, gently rounded form
    x=np.abs(p[...,0]); q=np.stack([x,p[...,1],p[...,2]],-1)
    d=ell(q,(0,1.462,-.012),(.113,.113,.121))                    # skull
    d=su(d,ell(q,(0,1.392,.012),(.090,.088,.094)),.05)           # face
    d=su(d,cone(q,(.068,1.366,.002),(.022,1.322,.066),.024,.019),.04)   # jaw
    d=su(d,ell(q,(0,1.3155,.076),(.021,.0165,.019)),.026)        # chin
    d=su(d,ell(q,(.050,1.380,.070),(.031,.028,.027)),.036)       # cheeks
    d=su(d,cone(q,(.012,1.466,.099),(.062,1.464,.076),.009,.007),.030)  # brow ridge
    d=ssub(d,ell(q,(.041,1.425,.128),(.036,.028,.0240)),.022)    # socket
    d=su(d,ell(q,(.0420,1.4215,.0710),(.0325,.0290,.0315)),.012) # ball and lids
    n=su(cone(q,(0,1.440,.099),(0,1.404,.113),.0075,.0095),ell(q,(0,1.3965,.1185),(.0118,.0098,.0118)),.012)
    n=su(n,ell(q,(.0105,1.3935,.1100),(.0080,.0066,.0095)),.007); d=su(d,n,.013)
    d=su(d,ell(q,(0,1.3500,.0950),(.026,.0110,.0110)),.014)   # lips: one soft form, the mouth is painted
    a=.50; r=q-V(.1085,1.4060,-.012); r=np.stack([r[...,0]*np.cos(a)+r[...,2]*np.sin(a),r[...,1],-r[...,0]*np.sin(a)+r[...,2]*np.cos(a)],-1)   # an ear, turned out from the head
    e=ell(r,(0,.004,0),(.0095,.0290,.0215)); e=su(e,ell(r,(0,-.021,.006),(.0085,.0105,.0100)),.008)
    e=ssub(e,ell(r,(.0110,.005,.002),(.0085,.0195,.0125)),.004); e=su(e,ell(r,(.003,-.002,.0145),(.0050,.0075,.0045)),.004); d=su(d,e,.006)
    nk=cone(q,(0,1.17,-.020),(0,1.335,-.016),.056,.046); d=su(d,nk,.030)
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
def tuft(p,c,u,flow,l,r0,r1=.003,lift=.0,k=.006):   # one lock: leaves the head, then follows the flow
    m=c+u*(l*.34)+flow*(l*.45)+V(0,lift,0); t=c+u*(l*.30)+flow*l+V(0,lift*1.3,0); return su(cone(p,c-u*.006,m,r0,r0*.86),cone(p,m,t,r0*.86,r1),k)
def hair_short(p):          # a textured crop: overlapping locks swept forward, lifted at the front
    d=ssub(scalp(p,.011),-hairline(p,1.505,1.44,1.352),.008)
    for i,u in enumerate(dirs(300)):
        c=V(*CR)+u*V(.113,.117,.123); s1,s2=np.sin(i*1.9),np.sin(i*3.7)
        if u[1]<.20 or (u[2]>.60 and u[1]<.45): continue
        fr=ss(-.1,.75,u[2]); f=V(.34*s1+.22,.10+.95*fr,.80-.35*fr); f=f-u*(f@u)*(.80-.55*fr); f/=np.linalg.norm(f); top=ss(.15,.65,u[1])
        d=su(d,tuft(p,c,u,f,(.030+.022*top)*(1+.18*s2),.0145,.0012,.004*fr),.0075)
    return d
def hair_curly(p):          # a rounded head of curls
    d=ssub(scalp(p,.022),-hairline(p,1.505,1.43,1.345),.015)
    for i,u in enumerate(dirs(330)):
        c=V(*CR)+u*V(.134,.142,.142)*(1+.045*np.sin(i*2.4))
        if c[1]<1.41 and c[2]>-.05: continue
        if c[1]<1.352 or (c[2]>.070 and c[1]<1.505): continue
        d=su(d,np.linalg.norm(p-c,axis=-1)-(.0160+.0035*np.sin(i*7.1)),.0045)
    return d
def hair_tail(p):           # pulled back into a full ponytail, two loose locks in front
    d=ssub(scalp(p,.011),-hairline(p,1.508,1.445,1.355),.008); w=np.arctan2(p[...,0],-(p[...,2]-.10)); d=d-.0021*np.sin(w*26+p[...,1]*30)*ss(1.40,1.46,p[...,1])
    pts=[V(0,1.520,-.120),V(0,1.545,-.165),V(.006,1.515,-.222),V(.010,1.42,-.246),V(.004,1.32,-.232),V(-.008,1.225,-.196)]; r=[.022,.034,.047,.050,.036,.006]
    for i in range(5): d=su(d,cone(p,pts[i],pts[i+1],r[i],r[i+1]),.014)
    d=d-.0026*np.sin(np.arctan2(p[...,0]-.004,p[...,2]+.225)*9+p[...,1]*18)*ss(-.15,-.19,p[...,2])
    for s in (1,-1): d=su(d,su(cone(p,V(.030*s,1.532,.092),V(.074*s,1.500,.092),.010,.010),cone(p,V(.074*s,1.500,.092),V(.101*s,1.425,.058),.010,.003),.004),.006)
    return d
def hair_side(p):           # long on top and swept across, short at the sides
    d=ssub(scalp(p,.007),-hairline(p,1.505,1.43,1.352),.006)
    for i,u in enumerate(dirs(270)):
        if u[1]<.36 or (u[2]>.72 and u[1]<.45): continue
        c=V(*CR)+u*V(.114,.119,.125); f=V(.92,.30+.30*max(0,u[2]),.28*np.sin(i*1.3)+.18); f/=np.linalg.norm(f)
        d=su(d,tuft(p,c,u,f,(.050+.014*np.sin(i*2.1)),.0150,.0012,.012*max(0,u[2]+.2)),.0055)
    return d
def hair_flat(p):           # a rounded high top of tight curls over a clean fade
    d=ssub(scalp(p,.0045),-hairline(p,1.505,1.43,1.36),.004)
    top=ell(p,(0,1.522,-.012),(.110,.088,.116)); top=np.maximum(top,1.500-p[...,1]+.06*p[...,2]); d=su(d,top,.010)
    for i,u in enumerate(dirs(460)):
        c=V(0,1.522,-.012)+u*V(.110,.088,.116)
        if c[1]<1.503 or (c[2]>.080 and c[1]<1.512): continue
        d=su(d,np.linalg.norm(p-c,axis=-1)-(.0112+.0028*np.sin(i*5.3)),.0035)
    return d
def hair_puffs(p):          # two big puffs, with a parting
    d=ssub(scalp(p,.0070),-hairline(p,1.505,1.44,1.352),.006); d=d-.0014*np.sin(np.arctan2(np.abs(p[...,0])-.07,p[...,1]-1.53)*18)
    d=ssub(d,np.maximum(np.abs(p[...,0])-.0022,1.45-p[...,1]),.003)
    for s in (1,-1):
        c0=V(.098*s,1.566,-.030); d=su(d,np.linalg.norm(p-c0,axis=-1)-.052,.010)
        for i,u in enumerate(dirs(120)): d=su(d,np.linalg.norm(p-c0-u*(.057+.004*np.sin(i*2.2)),axis=-1)-(.0145+.003*np.sin(i*4.7)),.0045)
        t=np.abs(np.linalg.norm((p-V(.066*s,1.532,-.022)),axis=-1)-.030)
    return d
def hair_mop(p):            # straight and heavy, with a feathered fringe that stops above the eyes
    d=ssub(scalp(p,.013),-hairline(p,1.500,1.415,1.340),.010); crown=V(.020,1.578,-.040)
    for i,u in enumerate(dirs(260)):
        c=V(*CR)+u*V(.116,.120,.126); s1,s2=np.sin(i*1.7),np.sin(i*2.9)
        if c[1]<1.455 or (c[2]>.02 and c[1]<1.500): continue
        g=c-crown; g=g-u*(g@u); g=g/max(1e-4,np.linalg.norm(g)); f=g*1.0+V(.22+.14*s1,-.10,0); f=f-u*(f@u)*.75; f/=np.linalg.norm(f)
        l=.050+.010*s2; l=min(l,(c[1]-1.468)/max(.05,-f[1])*.98) if c[2]>.0 and f[1]<-.05 else l
        d=su(d,tuft(p,c,u,f,max(.012,l),.0165,.0025,.002),.0085)
    return d
def band(p): return np.maximum(np.abs(scalp(p,.0125)+0)-.0050,np.abs((p[...,1]-1.500)-.18*(p[...,2]))-.0110)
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
Z=dict(skin=0,jersey=1,shorts=2,sock=3,boot=4,sole=5,lace=6,eye=7,hair=8,band=9,card=13)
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
    P=np.concatenate(P);N=np.concatenate(N);T=np.concatenate(T);Zn=np.concatenate(Zn);w=np.concatenate(Ws); o=ao(P,N); fc=(Zn==0)&(np.abs(P[:,0])<.12)&(P[:,1]>1.30); o=np.where(fc,o+(1-o)*.60*ss(1.30,1.35,P[:,1])*ss(.02,.06,P[:,2]),o); hd=(Zn==0)&(np.abs(P[:,0])<.075)&(P[:,1]>1.1)&(P[:,1]<1.31); k=ss(1.265,1.31,P[:,1]); o=np.where(hd,k*o+(1-k)*(.42+.40*ss(1.19,1.29,P[:,1])),o)
    idx=np.argsort(-w,1)[:,:4]; ww=np.take_along_axis(w,idx,1); ww/=ww.sum(1,keepdims=True); wi=np.round(ww*255).astype(int); wi[:,0]+=255-wi.sum(1)
    return P,N,T,Zn,o,idx,wi
L='L'; R='R'
def body(k,h):
    j=mesh(jersey,(-.34,.75,-.17),(.34,1.27,.17),h*(.68 if k>.5 else 1),int(9000*k)); s=mesh(shorts,(-.27,.5,-.17),(.27,.95,.17),h,int(4200*k))
    a=mesh(arm,(.13,.60,-.07),(.56,1.26,.08),h*.8,int(3400*k)); lg=mesh(lambda p:np.maximum(leg(p),np.maximum(p[...,1]-.66,.34-p[...,1])),(.0,.32,-.10),(.19,.68,.12),h,int(900*k))
    sk=mesh(lambda p:np.maximum(sock(p),.07-p[...,1]),(.0,.06,-.10),(.17,.40,.10),h*.8,int(1900*k)); bt=mesh(boot,(.02,.0,-.10),(.16,.15,.17),h*.6,int(2300*k)); sl=mesh(sole,(.02,-.01,-.10),(.16,.04,.17),h*.6,int(500*k)); lc=mesh(laces,(.05,.02,.0),(.13,.09,.08),h*.4,int(360*k))
    P=[(j,'jersey',wtorso),(s,'shorts',wshorts)]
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
sys.path.insert(0,'/home/claude/face'); import hair
def bald(g,front,side,back):      # a cap that thins to nothing at the hairline
    def f(p): e=ss(-.002,.036,-hairline(p,front,side,back)); d=scalp(p,0)-(g*e-.007*(1-e)); return np.maximum(d,hairline(p,front-.006,side-.006,back-.006))
    return f
def core_curly(p): return su(bald(.018,1.505,1.435,1.350)(p),np.maximum(ell(p,(0,1.456,-.012),(.129,.139,.137)),np.where(p[...,2]>.02,1.512-p[...,1]-.10*np.clip(.09-p[...,2],0,.07)*8*.12,1.400-p[...,1])),.01)
def core_flat(p): return su(bald(.005,1.503,1.43,1.36)(p),np.maximum(ell(p,(0,1.522,-.012),(.108,.087,.114)),1.504-p[...,1]+.06*p[...,2]),.008)
def core_puffs(p): return np.minimum(ssub(bald(.007,1.503,1.44,1.352)(p),np.maximum(np.abs(p[...,0])-.0018,1.45-p[...,1]),.003),np.linalg.norm(np.stack([np.abs(p[...,0])-.098,p[...,1]-1.566,p[...,2]+.030],-1),axis=-1)-.056)
for nm,f in (('short',bald(.006,1.505,1.44,1.352)),('side',bald(.006,1.505,1.44,1.352)),('mop',bald(.008,1.504,1.43,1.345)),('tail',bald(.0085,1.508,1.440,1.355)),('curly',core_curly),('flat',core_flat),('puffs',core_puffs)):
    m=mesh(f,(-.20,1.17,-.32),(.20,1.72,.20),.0050,1700); a=build([(m,'hair',one('head'))]); v,n,t,c=hair.cards(nm); b=build([((v.astype(F),n.astype(F),t),'card',one('head'))])
    L=len(a[0]); P=np.concatenate([a[0],b[0]]); N=np.concatenate([a[1],b[1]]); T_=np.concatenate([a[2],b[2]+L]); X=[np.concatenate([a[k],b[k]]) for k in (3,4,5,6)]
    X[1][L:]=np.clip(.45+.55*c[:,1],0,1)
    meta['meshes']['hair_'+nm]=dict(n=len(P),t=len(T_),pos=put(np.round(P*20000).clip(-32767,32767).astype(np.int16)),nrm=put(np.pad(np.round(N*127).astype(np.int8),((0,0),(0,1)))),za=put(np.stack([X[0],np.round(X[1]*255)],1).astype(np.uint8)),one=4,dbl=len(a[2])*3,idx=put(T_.astype(np.uint16)),can=put(np.round(np.concatenate([np.zeros((L,3)),c])*8000).astype(np.int16)))
    print('hair_'+nm,len(P),'verts',len(T_),'tris',flush=True)
save('band',build([(mesh(band,(-.15,1.42,-.17),(.15,1.56,.17),.003,1600),'band',one('head'))]))
open('public/player.bin','wb').write(out); json.dump(meta,open('src/player-meta.json','w')); print(len(out)//1024,'KB')

os.system(sys.executable+' /home/claude/face/heads.py public/player.bin src/player-meta.json')
