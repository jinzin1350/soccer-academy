import json,struct,numpy as np,trimesh; from body import *; import fast_simplification as fs
def grid(B,A,wrap=True): 
    t=[]
    for i in range(B-1):
        for j in range(A if wrap else A-1): p,q=i*A+j,i*A+(j+1)%A; t+=[[p,p+A,q],[q,p+A,q+A]]
    return np.array(t)
def capmesh(p,f,o,eye):
    c,th,ph,D,S=cap(p,o,f); B,A=S.shape; P=c+D*S[...,None]; ey=eye[1]
    # the edge: over the eyebrows, down in front of the ears, across the nape
    ang=np.abs(np.where(ph>np.pi,ph-2*np.pi,ph)); front=ey+.034; ear=ey-.064; nape=ey-.070
    lim=np.where(ang<.98,front+(0)*ang,np.where(ang<1.40,front+(ear-front)*(lambda u:u*u*(3-2*u))((ang-.98)/.42),ear+(nape-ear)*(lambda u:u*u*(3-2*u))(np.clip((ang-1.40)/1.3,0,1))))
    # follow each meridian down to its limit
    R=34; out=np.zeros((R,A,3))
    for j in range(A):
        y=P[:,j,1]; k=np.argmax(y<lim[j]) or B-1; u=(y[k-1]-lim[j])/max(1e-6,y[k-1]-y[k]); e=k-1+np.clip(u,0,1); q=np.linspace(0,1,R-1)**.9*e; i=np.floor(q).astype(int).clip(0,B-2); w=(q-i)[:,None]; out[:R-1,j]=P[i,j]*(1-w)+P[i+1,j]*w
        out[R-1,j]=out[R-2,j]+(c-out[R-2,j])*np.array([1,.2,1])*.05     # rolled in
    return out.reshape(-1,3),grid(R,A)
def goggles(p,f,o,eyes,cp,cf):
    m=trimesh.Trimesh(np.vstack([p,cp]),np.vstack([f,cf+len(p)]),process=False); V_=[];T_=[];Z_=[]; base=0
    def add(v,t,z):
        nonlocal base; V_.append(v);T_.append(t+base);Z_.append(np.full(len(v),z));base+=len(v)
    outer={}
    for s,e in eyes.items():
        k=1 if s=='L' else -1; N=40; a=np.linspace(0,2*np.pi,N,endpoint=False); ca,sa=np.cos(a),np.sin(a); se=lambda x:np.sign(x)*np.abs(x)**.80; c=np.array([e[0]+k*.0035,e[1]-.001,0]); w,h=.0300,.0190
        ox=c[0]+w*se(ca); oy=c[1]+h*se(sa)+.0022*k*(ox-c[0])/w; org=np.stack([ox,oy,np.full(N,.4)],1); loc,ri,_=m.ray.intersects_location(org,np.repeat([[0,0,-1.]],N,0),multiple_hits=False); z=np.zeros(N); z[ri]=loc[:,2]
        z=gaussian_filter(z,1.6,mode='wrap'); zc=z.max(); rings=[(1.10,z+.0005,3),(1.09,z+.0045,3),(1.0,z+.0070,3)]
        R=np.array([np.stack([c[0]+(ox-c[0])*q,c[1]+(oy-c[1])*q,zz],1) for q,zz,_ in rings]); add(R.reshape(-1,3),grid(3,N),3)
        lens=[]; 
        for u in np.linspace(0,1,9): q=np.cos(u*np.pi/2)**.55 if u<1 else 0.; lens.append(np.stack([c[0]+(ox-c[0])*q,c[1]+(oy-c[1])*q,(z+.0070)*(q)+(zc+.0070)*(1-q)*1.0+.0075*np.sin(u*np.pi/2)**.7],1))
        add(np.array(lens).reshape(-1,3),grid(9,N),2); outer[s]=np.array([c[0]+k*w*1.06,c[1]+.0022,z[0 if k>0 else N//2]+.004])
    # the bridge over the nose
    b=np.linspace(-1,1,13); inn=abs(eyes['L'][0])+.0035-.0300*.98; yy=eyes['L'][1]+.004; pr=[]; loc,ri,_=m.ray.intersects_location(np.array([[x*inn,yy,.4] for x in b]),np.repeat([[0,0,-1.]],13,0),multiple_hits=False); z=np.zeros(13); z[ri]=loc[:,2]; z=np.maximum(z+.004,z.max()-.006+0*b)
    for x,zz in zip(b,z): 
        for t in np.linspace(0,2*np.pi,8,endpoint=False): pr.append([x*inn,yy+.0030*np.cos(t),zz+.0024*np.sin(t)])
    add(np.array(pr),grid(13,8),3)
    # the strap: round the back of the head, over the cap
    n=72; cen=o['head']+[0,0,.0]; a0=np.arctan2(outer['L'][0],outer['L'][2]-cen[2]); ang=np.linspace(a0,2*np.pi-a0,n); ys=outer["L"][1]+.020*np.clip(np.sin((ang-a0)/(2*np.pi-2*a0)*np.pi),0,1)**1.2; band=[]
    for dy in (-.0050,-.0040,.0040,.0050):
        org=np.stack([cen[0]+.5*np.sin(ang),ys+dy,cen[2]+.5*np.cos(ang)],1); d=np.stack([-np.sin(ang),0*ang,-np.cos(ang)],1); loc,ri,_=m.ray.intersects_location(org,d,multiple_hits=False); r=np.full(n,.09); r[ri]=np.hypot(loc[:,0]-cen[0],loc[:,2]-cen[2]); r=gaussian_filter(np.maximum(r,gaussian_filter(r,2)),1.2)+(.0030 if abs(dy)<.0045 else .0006)
        band.append(np.stack([cen[0]+r*np.sin(ang),ys+dy,cen[2]+r*np.cos(ang)],1))
    add(np.array(band).reshape(-1,3),grid(4,n,False),3); return np.vstack(V_),np.vstack(T_),np.concatenate(Z_)
ARM=[I[b+s] for s in 'LR' for b in('arm1','arm2','fore1','fore2','hand')];NCK=[I['neck'],I['head']]
buf=bytearray(); meta=dict(names=NAMES,who={}); 
def put(a): 
    while len(buf)%4: buf.append(0)
    o=len(buf); buf.extend(a.tobytes()); return o
def orient(v,f,c):
    n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); m=v[f].mean(1)-c; return f if (n*m).sum()>0 else f[:,[0,2,1]]
for name,ts,H in (('man',MAN,1.86),('woman',WOM,1.74)):
    v,o,lo,sc=build(ts); s=sc*H; X=lambda q:(np.asarray(q)-[0,lo,0])*s; p=X(v[USE]); o={k:X(q) for k,q in o.items()}; w=W0[USE]
    eyes={'L':X(v[np.unique(np.array(G['helper-l-eye']))]).mean(0),'R':X(v[np.unique(np.array(G['helper-r-eye']))]).mean(0)}
    if eyes['L'][0]<0: eyes={'L':eyes['R'],'R':eyes['L']}
    cp,cf=capmesh(p,F0,o,eyes['L']); cf=orient(cp,cf,o['head']+[0,.08,0]); gp,gf,gz=goggles(p,F0,o,eyes,cp,cf)
    # every loose part of the goggles turned outwards
    comp=trimesh.graph.connected_component_labels(np.vstack([gf[:,[0,1]],gf[:,[1,2]]]),node_count=len(gp)); 
    for k in np.unique(comp):
        q=comp[gf[:,0]]==k; pts=gp[comp==k]; z=gz[comp==k][0]; ref=pts.mean(0) if len(pts)==104 else (o['head']+[0,.08,-.0] if len(pts)==288 else pts.mean(0)-[0,0,.05]); gf[q]=orient(gp,gf[q],ref)
    hw=np.zeros((1,len(NAMES))); hw[0,I['head']]=1
    P=np.vstack([p,cp,gp]); Fc=np.vstack([F0,cf+len(p),gf+len(p)+len(cp)]); Z=np.concatenate([np.zeros(len(p)),np.ones(len(cp)),gz]); JW=np.concatenate([JAW,np.zeros(len(cp)+len(gp))]); Wt=np.vstack([w,np.repeat(hw,len(cp)+len(gp),0)])
    N=normals(P,Fc); A=ao(P,Fc,N); 
    # skin that the cap hides is taken away
    c=o['head']+[0,.085,.012]; capm=trimesh.Trimesh(cp,cf,process=False); d=p-c; r=np.linalg.norm(d,axis=1); hid=np.zeros(len(p),bool); q=np.where(p[:,1]>eyes['L'][1]-.06)[0]; loc,ri,_=capm.ray.intersects_location(np.repeat(c[None],len(q),0),d[q]/r[q][:,None]); hid[q[ri]]=np.linalg.norm(loc-c,axis=1)>r[q[ri]]-.0005; up=p[:,1]>eyes['L'][1]+.05; bad=hid&up; Fc=Fc[~((Fc<len(p)).all(1)&bad[np.minimum(Fc,len(p)-1)].all(1))]
    info=dict(bones={k:np.round(v,5).tolist() for k,v in o.items()},H=H,lod=[]); print(name,'verts',len(P),'tris',len(Fc))
    for tris in (None,7000,2200):
        if tris is None: Q,T_,src=P,Fc,np.arange(len(P))
        else:
            Q=[];T_=[];src=[];fz=Z[Fc[:,0]];P2=P.copy();k=np.where(hid)[0];P2[k]=c+(P2[k]-c)*.965
            for zz in np.unique(fz):
                f=Fc[fz==zz]; un=np.unique(f); m2=np.full(len(P),-1); m2[un]=np.arange(len(un)); share={0:.80,1:.10,2:.04}.get(int(zz),.06); n_t=int(tris*share)
                if n_t<len(f)*.95: q_,t_=fs.simplify(P2[un].astype(np.float32),m2[f].astype(np.uint32),target_count=n_t,agg=3)
                else: q_,t_=P2[un],m2[f]
                T_.append(t_.astype(int)+sum(map(len,Q))); Q.append(q_); src.append(un[cKDTree(P2[un]).query(q_)[1]])
            Q=np.vstack(Q);T_=np.vstack(T_);src=np.concatenate(src)
        used=np.unique(T_); mp=np.full(len(Q),-1); mp[used]=np.arange(len(used)); T_=mp[T_]; Q=Q[used]; src=src[used]; n=N[src] if tris is None else normals(Q,T_)*.35+N[src]*.65; n/=np.linalg.norm(n,axis=1,keepdims=True)
        ww=Wt[src]; si=np.argsort(-ww,1)[:,:4]; sw=np.take_along_axis(ww,si,1); sw/=sw.sum(1,keepdims=True); sb=np.round(sw*255).astype(int); sb[:,0]+=255-sb.sum(1)
        info['lod'].append(dict(n=len(Q),t=len(T_),pos=put(np.round(Q*16000).astype('<i2')),nrm=put(np.c_[np.round(n*127),np.round(JW[src]*127)].astype(np.int8)),za=put(np.c_[Z[src],np.round(A[src]*255),np.round(Wt[src][:,ARM].sum(1)*255),np.round(Wt[src][:,NCK].sum(1)*255)].astype(np.uint8)),si=put(si.astype(np.uint8)),sw=put(sb.astype(np.uint8)),idx=put(T_.astype('<u2')))); print('  lod',len(Q),len(T_))
    info['eye']=eyes['L'].round(4).tolist(); meta['who'][name]=info
open('../public/swimmer.bin','wb').write(buf); json.dump(meta,open('../src/swimmer.json','w')); print(len(buf)/1e6,'MB')
