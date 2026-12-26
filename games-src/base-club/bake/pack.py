# Everything of the people into one file: bodies, clothes, hair, gloves, textures.   python3 pack.py out.bin meta.json
import pickle,sys,io,json,trimesh,fast_simplification as fs
from dress import *
from PIL import Image
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
TAIL=[a+s+str(i) for a in ('belt','band') for s in 'LR' for i in (1,2,3)]; ALL=NAMES+TAIL; IA={n:i for i,n in enumerate(ALL)}
out=bytearray(); meta=dict(names=ALL,kinds={},meshes={},tex={})
def put(a):
    while len(out)%4: out.append(0)
    k=len(out); out.extend(a if isinstance(a,bytes) else a.tobytes()); return k
def order(P,T,*rest):
    flat=T.reshape(-1); _,first=np.unique(flat,return_index=True); o=flat[np.sort(first)]; mp=np.full(len(P),-1); mp[o]=np.arange(len(o)); return (P[o],mp[T])+tuple(None if r is None else r[o] for r in rest)
def save(name,P,T,N,W,ao,zone=None,uv=None,extra=None):
    ex=extra or {}; ks=list(ex); r=order(P,T,N,W,ao,zone,uv,*[ex[k] for k in ks]); P,T,N,W,ao,zone,uv=r[:7]; ex=dict(zip(ks,r[7:])); assert len(P)<65535
    ix=np.argsort(-W,1)[:,:4]; ww=np.take_along_axis(W,ix,1); ww/=ww.sum(1,keepdims=True); wi=np.round(ww*255).astype(int); wi[:,0]+=255-wi.sum(1)
    m=dict(n=len(P),t=len(T),pos=put(np.round(P*20000).astype(np.int16)),nrm=put(np.pad(np.clip(np.round(N*127),-127,127).astype(np.int8),((0,0),(0,1)))),za=put(np.stack([zone if zone is not None else np.zeros(len(P)),np.round(np.clip(ao,0,1)*255)],1).astype(np.uint8)),si=put(ix.astype(np.uint8)),sw=put(wi.astype(np.uint8)),idx=put(T.astype(np.uint16)))
    if uv is not None: m['uv']=put(np.round(np.clip(uv,0,1)*65535).astype(np.uint16))
    for k,v in ex.items(): m[k]=put(np.round(v*200000).clip(-32767,32767).astype(np.int16))
    meta['meshes'][name]=m; print(name,len(P),'v',len(T),'t',flush=True)
def simp(v,t,n):
    if len(t)<=n: return v,t
    a,b=fs.simplify(v.astype(np.float32),t.astype(np.int32),target_count=int(n),agg=3,preserve_border=True)[:2] if SIMPB else fs.simplify(v.astype(np.float32),t.astype(np.int32),target_count=int(n),agg=3)[:2]; return a.astype(float),b.astype(int)
import inspect; SIMPB='preserve_border' in str(inspect.signature(fs.simplify)) if hasattr(fs,'simplify') else False
class Shade:                       # soft shadow from the whole dressed person
    def __init__(s,ms): v,t=merge(*ms); s.m=trimesh.Trimesh(v,t,process=False); r=np.random.default_rng(1); d=r.normal(size=(72,3)); s.d=d/np.linalg.norm(d,axis=1,keepdims=True)
    def __call__(s,P,N):
        a=np.zeros(len(P)); tot=0
        for u in s.d:
            w=N@u; k=np.where(w>.03)[0]; 
            if not len(k): continue
            o=P[k]+N[k]*.003; q,ry,_=s.m.ray.intersects_location(o,np.repeat(u[None],len(k),0),multiple_hits=False); hit=np.zeros(len(k)); hit[ry]=np.clip(1-np.linalg.norm(q-o[ry],axis=1)/.30,0,1)**.6; a[k]+=w[k]*(1-hit); 
        return np.clip(a/(np.maximum(N@s.d.T-.0,0).sum(1)+1e-6),0,1)
def nearW(b,P,arms=True,k=6,T=None,it=10):
    W=b.body['W']; ok=np.ones(len(W),bool)
    if not arms: ok=(sum(W[:,I[a+s]] for s in 'LR' for a in ['fore','fore2','hand'])<.3)&(b.body['P'][:,1]>.10)
    src=np.where(ok)[0]; d,i=cKDTree(b.body['P'][src]).query(P,k=k); w=1/(d+.004)**2; w/=w.sum(1,keepdims=True); R=(W[src][i]*w[...,None]).sum(1)
    if T is not None:
        E=np.unique(np.sort(np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0); c=np.zeros(len(P)); np.add.at(c,E.reshape(-1),1)
        for _ in range(it): s=np.zeros_like(R); np.add.at(s,E[:,0],R[E[:,1]]); np.add.at(s,E[:,1],R[E[:,0]]); R=.5*R+.5*s/np.maximum(c,1)[:,None]
    return np.pad(R,((0,0),(0,len(TAIL))))
def calm(W):                      # the jacket has no sleeves: the arm pulls it only a little
    for s in 'LR': m=W[:,IA['arm'+s]]*.62; W[:,IA['arm'+s]]-=m; W[:,IA['clav'+s]]+=m*.5; W[:,IA['chest']]+=m*.5
    return W
pad=lambda W:np.pad(W,((0,0),(0,len(TAIL))))
def shapes(b):                    # smile and blink, for the skin of the face
    P=b.body['P']; H=b.body['W'][:,I['head']]>.5; e=b.eyes['P']; L=e[e[:,0]>0]; c=.5*(L.min(0)+L.max(0)); R=.5*(L.max(0)-L.min(0)); r=R[:2].mean(); dS=np.zeros_like(P); dB=np.zeros_like(P); info=dict(eye=[round(float(x),4) for x in c],r=round(float(r),4)); return c,r,H,info
def person(kind):
    b=Base(kind); o=pickle.load(open(f'/tmp/hr/dress{kind}.pkl','rb')); d=np.load(f'/tmp/hr/gi{kind}.npz'); K=dict(bones={}); B=dict(b.B)
    for t,(m,c) in zip('LR',o['tails']):
        for i in range(3): B[f'belt{t}{i+1}']=c[[0,5,10][i]]
    cl={}
    for n,cnt in (('jacket',7400),('trousers',7000)): v,t=border(*border(*relax(d[n+'v'],d[n+'t'],1),14,ARMH),4); v,t=simp(v,t,cnt); v,t=border(v,t,3); cl[n]=(v,t)
    J2,T2=two(*cl['jacket']),two(*cl['trousers']); G=[(J2,1),(T2,2),(o['lapel'],5),(o['belt'],3)]+[(m,3) for m,_ in o['tails']]; skin=(b.body['P'],b.body['t']); hairs=hair(b)
    sh=Shade([skin]+[g for g,_ in G]+[(b.hat('Hair_Buzzed')['P'],b.hat('Hair_Buzzed')['t'])])
    # clothes in one mesh; zone 1 jacket 2 trousers 3 belt
    vs,ts=merge(*[g for g,_ in G]); z=np.concatenate([np.full(len(g[0]),q) for g,q in G]); W=[]
    for (g,q),i in zip(G,range(9)):
        if i<2:
                s,t=cl['jacket' if i==0 else 'trousers']; w=calm(nearW(b,s,False,6,t,14)) if i==0 else nearW(b,s,False,6,t,14); w=np.vstack([w,w])
        elif i==4 or i==5:
            c=o['tails'][i-4][1]; u=cKDTree(c).query(g[0])[1]; w=np.zeros((len(g[0]),len(ALL))); T='LR'[i-4]; k=u/5.; hp=np.clip(1-k*1.6,0,1); 
            for j in range(3): w[:,IA[f'belt{T}{j+1}']]=np.clip(1-abs(k-.5-j),0,1)+(k>2.5)*(j==2)
            w/=np.maximum(w.sum(1,keepdims=True),1e-6); w*=(1-hp)[:,None]; w[:,IA['hips']]+=hp*.6; w[:,IA['spine']]+=hp*.4
        elif i==3: w=np.zeros((len(g[0]),len(ALL))); w[:,IA['hips']]=.6; w[:,IA['spine']]=.4
        else: s,t=cl['jacket']; w0=calm(nearW(b,s,False,6,t,14)); dd,ii=cKDTree(s).query(g[0],k=4); q_=1/(dd+.003); q_/=q_.sum(1,keepdims=True); w=(w0[ii]*q_[...,None]).sum(1)
        W.append(w)
    W=np.vstack(W); 
    # near the belt the cloth moves as the belt does
    f=np.exp(-((vs[:,1]-BY)/.030)**2)*(z!=3)*.9; W*=(1-f)[:,None]; W[:,IA['hips']]+=f*.6; W[:,IA['spine']]+=f*.4
    n=np.concatenate([vn(*g) for g,_ in G]); a=sh(vs,n); save('gi'+kind,vs,ts,n,W,.18+.82*a,z)
    # the skin that can be seen: what lies deep under the cloth is left out, so it can never come through
    P,T=skin; ct=tree(*merge(cl['jacket'],cl['trousers'],o['belt'])); N=vn(P,T); N=b.body['N']; cov=np.zeros(len(P),bool); BO=np.vstack([bpts(*cl['jacket']),bpts(*cl['trousers'])]); BO=BO[(BO[:,1]>1.0)|(BO[:,1]<.30)]; near=cKDTree(BO).query(P)[0]; armw=sum(b.body['W'][:,I[k+s]] for s in 'LR' for k in ('arm','fore','fore2','hand'))
    for i in np.where((P[:,1]>.12)&(P[:,1]<1.26)&(armw<.75))[0]:
        h=ct.ray_cast(tuple(P[i]-N[i]*.004),tuple(N[i]),.12); cov[i]=h[0] is not None and near[i]>(.040 if P[i,1]>1.0 else .045)
    keep=~cov[T].all(1); KT=T[keep]; print('skin',len(T),'->',len(KT)); u=np.unique(KT); mp=np.full(len(P),-1); mp[u]=np.arange(len(u)); KT=mp[KT]
    c,r,H,info=shapes(b); K.update(info); a=sh(P[u],N[u]); a=np.where(P[u][:,1]>1.27,.35+.65*a,.22+.78*a); save('skin'+kind,P[u],KT,N[u],pad(b.body['W'][u]),a,None,b.body['uv'][u])
    e=b.eyes; save('eyes'+kind,e['P'],e['t'],e['N'],pad(e['W']),np.ones(len(e['P'])),None,e['uv']); 
    e=b.brows; hs=b.hat('Eyebrows_Regular' if kind=='M' else 'Eyebrows_Female'); save('brows'+kind,hs['P'],hs['t'],hs['N'],pad(hs['W']),np.ones(len(hs['P'])),None,hs['uv'])
    for hn,(hv,ht,hN,huv) in hairs.items():
        w=np.zeros((len(hv),len(ALL))); w[:,IA['head']]=1; hs=Shade([skin,(hv,ht)]); save(f'hair{kind}_{hn}',hv,ht,hN,w,.25+.75*hs(hv,hN),None,huv)
        # a headband that lies on this hair
        bt=tree(*merge(skin,(hv,ht))); C,s,Nn,_=ring(bt,K['eye'][1]+.052,-.16 if kind=='M' else -.12,56,.0015,.004,.012); rb=ribbon(C,s,Nn,.0125,0,.0035,True); bk=C[28]+Nn[28]*.004; TL=[]
        for i,sx in enumerate((1,-1)):
            c_,t=tail(bk+[sx*.006,0,0],np.array([sx*.35,-.1,-.6]),.21 if i else .185,.012,16,1.,-.02); s_=np.cross(np.tile([0,0,1.],(16,1)),t); s_/=np.linalg.norm(s_,axis=1,keepdims=True); n_=np.cross(t,s_); TL.append((merge(ribbon(c_,s_,n_,.0125,-.001,.0025),ribbon(c_,s_,-n_,.0125,-.001,.0025)),c_))
            for j in range(3): B[f"band{'LR'[i]}{j+1}"]=c_[[0,5,10][j]] if hn in('parted','buzz') else B.get(f"band{'LR'[i]}{j+1}",c_[[0,5,10][j]])
        kv=iso(lambda p:(np.linalg.norm((p-bk)/np.array([.016,.013,.010]),axis=-1)-1)*.010,tuple(bk-.03),tuple(bk+.03),.0045); gv,gt=merge(rb,kv,*[m for m,_ in TL]); w=np.zeros((len(gv),len(ALL))); q=len(rb[0])+len(kv[0]); w[:q,IA['head']]=1; o_=q
        for i,(m,c_) in enumerate(TL):
            u_=cKDTree(c_).query(m[0])[1]/5.; w1=np.zeros((len(m[0]),len(ALL))); hp=np.clip(1-u_*1.6,0,1)
            for j in range(3): w1[:,IA[f"band{'LR'[i]}{j+1}"]]=np.clip(1-abs(u_-.5-j),0,1)+(u_>2.5)*(j==2)
            w1/=np.maximum(w1.sum(1,keepdims=True),1e-6); w1*=(1-hp)[:,None]; w1[:,IA['head']]+=hp; w[o_:o_+len(m[0])]=w1; o_+=len(m[0])
        nn=vn(gv,gt); save(f'band{kind}_{hn}',gv,gt,nn,w,.35+.65*hs(gv,nn),np.full(len(gv),9))
    if kind=='M': x=b.hat('Hair_Beard'); save('beardM',x['P'],x['t'],x['N'],pad(x['W']),np.full(len(x['P']),.9),None,x['uv'])
    gear(kind,b)
    # a light body for shadows
    lv,lt=merge((P[u],KT),cl['jacket'],cl['trousers'],hairs['buzz'][:2]); x,y=fs.simplify(lv.astype(np.float32),lt.astype(np.int32),target_count=2600,agg=6)[:2]; x=x.astype(float); W=nearW(b,x,True,4); save('low'+kind,x,y.astype(int),vn(x,y.astype(int)),W,np.ones(len(x)),np.ones(len(x)))
    K['bones']={k:[round(float(q),5) for q in B[k]] for k in ALL}; meta['kinds'][kind]=K
def bpts(v,t):
    E=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); _,inv,c=np.unique(np.sort(E,1),axis=0,return_inverse=True,return_counts=True); return v[np.unique(E[c[inv.reshape(-1)]==1])]
def comps(p,t):
    u,inv=np.unique(p.round(5),axis=0,return_inverse=True); q=inv.reshape(-1)[t]; E=np.vstack([q[:,:2],q[:,1:]]); n,l=connected_components(coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(u),len(u))),False); return l[inv.reshape(-1)],n
def hair(b):
    H={}; g=lambda n:(lambda d:(d['P'],d['t'],d['N'],d['uv']))(b.hat(n))
    if b.kind=='M': H['parted']=g('Hair_SimpleParted'); H['buzz']=g('Hair_Buzzed'); H['long']=fit(b,g('Hair_Long'),'F')
    else: H['buns']=g('Hair_Buns'); H['long']=g('Hair_Long'); H['buzz']=g('Hair_BuzzedFemale'); H['parted']=fit(b,g('Hair_SimpleParted'),'M')
    # one knot high at the back, made from one of the two buns
    p,t,n,uv=g('Hair_Buns') if b.kind=='F' else fit(b,g('Hair_Buns'),'F'); l,k=comps(p,t); size=[(np.abs(p[l==i][:,0]).min(),i) for i in range(k)]; side=[i for _,i in sorted(size)[-2:]]; L=side[0]; Rr=side[1]; mk_=l!=Rr; tt=t[mk_[t[:,0]]]; p2,n2=p.copy(),n.copy(); s=l==L; c=p[s].mean(0); a=np.sign(c[0])*np.pi/2; Ry=np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]]); top=p[:,1].max(); p2[s]=(p[s]-c)@Ry.T*1.12+[0,top-.012,-.080]; n2[s]=n[s]@Ry.T; H['knot']=(p2,tt,n2,uv)
    # spikes along the middle, on a short cut
    q=g('Hair_Buzzed' if b.kind=='M' else 'Hair_BuzzedFemale'); hp=q[0]; bt=tree(q[0],q[1]); cs=[]
    for i,an in enumerate(np.linspace(-.62,1.75,8)):
        d=Vector((0,np.cos(an),-np.sin(an))); o_=Vector((0,float(hp[:,1].max()-.085),float(hp[:,2].mean()))); h=bt.ray_cast(o_+d*.4,-d,.4)
        if h[0] is None: continue
        c=np.array(h[0]); dd=np.array(d); L_=[.046,.058,.066,.068,.064,.056,.046,.034][i]; bend=np.array([0,.25,-.55]); tip=c+dd*L_+bend*L_*.35; cs+=[(c-dd*.014,tip,.030,.0035,(1 if i%2 else -1)*.009)]
    def spk(p):
        r=None
        for a,t_,r1,r2,x in cs:
            a=a+[x*.6,0,0]; t_=t_+[x,0,0]; e=cone(p*[1,1,1],np.array(a),np.array(t_),r1,r2); r=e if r is None else su(r,e,.004)
        return r
    sv,st=iso(spk,(-.07,1.34,-.17),(.07,1.66,.13),.0052); sv,st=simp(sv,st,1500); m=merge((q[0],q[1]),(sv,st)); H['spikes']=(m[0],m[1],np.vstack([q[2],vn(sv,st)]),np.vstack([q[3],np.tile([[.5,.5]],(len(sv),1))])); return H
def fit(b,h,other):                # hair of the other one: moved over by comparing the two skulls
    o=Base(other); S=lambda q:(lambda p:(p.min(0),p.max(0)))(q.hat('Hair_Buzzed' if q.kind=='M' else 'Hair_BuzzedFemale')['P']); a0,a1=S(o); c0,c1=S(b); src=o.hat({'M':'Hair_SimpleParted'}.get(other,'Hair_Long') if h is None else h_name[0])['P'] if 0 else None
    # h was placed on b's head bone; undo and place on the skull
    ab,_,A,_,sc=b.seg['head']; p=(h[0]-A)/sc+ab; ao_,_,Ao,_,so=o.seg['head']; p=(p-ao_)*so+Ao; k=(c1-c0)/(a1-a0)*np.array([1.03,1.02,1.03]); p=(p-.5*(a0+a1))*k+.5*(c0+c1); return p,h[1],h[2],h[3]
def gear(kind,b):                  # sparring gloves, shin and foot guards
    q=b.q; W=b.B['handL']; Pb,Tb=b.body['P'],b.body['t']; w=b.body['W']; hw=sum(w[:,I[k+'L']] for k in ['hand','fore2','fore']+[f'{f}{i}' for f in FG[:4] for i in (1,2,3)]); th=sum(w[:,I[f'thumb{i}L']] for i in (2,3)); k=(hw[Tb].min(1)>.5)&(th[Tb].max(1)<.2)&(((Pb-W)@ADIR)[Tb].min(1)>-.09); lo=W-[.09,.24,.10]; hi=W+[.20,.10,.10]; f=grid(Pb,Tb[k],lo,hi,.008)
    def mt(p):
        l=(p-W)@ADIR; s=(p-W)@SD; z=(p-W)@FW; h=f(p); d=su(h-.013,ell(p-(W+ADIR*.085+SD*.012),(.060,.036,.052)),.02); d=np.maximum(d,np.maximum(l-.140-.0*s,-.045-l)); d=np.maximum(d,np.where((l>.028)&(l<.2),-.0125-s,-9.)); d=ssub_(d,h-.0015,.002); cuff=np.maximum(np.abs(h-.007)-.005,np.maximum(l-.012,-.040-l)); return np.minimum(d,cuff)
    v,t=iso(mt,tuple(lo),tuple(hi),.0052); v,t=simp(v,t,1900)
    M=lambda m:(m[0]*[-1,1,1],m[1][:,::-1]); G=[(v,t),M((v,t))]; ww=nearW(b,v,True,8,t,10); R=ww.copy()
    for n in ALL:
        if n.endswith('L') or n[-2]=='L': pass
    sw=lambda W_:W_[:,[IA[(n[:-1]+'R' if n[-1]=='L' else n[:-1]+'L' if n[-1]=='R' and n not in() else n)] if n[-1] in 'LR' else i for i,n in enumerate(ALL)]]
    P,T=merge(*G); n=vn(P,T); save('mitts'+kind,P,T,n,np.vstack([ww,sw(ww)]),np.full(len(P),.95),np.full(len(P),4))
    k=(sum(w[:,I[a+'L']] for a in ('shin','foot','toe'))[Tb].min(1)>.6)&(Pb[Tb][:,:,1].max(1)<.42); lo=np.array([.0,-.01,-.12]); hi=np.array([.19,.40,.19]); f=grid(Pb,Tb[k],lo,hi,.009); A=b.B['footL']
    def gd(p):
        x,y,z=p[...,0],p[...,1],p[...,2]; h=f(p); sh_=np.maximum(np.maximum(h-.015,.0015-h),np.maximum(np.maximum(.100-y,y-.150),A[2]-.004-z)); ins=np.maximum(np.maximum(h-.012,.0015-h),np.maximum(np.maximum(.034-y,y-.120),np.maximum(A[2]+.004-z,z-.105))); st=np.maximum(np.abs(h-.004)-.003,np.minimum(np.abs(y-.138),np.abs(y-.075)+.0*z)-.011); return np.minimum(np.minimum(sh_,ins),st)
    v,t=iso(gd,tuple(lo),tuple(hi),.0055); v,t=simp(v,t,2200); ww=nearW(b,v,True,8,t,8); P,T=merge((v,t),M((v,t))); n=vn(P,T); save('guards'+kind,P,T,n,np.vstack([ww,sw(ww)]),np.full(len(P),.95),np.full(len(P),4))
def ell(q,r):
    k=np.stack([q@ADIR,q@FW,q@SD],-1) ; r=np.array([r[0],r[2],r[1]]); k0=np.linalg.norm(k/r,axis=-1); k1=np.linalg.norm(k/(r*r),axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def ssub_(a,b_,k): return -su(-a,b_,k)
def tex(name,f,size,q=82,gray=False,fn=None):
    im=Image.open(U+'Base Characters/Textures/'+f).convert('RGB').resize((size,size),Image.LANCZOS)
    if fn: im=fn(im)
    s=io.BytesIO(); im.save(s,'WEBP',quality=q,method=6); meta['tex'][name]=[put(s.getvalue()),len(s.getvalue())]; print(name,len(s.getvalue())//1024,'KB')
if __name__=='__main__':
    for k in 'MF': person(k)
    # the skin as light and shade only: its own colour comes from the look
    def flat(im):
        a=np.asarray(im).astype(float)/255; m=a[a.sum(2)>1.2]; med=np.median(a.reshape(-1,3),0); 
        sk=(a[...,0]>a[...,2]*1.15); med=np.median(a[sk],0); r=np.where(sk[...,None],a/med,1.)*.62; return Image.fromarray(np.clip(r*255,0,255).astype(np.uint8))
    tex('skinM','T_Superhero_Male_Ligh.png',1024,84,fn=flat); tex('skinF','T_Superhero_Female_Light_BaseColor.png',1024,84,fn=flat); tex('nrmM','Normals Unity - Godot/T_Superhero_Male_Normal.png',1024,80); tex('nrmF','Normals Unity - Godot/T_Superhero_Female_Normal.png',1024,80); tex('eye','T_Eye_Brown.png',256,88)
    lum=lambda im:Image.fromarray(np.clip(np.asarray(im.convert('L')).astype(float)/np.median(np.asarray(im.convert('L')))*128,0,255).astype(np.uint8)).convert('RGB')
    tex('hair1','T_Hair_1_BaseColor.png',512,80,fn=lum); tex('hair2','T_Hair_2_BaseColor.png',512,80,fn=lum); tex('hn1','Normals Unity - Godot/T_Hair_1_Normal.png',512,80); tex('hn2','Normals Unity - Godot/T_Hair_2_Normal.png',512,80)
    open(sys.argv[1],'wb').write(out); json.dump(meta,open(sys.argv[2],'w')); print(len(out)//1024,'KB')
