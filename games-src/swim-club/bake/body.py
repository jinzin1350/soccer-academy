# The swimmer's body: one anatomical mesh (MakeHuman hm08, CC0) shaped into two athletes, on a small skeleton made for swimming.
import sys,json,numpy as np,trimesh,fast_simplification as fs; sys.path.insert(0,'/home/claude/face'); from mh import *
from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter
SK=json.load(open('/home/claude/mh/rigs/default.mhskel')); WT=json.load(open('/home/claude/mh/rigs/default_weights.mhw'))['weights']
NAMES=['hips','spine','chest','neck','head']+[b+s for s in 'LR' for b in ('clav','arm1','arm2','fore1','fore2','hand','thigh','shin','foot','toe')]; I={n:i for i,n in enumerate(NAMES)}
def bone(n):
    s=n[-1] if n[-2:] in('.L','.R') else ''; b=n[:-2] if s else n
    if b in('root','pelvis','spine05'): return [('hips',1)]
    if b in('spine04','spine03'): return [('spine',1)]
    if b in('spine02','spine01','breast'): return [('chest',1)]
    if b.startswith('neck'): return [('neck',1)]
    if b=='clavicle': return [('clav'+s,1)]
    if b=='shoulder01': return [('clav'+s,.55),('arm1'+s,.45)]
    m={'upperarm01':'arm1','upperarm02':'arm2','lowerarm01':'fore1','lowerarm02':'fore2','upperleg01':'thigh','upperleg02':'thigh','lowerleg01':'shin','lowerleg02':'shin','foot':'foot'}
    if b in m: return [(m[b]+s,1)]
    if b.startswith(('wrist','metacarpal','finger')): return [('hand'+s,1)]
    if b.startswith('toe'): return [('toe'+s,1)]
    return [('head',1)]
MAN=[('macrodetails/caucasian-male-young',.6),('macrodetails/african-male-young',.25),('macrodetails/asian-male-young',.15),('macrodetails/universal-male-young-maxmuscle-averageweight',.55),('macrodetails/universal-male-young-averagemuscle-averageweight',.45),('macrodetails/proportions/male-young-maxmuscle-averageweight-idealproportions',.8)]
WOM=[('macrodetails/caucasian-female-young',.6),('macrodetails/african-female-young',.2),('macrodetails/asian-female-young',.2),('macrodetails/universal-female-young-maxmuscle-averageweight',.55),('macrodetails/universal-female-young-averagemuscle-averageweight',.45),('macrodetails/proportions/female-young-maxmuscle-averageweight-idealproportions',.8),('breast/female-young-maxmuscle-averageweight-mincup-maxfirmness',1)]
COMMON=both('armslegs/*-hand-fingers-distance-decr',.6)+both('armslegs/*-hand-scale-incr',.15)+both('ears/*-ear-scale-decr',1)+both('ears/*-ear-wing-decr',1)
BT=tri(G['body']); USE=np.unique(BT); MP=np.full(len(V),-1); MP[USE]=np.arange(len(USE)); F0=MP[BT]
JAW=np.zeros(len(V)); 
for _b in WT:
    if _b in('jaw','special04','oris01','oris02') or _b.startswith(('oris03','tongue')):
        for _i,_w in WT[_b]: JAW[_i]+=_w
JAW=np.clip(JAW,0,1)[USE]
def J(v,n): return v[SK['joints'][n]].mean(0)
def joints(v):
    o={'jaw':J(v,'jaw____head'),'lipU':J(v,'oris05____tail') if 0 else J(v,'oris01____tail'),'lipD':J(v,'oris05____tail')}
    for s in 'LR':
        o['clav'+s]=J(v,f'clavicle.{s}____head');o['arm1'+s]=J(v,f'upperarm01.{s}____head');o['fore1'+s]=J(v,f'lowerarm01.{s}____head');o['hand'+s]=J(v,f'wrist.{s}____head');o['arm2'+s]=J(v,f'upperarm02.{s}____head');o['fore2'+s]=J(v,f'lowerarm02.{s}____head')
        o['thigh'+s]=J(v,f'upperleg01.{s}____head');o['shin'+s]=J(v,f'lowerleg01.{s}____head');o['foot'+s]=J(v,f'foot.{s}____head');o['toe'+s]=.5*(J(v,f'toe2-1.{s}____head')+J(v,f'toe4-1.{s}____head'))
        o['tip'+s]=J(v,f'finger3-3.{s}____tail');o['toetip'+s]=J(v,f'toe2-3.{s}____tail')
    o['hips']=.5*(o['thighL']+o['thighR'])+[0,.35,0];o['spine']=J(v,'spine04____head');o['chest']=J(v,'spine02____head');o['neck']=J(v,'neck01____head');o['head']=J(v,'head____head');return o
W0=np.zeros((len(V),len(NAMES)))
for b,l in WT.items():
    for n,k in bone(b):
        for i,w in l: W0[i,I[n]]+=w*k
W0/=np.maximum(W0.sum(1,keepdims=True),1e-9)
def ao(v,f,n,K=160):
    m=trimesh.Trimesh(v,f,process=False); r=np.random.default_rng(2); d=r.normal(size=(K,3)); d/=np.linalg.norm(d,axis=1,keepdims=True); a=np.zeros(len(v))
    for u in d:
        w=n@u; s=np.where(w>.03)[0]; h=m.ray.intersects_first(v[s]+n[s]*.002,np.repeat(u[None],len(s),0)); a[s]+=w[s]*(h<0)
    return np.clip(a/(K*.25),0,1)
def cap(v,o,f):          # a latex cap: a smooth height map round the head, always outside the skull and ears
    c=o['head']+[0,.085,.012]; A,B=96,64; th=np.linspace(0,np.pi*.80,B); ph=np.linspace(0,2*np.pi,A,endpoint=False); D=np.array([[np.sin(t)*np.sin(p),np.cos(t),np.sin(t)*np.cos(p)] for t in th for p in ph])
    m=trimesh.Trimesh(v,f,process=False); L=np.zeros(len(D)); loc,ri,_=m.ray.intersects_location(np.repeat(c[None],len(D),0),D); d=np.linalg.norm(loc-c,axis=1); np.maximum.at(L,ri,np.where(d<.20,d,0)); L[L==0]=.09; H=L.reshape(B,A)
    H[0]=H[0].mean(); S=H.copy()
    for _ in range(9): S=np.maximum(gaussian_filter(S,(2.6,3.0),mode=('nearest','wrap')),H+.0016)
    S=gaussian_filter(S,(1.0,1.2),mode=('nearest','wrap')); S=np.maximum(S,H+.0010); S[0]=S[0].mean(); return c,th,ph,D.reshape(B,A,3),S
def rotto(a,b,k):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);x=np.cross(a,b);l=np.linalg.norm(x)
    if l<1e-6: return np.eye(3)
    from scipy.spatial.transform import Rotation as Ro; return Ro.from_rotvec(x/l*np.arctan2(l,a@b)*k).as_matrix()
def swimhand(v):          # fingers long and together, the way a swimmer holds the water
    v=v.copy(); WW={b:np.array([[i,w] for i,w in l]) for b,l in WT.items() if b.startswith('finger')}
    for s in 'LR':
        wr=J(v,f'wrist.{s}____head'); base=J(v,f'finger3-1.{s}____head'); hd=base-wr; hd/=np.linalg.norm(hd); acr=J(v,f'finger2-1.{s}____head')-J(v,f'finger5-1.{s}____head'); acr-=hd*(acr@hd); acr/=np.linalg.norm(acr)
        for f,off in ((1,.20),(2,-.045),(3,0.),(4,.055),(5,.12)):
            for q in ((1,2,3) if f>1 else (2,3)):
                a=J(v,f'finger{f}-{q}.{s}____head'); b=J(v,f'finger{f}-{q}.{s}____tail'); R=rotto(b-a,hd+acr*off,1.0 if f>1 else .55); m=np.zeros(len(v))
                for k in range(q,4):
                    w=WW[f'finger{f}-{k}.{s}']; np.add.at(m,w[:,0].astype(int),w[:,1])
                # the joint cubes move with their finger
                for k in range(q,4):
                    for e in ('head','tail'):
                        if not(k==q and e=='head'): m[SK['joints'][f'finger{f}-{k}.{s}____{e}']]=1
                m=np.clip(m,0,1)[:,None]; v=v*(1-m)+((v-a)@R.T+a)*m
    return v
EDG=np.unique(np.sort(np.vstack([F0[:,[0,1]],F0[:,[1,2]],F0[:,[2,0]]]),1),axis=0)
def calm(v,o):            # a racing suit presses the body smooth
    q=v[USE].copy(); y0=o['spine'][1]; y1=o['neck'][1]-.3; m=np.clip((q[:,1]-y0+.6)/.8,0,1)*np.clip((y1-q[:,1])/.8,0,1)*np.clip((q[:,2]-.2)/.5,0,1)*np.clip((o['arm1L'][0]+.2-np.abs(q[:,0]))/.4,0,1); y2=o['hips'][1]; m=np.maximum(m,np.clip(1.2-np.abs(q[:,1]-y2+.35)/1.0,0,1)*np.clip((1.0-np.abs(q[:,0]))/.4,0,1)*(q[:,2]>-.2)); deg=np.bincount(EDG.ravel(),minlength=len(q))[:,None]
    for _ in range(70): s=np.zeros_like(q); np.add.at(s,EDG[:,0],q[EDG[:,1]]); np.add.at(s,EDG[:,1],q[EDG[:,0]]); q+=(s/deg-q)*m[:,None]*.6
    v=v.copy(); v[USE]=q; return v
def build(ts):
    v=make(ts+COMMON); v=swimhand(v); v=calm(v,joints(v)); o=joints(v); lo=v[USE][:,1].min(); hi=v[USE][:,1].max(); sc=1/(hi-lo)
    return v,o,lo,sc
out={}
def side(q): return q*np.array([-1,1,1])
if __name__=='__main__':
    for name,ts,H in (('man',MAN,1.86),('woman',WOM,1.74)):
        v,o,lo,sc=build(ts); s=sc*H; X=lambda q:(np.asarray(q)-[0,lo,0])*s; p=X(v[USE]); o={k:X(q) for k,q in o.items()}; n=normals(p,F0); w=W0[USE]
        print(name,len(p),len(F0),'height',np.ptp(p[:,1]).round(3),'arm',np.linalg.norm(o['fore1L']-o['arm1L']).round(3),np.linalg.norm(o['handL']-o['fore1L']).round(3),'leg',np.linalg.norm(o['shinL']-o['thighL']).round(3),np.linalg.norm(o['footL']-o['shinL']).round(3),'span x',p[:,0].max().round(3),'shoulder',o['arm1L'].round(3))
        out[name]=dict(p=p,f=F0,n=n,w=w,o=o)
    np.save('/tmp/body.npy',out,allow_pickle=True)
