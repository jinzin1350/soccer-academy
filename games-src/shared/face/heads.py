# Heads for every player: one anatomical mesh (MakeHuman hm08, CC0), many faces. Adds them to player.bin / player-meta.json.
import json,sys,trimesh,fast_simplification as fs
from mh import *; import mask
HEADS={
 'kian':(macro(.85,.28,dict(caucasian=.72,african=.10,asian=.18)),[('head/head-oval',.4),('nose/nose-point-up',.25),('mouth/mouth-scale-horiz-incr',.15)]),
 'zuri':(macro(.0,.34,dict(african=.85,caucasian=.15)),[('head/head-oval',.5),('nose/nose-scale-horiz-decr',.25),('mouth/mouth-scale-horiz-incr',.15)]),
 'mika':(macro(.80,.28,dict(asian=.95,caucasian=.05)),[('head/head-round',.35),('nose/nose-point-up',.2)]),
 'ruby':(macro(.0,.34,dict(caucasian=1)),[('head/head-oval',.35),('nose/nose-scale-horiz-decr',.3),('nose/nose-point-up',.4),('mouth/mouth-scale-horiz-incr',.12)]),
 'kofi':(macro(.85,.32,dict(african=.90,caucasian=.10)),[('head/head-rectangular',.2),('nose/nose-scale-horiz-decr',.15)]),
 'lina':(macro(.0,.40,dict(asian=.45,caucasian=.45,african=.10)),[('head/head-oval',.5),('nose/nose-point-up',.3)]),
 'max':(macro(1,.95,dict(caucasian=.8,african=.2)),[('head/head-square',.2)]),
}
KID=both('eyes/*-eye-bag-decr',.8)+both('eyes/*-eye-bag-in',.4)+[('eyebrows/eyebrows-angle-up',.45)]+both('eyes/*-eye-scale-incr',.95)+both('eyes/*-eye-height2-incr',.40)+both('eyes/*-eye-height3-incr',.25)+both('cheek/*-cheek-volume-incr',.45)+[('mouth/mouth-laugh-lines-in',.0),('head/head-fat-incr',.22),('chin/chin-height-decr',.25)]+[('nose/nose-scale-vert-decr',.25),('nose/nose-scale-depth-decr',.25),('head/head-age-decr',.75)]+both('ears/*-ear-wing-decr',.6)
def verts(n): m,x=HEADS[n]; return make(m+x+[(a,w*(.35 if n=='max' else 1)) for a,w in KID])
b=tri(G['body']); ey=np.unique(np.array(G['helper-l-eye'])); C0=V[b].mean(1)
ref=verts('kian'); eyec=lambda v:.5*(v[ey].min(0)+v[ey].max(0)); 
keep=(ref[b][:,:,1].min(1)>eyec(ref)[1]-1.95)&(np.abs(ref[b][:,:,0]).max(1)<.95); b=b[keep]
use=np.unique(b); mp=np.full(len(V),-1); mp[use]=np.arange(len(use)); b=mp[b]; NB=len(use)
# eyeballs: a dome for each eye, painted in its own space
th=np.linspace(0,1.75,17); ph=np.linspace(0,2*np.pi,25)[:-1]; dome=np.array([[np.sin(a)*np.cos(p),np.sin(a)*np.sin(p),np.cos(a)] for a in th for p in ph]); dt=[]
for i in range(16):
    for j in range(24): p,q=i*24+j,i*24+(j+1)%24; dt+=[[p,p+24,q],[q,p+24,q+24]]
dt=np.array(dt); dt=dt[np.linalg.norm(np.cross(dome[dt[:,1]]-dome[dt[:,0]],dome[dt[:,2]]-dome[dt[:,0]]),axis=1)>1e-9]
teeth=np.unique(np.array(G['helper-upper-teeth'])); tt=tri(G['helper-upper-teeth']); m2=np.full(len(V),-1); m2[teeth]=np.arange(len(teeth)); tt=m2[tt]
# lashes: strips that already follow the lids
la=[];lt=[];lc=[]
for s in 'lr':
    f=np.array(G[f'helper-{s}-eyelashes-2']); i=np.unique(f); r=np.full(len(V),-1); r[i]=np.arange(len(i))+sum(map(len,la)); la.append(i); lt.append(r[tri(f.tolist())])
    d=np.linalg.norm(V[i][:,None]-V[use][None],axis=2).min(1); u=(np.abs(V[i][:,0])-.16)/.30; lc.append(np.stack([u,np.clip(d/.075,0,1.2),np.zeros(len(i))],1))
la=np.concatenate(la); lt=np.concatenate(lt); lc=np.concatenate(lc)
ND=len(dome); parts=[b,dt+NB,dt+NB+ND,tt+NB+2*ND,lt+NB+2*ND+len(teeth)]; idx=np.concatenate(parts); N=NB+2*ND+len(teeth)+len(la)
zone=np.concatenate([np.full(NB,10),np.full(2*ND,7),np.full(len(teeth),12),np.full(len(la),11)])
SC=.1435; EY=1.4105
def place(v,n):          # into the player's space, eyes at a fixed height
    e=eyec(v); r=.5*(v[ey].max(0)-v[ey].min(0)).max(); c=np.array([e,e*[-1,1,1]]); 
    body=v[use]; lid=np.where((V[:,0]>.24)&(V[:,0]<.38)&(np.abs(V[:,1]-7.287)<.062)&(V[:,2]>1.25))[0]; lid=lid[np.isin(lid,use)]; my=.5*(v[lid,1].min()+v[lid,1].max()); a=np.arcsin(np.clip((my-e[1])/r+.0,-.5,.5)); R=np.array([[1,0,0],[0,np.cos(a),np.sin(a)],[0,-np.sin(a),np.cos(a)]]); dm=dome@R.T
    full=np.concatenate([body]+[cc+dm*r for cc in c]+[v[teeth]+[0,-.045,.050],v[la]])
    o=np.stack([full[:,0],full[:,1]-e[1],full[:,2]-(e[2]-.60)],1)*SC; o[:,1]+=EY
    yc=np.full(N,9.); yc[:NB]=V[use][:,1]; zc=np.zeros(N); zc[:NB]=V[use][:,2]; w=np.clip((6.20+.45*np.clip((.35-zc)/.5,0,1)-yc)/.42,0,1); w=w*w*(3-2*w); cz=-.014; q=np.hypot(o[:,0],o[:,2]-cz); rm=.0535; t=np.where(q>rm*.8,rm*.8+rm*.2*(1-np.exp(-(q-rm*.8)/(rm*.2))),q)/np.maximum(q,1e-6); f=1-w+w*t; o[:,0]*=f; o[:,2]=cz+(o[:,2]-cz)*f; return o,c,r
def nrm(o,smile=None): 
    n=normals(o,idx); return n
P0={}; 
def ao(o,n):
    m=trimesh.Trimesh(o,idx[:len(b)],process=False); rng=np.random.default_rng(1); K=96; d=rng.normal(size=(K,3)); d/=np.linalg.norm(d,axis=1,keepdims=True); a=np.zeros(N)
    for u in d:
        w=n@u; s=w>0.02; hit=np.zeros(N,bool); org=o[s]+n[s]*.0012; loc=m.ray.intersects_first(org,np.repeat(u[None],s.sum(),0)); hit[np.where(s)[0]]=loc>=0; a+=np.where(s,w*(~hit),0)
    return np.clip(a/(K*.25),0,1)
out={}; dS=dB=None
for n in HEADS:
    v=verts(n); o,c,r=place(v,n); out[n]=(o,nrm(o))
v=verts('kian'); o,_,_=place(v,'kian'); st=sum(w*T(k) for k,w in SMILE); bt=sum(w*T(k) for k,w in BLINK)
def delta(d): return np.concatenate([d[use],np.zeros((2*ND,3)),d[teeth]*0,d[la]])*SC
dS,dB=delta(st),delta(bt); E=np.vstack([b[:,[0,1]],b[:,[1,2]],b[:,[2,0]]]); cb=V[use]; ms=1-np.exp(-((np.abs(cb[:,0])-.0)/.34)**4); ms=ms*(cb[:,2]>.6)
for _ in range(5):
    q=np.zeros((NB,3)); c_=np.zeros(NB); np.add.at(q,E[:,0],dS[E[:,1]]); np.add.at(q,E[:,1],dS[E[:,0]]); np.add.at(c_,E[:,0],1); np.add.at(c_,E[:,1],1); q/=np.maximum(c_,1)[:,None]; dS[:NB]+=(q-dS[:NB])*(.6*ms)[:,None]
nS=normals(o+dS,idx)-out['kian'][1]; A=ao(*out['kian'])
hid=np.zeros(N,bool); A[NB:NB+2*ND]=1; A[NB+2*ND:]=1; A[NB+2*ND:NB+2*ND+len(teeth)]=.8
can=np.concatenate([V[use],dome,dome,V[teeth],lc]); can[:,1][:NB]-=7.0
w4=np.clip((o[:,1]-1.235)/.075,0,1); w4=w4*w4*(3-2*w4); w2=np.clip((1.235-o[:,1])/.055,0,1); w2=w2*w2*(3-2*w2)*(1-w4); w3=1-w4-w2
W=np.round(np.stack([w4,w3,w2,0*w2],1)*255).astype(int); W[:,0]+=255-W.sum(1); SI=np.tile([4,3,2,0],(N,1))
# a lighter version for far away: the same points, fewer triangles
sv,sf=fs.simplify(out['kian'][0][:NB].astype(np.float32),b.astype(np.int32),target_count=2600,agg=5)[:2]
from scipy.spatial import cKDTree
near=cKDTree(out['kian'][0][:NB]).query(sv)[1]; lo=near[sf]; lo=lo[(lo[:,0]!=lo[:,1])&(lo[:,1]!=lo[:,2])&(lo[:,0]!=lo[:,2])]; lo=np.concatenate([lo]+parts[1:3]+[parts[3]])
def add(binp,metap):
    out_=bytearray(open(binp,'rb').read()); meta=json.load(open(metap))
    def put(a):
        while len(out_)%4: out_.append(0)
        k=len(out_); out_.extend(a if isinstance(a,bytes) else a.tobytes()); return k
    i8=lambda x:np.pad(np.clip(np.round(x*127),-127,127).astype(np.int8),((0,0),(0,1)))
    h=dict(n=N,t=len(idx),tl=len(lo),idx=put(idx.astype(np.uint16)),lo=put(lo.astype(np.uint16)),can=put(np.round(can*8000).astype(np.int16)),za=put(np.stack([zone,np.round(A*255)],1).astype(np.uint8)),sw=put(W.astype(np.uint8)),si=put(SI.astype(np.uint8)),
      dS=put(np.round(dS*20000*20).clip(-32767,32767).astype(np.int16)),dB=put(np.round(dB*20000*20).clip(-32767,32767).astype(np.int16)),nS=put(i8(nS/2)),pos={},nrm={})
    for k,(o,n) in out.items(): h['pos'][k]=put(np.round(o*20000).astype(np.int16)); h['nrm'][k]=put(i8(n))
    h['fit']={}
    for k,(o,_) in out.items():
        q=o[:NB]; u=q[q[:,1]>1.45]; top=q[:,1].max(); w=np.abs(u[:,0]).max(); bk=u[:,2].min(); fr=u[:,2].max(); sx=w/.1135*1.045; sz=(fr-bk)/(.112+.1345)*1.05; sy=(top-1.40)/(1.5745-1.40); h['fit'][k]=dict(s=[round(float(x),4) for x in (sx,sy,sz)],o=[0,round(float(top-1.5745*sy),4),round(float(fr-.110*sz),4)])
    print(h['fit']); m=mask.png(); h['mask']=[put(m),len(m)]; meta['heads']=h; open(binp,'wb').write(out_); json.dump(meta,open(metap,'w')); print('heads',N,'verts',len(idx),'tris, light',len(lo),'| file',len(out_)//1024,'KB')
if __name__=='__main__':
    for k,(o,_) in out.items(): print(k,'top',o[:NB,1].max().round(3),'width',np.abs(o[:NB][o[:NB,1]>1.45,0]).max().round(3),'back',o[:NB][o[:NB,1]>1.4,2].min().round(3),'front',o[:NB,2].max().round(3),'low',o[:,1].min().round(3))
    if len(sys.argv)>2: add(*sys.argv[1:3])
