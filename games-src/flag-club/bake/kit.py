# Sports clothes for the same people: shirt, shorts, socks and shoes.   python3 kit.py football out.bin out.json
import re
from pack import *; import pack
OLDSRC=open('/home/claude/street/tools/bake.py').read(); NS={}; exec(compile(OLDSRC[:OLDSRC.index("# ---------------------------------------------------------------- meshing")].replace("q=float(sys.argv[1]) if len(sys.argv)>1 else 1","q=1"),'bake','exec'),NS)
f32=lambda f:(lambda p:f(np.asarray(p,np.float32)).astype(float))
LIFT=np.radians(46)                # the shirt is made with the arms held out, so that sleeve and side never grow together
def rotz(s): c,q=np.cos(LIFT),np.sin(LIFT)*s; return np.array([[c,-q,0],[q,c,0],[0,0,1.]])
ARMS=lambda W,sd:sum(W[:,(IA if W.shape[1]==len(ALL) else I)[k+sd]] for k in ['arm','fore','fore2','hand']+[f'{f}{i}' for f in FG for i in (1,2,3)] if k+sd in (IA if W.shape[1]==len(ALL) else I))
def lift(b,P,W):
    o=P.copy()
    for sd,g in (('L',1),('R',-1)): S=np.array(b.B['arm'+sd],float); w=ARMS(W,sd)[:,None]; o+=w*((P-S)@rotz(g).T+S-P)
    return o
def unlift(b,P,W):
    o=P.copy()
    for sd,g in (('L',1),('R',-1)):
        S=np.array(b.B['arm'+sd],float); w=ARMS(W,sd); m=w>1e-4; M=(1-w[m])[:,None,None]*np.eye(3)+w[m][:,None,None]*rotz(g); o[m]=np.linalg.solve(M,(P[m]-w[m][:,None]*(S-rotz(g)@S))[...,None])[...,0]
    return o
def drapes(kind,sport,h=.0125):
    b=Base(kind); P,T=b.body['P'],b.body['t']; W=b.body['W']; SH=b.B['armL']; g=1. if kind=='M' else .93; low=sum(W[:,I[k+s]] for s in 'LR' for k in ['fore','fore2','hand']+[f'{f}{i}' for f in FG for i in (1,2,3)]); a1=sum(W[:,I['arm'+s]] for s in 'LR')
    k1=(low[T].max(1)<.3)&(P[T][:,:,1].max(1)<1.30); f1=grid(P,T[k1],(-.40,.40,-.24),(.40,1.34,.26),.018); k0=k1&(a1[T].max(1)<.5); f0=grid(P,T[k0],(-.34,.0,-.24),(.34,1.34,.26),.018); o={}; Q=lambda p:np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1)
    hoop=sport=='hoops'; base=sport in('base','flag'); flag=sport=='flag'; hem=.505 if not hoop else .455
    if base and not flag:                       # long trousers, close to the leg, open over the shoe
        f0=grid(P,T[a1[T].max(1)<.5],(-.34,.0,-.24),(.34,1.34,.26),.016); hem=.125
    def sh(p):
        if base and not flag:
            q=Q(p); y=p[...,1]; d=f0(p)-.012-.004*ss(.80,.60,y); leg=cone(q,(.082,.72,.0),(.088,hem-.05,-.012),.088*g,.058,1.06); d=su(d,leg,.03); return np.maximum(d,.008*ss(.72,.62,y)-np.abs(p[...,0])-.03*ss(.64,.72,y))
        q=Q(p); d=f0(p)-.012; leg=cone(q,(.080,.76,.0),(.098,hem,.004),.092*g,(.104 if not hoop else .112)*g,1.04); d=su(d,leg,.03); return np.maximum(d,.010*ss(.70,.62,p[...,1])-np.abs(p[...,0])-.03*ss(.62,.70,p[...,1]))
    v,t=iso(sh,(-.32,hem-.06,-.20),(.32,.97,.22),h); v,t=cut(v,t,lambda p:p[:,1]-(.905 if not base else .885)); v,t=cut(v,t,lambda p:hem+.004*np.sin(p[:,2]*34)-p[:,1]); v,t=border(v,t,8); o['shorts']=(drape(v,t,[(P,T)],ss(.850,.872,v[:,1]) if base else ss(.870,.890,v[:,1]),frames=26,grow=.05,bend=1.8),t)
    P0_,AD=P,ADIR
    if not hoop: P=lift(b,P,W); AD=rotz(1)@ADIR; f1=grid(P,T[(low[T].max(1)<.3)],(-.46,.40,-.24),(.46,1.42,.26),.018)
    PN=np.array([-AD[1],AD[0],0]); SL=.142 if kind=='M' else .125
    def je(p):
        q=Q(p); y=p[...,1]; d=(f1(p) if not hoop else f0(p))-(.016+.016*ss(1.10,.95,y) if base else .011+.012*ss(1.08,.92,y)); d=su(d,cone(q,(.0,.95,.002),(.024*g,.74,.004),.108*g+.012,.128*g+.006,1.14),.05)
        if hoop: return d
        s=cone(q,SH+AD*-.01,SH+AD*(SL+.05),(.056 if not base else .055)*g,(.074 if not base else .066)*g); return su(d,s,.03)
    v,t=iso(je,(-.44,.70,-.24),(.44,1.36,.25),h)
    if not hoop: v,t=cut(v,t,lambda p:np.minimum(np.minimum((Q(p)-SH)@AD-SL,Q(p)[:,0]-(.150 if kind=='M' else .125)),(Q(p)-SH)@PN+.20))
    else:
        def ar(p): q=Q(p); n=np.array([.94,-.06,0]); n/=np.linalg.norm(n); xs=(.158 if kind=='M' else .132)+.02*ss(.95,1.06,q[:,1]); return su_max(np.minimum(q[:,0]-xs,q[:,1]-.90),np.minimum((q-(SH+[.000,0,0]))@n+.030*ss(1.13,1.04,q[:,1]),q[:,1]-(1.055 if kind=='M' else 1.068)))
        v,t=cut(v,t,ar)
    def nk(p):
        x,y,z=np.abs(p[:,0]),p[:,1],p[:,2]; dip=(1.196 if not hoop else 1.165)-(.0 if kind=='M' else -.004); r=(.066 if not hoop else .074)-np.hypot(x,z+(.004 if kind=='M' else .014)); return np.maximum(np.where(y>np.where(z<0,(1.196 if kind=='M' else 1.190) if not hoop else 1.165,1.16),r,-9),np.maximum(np.where(x<.066,y-1.236,-9.),np.where((z>0)&(x<.075),y-dip-x*x*(9 if not hoop else 12),-9.)))
    v,t=cut(v,t,nk); v,t=cut(v,t,lambda p:np.where(np.abs(p[:,0])<.12,p[:,1]-1.262,-1.)) if not hoop else (v,t); hy=.775 if not hoop else .74; hy=.845 if base else hy; v,t=cut(v,t,lambda p:hy+.004*np.sin(p[:,0]*30)-p[:,1]); v,t=border(v,t,8)
    if hoop: v,t=spikes(v,t); v,t=border(v,t,30,ARMH)
    ne=np.clip(1-np.abs(nk(v))/.02,0,1)*(v[:,1]>1.1)*.7; o['jersey']=(drape(v,t,[(P,T)] if base else [(P,T),o['shorts']],ne,frames=30,grow=.045,bend=1.6),t); return b,o
def edgeband(J,which,w,lift=.001,th=.0035):
    bt=tree(*J); out=[]
    for l in loops(*J):
        if len(l)<16 or not which(l.mean(0),l): continue
        for _ in range(4): l=(np.roll(l,1,0)+2*l+np.roll(l,-1,0))/4
        n=max(24,len(l)//2); u=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.vstack([l,l[:1]]),axis=0),axis=1))]; x=np.linspace(0,u[-1],n,endpoint=False); L2=np.vstack([l,l[:1]]); C=np.stack([np.interp(x,u,L2[:,k]) for k in range(3)],1); CN=[on(bt,c) for c in C]; N=np.array([m for _,m in CN]); 
        for _ in range(6): N=np.roll(N,1,0)+2*N+np.roll(N,-1,0); N/=np.linalg.norm(N,axis=1,keepdims=True)
        t=np.roll(C,-1,0)-np.roll(C,1,0); t/=np.linalg.norm(t,axis=1,keepdims=True); s=np.cross(N,t); s/=np.linalg.norm(s,axis=1,keepdims=True); d=np.mean([bt.find_nearest(tuple(C[i]-s[i]*.03))[3]-bt.find_nearest(tuple(C[i]+s[i]*.03))[3] for i in range(n)]); s*=np.sign(d); C=C+s*w*.85; out.append(ribbon(C,s,N,w,lift,th,True))
    return merge(*out)
def lod(name,P,T,targets):         # fewer triangles between the same points
    for tag,n in targets:
        if len(T)<=n: idx=T
        else: a,t=fs.simplify(P.astype(np.float32),T.astype(np.int32),target_count=int(n),agg=5)[:2]; near=cKDTree(P).query(a)[1]; idx=near[t]; idx=idx[(idx[:,0]!=idx[:,1])&(idx[:,1]!=idx[:,2])&(idx[:,0]!=idx[:,2])]
        meta['lod'].setdefault(name,{})[tag]=[put(idx.astype(np.uint16)),len(idx)]
def msave(name,P,T,N,W,ao,z=None,uv=None,targets=None,TL=None):
    # the points in the file are put in another order, so the lighter nets are made from that order
    T0=T; flat=T.reshape(-1); _,first=np.unique(flat,return_index=True); o=flat[np.sort(first)]; mp=np.full(len(P),-1); mp[o]=np.arange(len(o)); save(name,P,T,N,W,ao,z,uv)
    if targets: lod(name,P[o],mp[T0 if TL is None else TL],targets)
def curls(b):                      # a round head of curls
    c=b.hat('Hair_Buzzed' if b.kind=='M' else 'Hair_BuzzedFemale'); P,T,N=c['P'],c['t'],c['N']; r=np.random.default_rng(5); A=np.linalg.norm(np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]),axis=1); top=P[:,1].max(); keep=[]
    for i in r.choice(len(T),4000,p=A/A.sum()):
        w=r.dirichlet([1,1,1]); p=w@P[T[i]]; n=w@N[T[i]]; n/=np.linalg.norm(n); 
        if n[1]<-.5: continue
        if all(np.linalg.norm(p-q)>.0205 for q,_ in keep): keep.append((p,n))
    cs=[(p+n*(.006+.012*ss(top-.13,top-.03,p[1])),.0135+.006*ss(top-.14,top-.04,p[1])*r.uniform(.7,1.2)) for p,n in keep]
    def f(x):
        d=np.full(x.shape[:-1],9.)
        for c_,q in cs: d=np.minimum(d,np.linalg.norm(x-c_,axis=-1)-q)
        return d
    v,t=iso(f,tuple(P.min(0)-.05),tuple(P.max(0)+.05),.0062); v,t=simp(v,t,3600); m=merge((P,T),(v,t)); return m[0],m[1],np.vstack([N,vn(v,t)]),np.vstack([c['uv'],np.tile([[.5,.5]],(len(v),1))])
def people(kind,sport):
    b,o=drapes(kind,sport); B=dict(b.B); K={}; hoop=sport=='hoops'; base=sport in('base','flag'); flag=sport=='flag'; J=border(*relax(*o['jersey'],1),4); S=border(*relax(*o['shorts'],1),4); J=border(*simp(*J,5200),3); S=border(*simp(*S,3400 if not base else 4600),3)
    if not hoop:
        import copy; b2=copy.copy(b); b2.body=dict(b.body); b2.body['P']=lift(b,b.body['P'],b.body['W']); Jp=J; w=nearW(b2,Jp[0],True,6,Jp[1],12); AD=rotz(1)@ADIR; PN=np.array([-AD[1],AD[0],0]); q=np.stack([np.abs(Jp[0][:,0]),Jp[0][:,1],Jp[0][:,2]],1)-b.B['armL']; al=q@AD; k_=ss(.012,.070,al)*ss(-.13-.12*ss(.025,.06,al),-.10-.12*ss(.025,.06,al),q@PN)
        for sd,sg in (('L',1),('R',-1)): e=np.zeros(w.shape[1]); e[IA['arm'+sd]]=1; kk=(k_*(Jp[0][:,0]*sg>0))[:,None]; w=w*(1-kk)+e*kk
        if base:                   # a sleeve that lies close round the arm: no cloth hanging under it
            pj=Jp[0].copy(); bp=b2.body['P']; aw_=ARMS(b2.body['W'],'L')+ARMS(b2.body['W'],'R')
            for sg,sd in ((1,'L'),(-1,'R')):
                ax=AD*[sg,1,1]; S0=np.array(b.B['arm'+sd],float); m=(pj[:,0]*sg>0)&(al>.0); d=pj[m]-S0; t_=d@ax; r_=d-t_[:,None]*ax; l_=np.linalg.norm(r_,axis=1); u_=r_/l_[:,None]
                bm=(aw_>.5)&(bp[:,0]*sg>0); bd=bp[bm]-S0; bt_=bd@ax; br=bd-bt_[:,None]*ax; bl=np.linalg.norm(br,axis=1); ok=(bt_>-.02)&(bt_<.24)&(bl<.09); bu=br[ok]/bl[ok][:,None]
                k=cKDTree(np.c_[bt_[ok]*6,bu]); dd,ii=k.query(np.c_[t_*6,u_],k=5); rs=bl[ok][ii].mean(1); tb=np.linspace(0,.2,21); en=np.array([np.percentile(bl[ok][np.abs(bt_[ok]-x)<.012],97) for x in tb]); er=np.interp(t_,tb,en); print('arm radius',en.round(3)[::4]); rs=rs*.72+np.minimum(er,rs+.012)*.28; flare=.0105+.003*ss(.05,.14,t_); want=rs+flare; g_=ss(.015,.055,t_)*ss(-.17,-.13,d@(PN*[sg,1,1])); nl=l_*(1-g_)+want*g_; pj[m]=S0+t_[:,None]*ax+u_*nl[:,None]
            Jp=relax(pj,Jp[1],1) if 0 else (pj,Jp[1])
        WU=w; J=(unlift(b,Jp[0],w),Jp[1])
    P,T=b.body['P'],b.body['t']; N=b.body['N']; W=b.body['W']; lw=sum(W[:,I[a+'L']] for a in ('thigh','shin','foot','toe')); lt=T[(lw[T].min(1)>.5)&(P[T][:,:,1].max(1)<.60)]; fl=grid(P,lt,(.0,-.01,-.13),(.20,.62,.20),.010); L=[]; mm=lambda m:(m[0]*[-1,1,1],m[1][:,::-1])
    top=.360 if not hoop else .255; top=(.300 if flag else .215) if base else top
    def sock(p): y=p[...,1]; d=fl(p)-.0055-.0035*np.clip(1-np.abs(y-top+.016)/.017,0,1)**.3; 
    def sock(p):
        y=p[...,1]; h=fl(p); d=h-.0055; cu=np.maximum(h-.0095,np.abs(y-top+.017)-.017); d=np.minimum(d,cu)
        if not hoop: d=su(d,cone(p,(.087,.315,.034),(.088,.19,.022),.026,.021),.02)
        return np.maximum(np.maximum(d,y-top),.055-y)
    sk=iso(f32(sock),(.0,.04,-.12),(.19,.40,.14),.0072); sk=simp(*sk,1500)
    bo=iso(f32(NS['boot']),(.02,.0,-.11),(.16,.15,.18),.0052); bo=simp(*bo,2000); so=iso(f32(NS['sole']),(.02,-.01,-.11),(.16,.04,.18),.0056); so=simp(*so,600); la=iso(f32(NS['laces']),(.05,.02,.0),(.13,.10,.09),.0036); la=simp(*la,420)
    rib=edgeband(J,(lambda c,l:c[1]>1.12 and abs(c[0])<.03) if not hoop else (lambda c,l:c[1]>.98),.0085)
    if base: belt=edgeband(S,lambda c,l:c[1]>.80,.017,lift=.010,th=.007); rib=(rib[0],rib[1])
    parts=[(two(*J),1,J),(two(*S),2,S),(rib,9,None),(sk,3,0),(mm(sk),3,0),(bo,4,0),(mm(bo),4,0),(so,5,0),(mm(so),5,0),(la,6,0),(mm(la),6,0)]+([(belt,8,None)] if base else [])
    sh=Shade([(P,T)]+[p for p,_,_ in parts]+[(b.hat('Hair_Buzzed')['P'],b.hat('Hair_Buzzed')['t'])]); vs,ts=merge(*[p for p,_,_ in parts]); off=np.cumsum([0]+[len(p[0]) for p,_,_ in parts]); TL=np.vstack([(p[1][:len(s[1])] if q in(1,2) else p[1])+off[i] for i,(p,q,s) in enumerate(parts) if q!=6]); z=np.concatenate([np.full(len(p[0]),q) for p,q,_ in parts]); Ws=[]
    WJ=None
    for i,(p,q,s) in enumerate(parts):
        if q in(1,2):
            w=WU.copy() if q==1 and not hoop else nearW(b,s[0],True if q==1 else False,6,s[1],12)
            if q==2 and base: f=ss(.80,.86,s[0][:,1])[:,None]; hp=np.zeros_like(w); hp[:,IA['hips']]=1; w=w*(1-f)+hp*f
            if q==1:
                for sd in 'LR': m=w[:,IA['fore'+sd]]+w[:,IA['fore2'+sd]]+w[:,IA['hand'+sd]]; w[:,IA['arm'+sd]]+=m; w[:,[IA['fore'+sd],IA['fore2'+sd],IA['hand'+sd]]]=0
                if base:   # sleeves follow the arm but do not turn round it: bones of their own
                    for sd in 'LR': w[:,IA['belt'+sd+'1']]=w[:,IA['arm'+sd]]; w[:,IA['arm'+sd]]=0
                # the end of the shirt follows the hips, and a little the legs
                f=ss(.90,.78,s[0][:,1]) if not base else ss(.99,.885,s[0][:,1]); hp=np.zeros_like(w); wd=.05; lf=ss(-wd,wd,s[0][:,0]); hp[:,IA['hips']]=.72; hp[:,IA['thighL']]=.28*lf; hp[:,IA['thighR']]=.28*(1-lf); 
                if base: hp[:]=0; hp[:,IA['hips']]=1
                w=w*(1-f)[:,None]+hp*f[:,None]; WJ=(s[0],w)
            Ws.append(np.vstack([w,w]))
        elif q==8: wb=np.zeros((len(p[0]),len(ALL))); wb[:,IA['hips']]=1; Ws.append(wb)
        elif q==9: dd,ii=cKDTree(WJ[0]).query(p[0],k=4); q_=1/(dd+.003); q_/=q_.sum(1,keepdims=True); Ws.append((WJ[1][ii]*q_[...,None]).sum(1))
        elif q==3: Ws.append(nearW(b,p[0],False,5) if 0 else legw(b,p[0]))
        else: Ws.append(shoew(b,p[0]))
    n=np.concatenate([vn(*p) for p,_,_ in parts]); a=sh(vs,n); msave('kit'+kind,vs,ts,n,np.vstack(Ws),.20+.80*a,z,None,(('mid',6200),('far',1600)),TL)
    ct=tree(*merge(J,S,sk,mm(sk),bo,mm(bo))); BO=np.vstack([bpts(*J),bpts(*S)]); BO=np.vstack([BO[(BO[:,1]>1.0)|(BO[:,1]<.60)],[[s*.088+.05*np.sin(x),top,.05*np.cos(x)] for s in(1,-1) for x in np.linspace(0,6,12)]]); near=cKDTree(BO).query(P)[0]; cov=np.zeros(len(P),bool); aw=sum(W[:,I[k+s]] for s in 'LR' for k in ('fore','fore2','hand'))
    fw=sum(W[:,I[k+sd]] for sd in 'LR' for k in (['arm'] if hoop or base else [])+['fore','fore2','hand']+[f'{f}{q}' for f in FG for q in (1,2,3)]); 
    if base: al2=(np.stack([np.abs(P[:,0]),P[:,1],P[:,2]],1)-b.B['armL'])@ADIR; fw=np.where((sum(W[:,I['arm'+s]] for s in 'LR')>.3)&(al2<(.122 if kind=="M" else .106)),0,fw); aw=np.where(al2<(.122 if kind=="M" else .106),0,aw)
    aw=np.maximum(aw,fw*4)   # a hanging hand is next to the shorts, not under them
    for i in np.where((P[:,1]<1.26)&(aw<(.12 if hoop else .4)))[0]:
        if P[i,1]<.20: cov[i]=True; continue
        h=ct.ray_cast(tuple(P[i]-N[i]*.004),tuple(N[i]),.12); cov[i]=h[0] is not None and near[i]>.034
    if base:                       # everything well inside the clothes goes
        q=np.stack([np.abs(P[:,0]),P[:,1],P[:,2]],1); al=(q-b.B['armL'])@ADIR; up=sum(W[:,I['arm'+sd]] for sd in 'LR'); lowa=fw-up if hoop else fw
        cov|=(P[:,1]>(.64 if flag else .17))&(P[:,1]<1.12)&(up+lowa<.25); cov|=(q[:,0]>.096)&(P[:,1]>1.0)&(P[:,1]<1.262)&(al<.105)&(lowa<.3); cov|=(up>.45)&(lowa<.3)&(al<(.142 if kind=='M' else .125)-.030)&(al>.0)
    KT=T[~cov[T].all(1)]; u=np.unique(KT); mp=np.full(len(P),-1); mp[u]=np.arange(len(u)); KT=mp[KT]; a=sh(P[u],N[u]); a=np.where(P[u][:,1]>1.27,.35+.65*a,.25+.75*a); SW=pad(W[u])
    if base:   # the upper arm turns little by little: near the shoulder it does not turn, at the elbow it does
        al3=(np.stack([np.abs(P[u][:,0]),P[u][:,1],P[u][:,2]],1)-b.B['armL'])@ADIR; tw=ss(.09,.225,al3)
        for sd in 'LR': SW[:,IA['belt'+sd+'1']]=SW[:,IA['arm'+sd]]*(1-tw); SW[:,IA['arm'+sd]]*=tw
    msave('skin'+kind,P[u],KT,N[u],SW,a,None,b.body['uv'][u],(('mid',5200),('far',1300)))
    c,r,H,info=shapes(b); K.update(info); e=b.eyes; msave('eyes'+kind,e['P'],e['t'],e['N'],pad(e['W']),np.ones(len(e['P'])),None,e['uv'],(('mid',300),('far',60))); hs=b.hat('Eyebrows_Regular' if kind=='M' else 'Eyebrows_Female'); msave('brows'+kind,hs['P'],hs['t'],hs['N'],pad(hs['W']),np.ones(len(hs['P'])),None,hs['uv'],(('mid',420),('far',90)))
    hairs=hair(b); hairs['curls']=curls(b)
    if base: hats(kind,b,hairs,P,T,K,flag)
    for hn,(hv,ht,hN,huv) in hairs.items():
        w=np.zeros((len(hv),len(ALL))); w[:,IA['head']]=1; hs=Shade([(P,T),(hv,ht)]); msave(f'hair{kind}_{hn}',hv,ht,hN,w,.25+.75*hs(hv,hN),None,huv,(('mid',1500),('far',420)))
        bt=tree(*merge((P,T),(hv,ht))); C,s,Nn,_=ring(bt,K['eye'][1]+.052,-.16 if kind=='M' else -.12,40,.0015,.004,.012); rb=ribbon(C,s,Nn,.0125,0,.0035,True); w=np.zeros((len(rb[0]),len(ALL))); w[:,IA['head']]=1; nn=vn(*rb); save(f'band{kind}_{hn}',rb[0],rb[1],nn,w,.35+.65*hs(rb[0],nn),np.full(len(rb[0]),9))
    if kind=='M': x=b.hat('Hair_Beard'); msave('beardM',x['P'],x['t'],x['N'],pad(x['W']),np.full(len(x['P']),.9),None,x['uv'],(('mid',500),('far',160)))
    lv,lt_=merge((P[u],KT),J,S,sk,mm(sk),bo,mm(bo),hairs['buzz'][:2])
    for nm,cn in (('low',2600),('tiny',900)): x,y=fs.simplify(lv.astype(np.float32),lt_.astype(np.int32),target_count=cn,agg=7)[:2]; x=x.astype(float); y=y.astype(int); save(nm+kind,x,y,vn(x,y),nearW(b,x,True,4),np.ones(len(x)),np.ones(len(x)))
    for k in TAIL: B[k]=B['head']
    
    if base:
        for sd in 'LR': B['belt'+sd+'1']=B['arm'+sd]
    K['bones']={k:[round(float(q),5) for q in B[k]] for k in ALL}; meta['kinds'][kind]=K
def big(v,t):                      # only the biggest piece
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
    e=np.vstack([t[:,[0,1]],t[:,[1,2]]]); _,l=cc(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(v),)*2),False); k=np.bincount(l).argmax(); m=l==k; mp=np.cumsum(m)-1; t=t[m[t].all(1)]; return v[m],mp[t]
def hats(kind,b,hairs,P,T,K,flag=False):      # a cap, a batting helmet and a glove
    ey=K['eye'][1]; hd=P[:,1]>ey-.16; HT=T[hd[T].all(1)]; m=merge((P,HT),hairs['buzz'][:2]); top=m[0][:,1].max(); lo=(-.16,ey-.13,-.19); hi=(.16,top+.09,.26); f=grid(m[0],m[1],lo,hi,.008); cz=.02 if kind=='M' else .015
    def dome(p,off): return f(p)-off
    def cap(p):
        x,y,z=p[...,0],p[...,1],p[...,2]; r=np.hypot(x/.078,(z-.0)/.095); d=dome(p,.0165); d=su(d,np.sqrt(x**2+((y-ey-.050)/1.05)**2+((z+.005)/1.14)**2)-.098,.03); brim=ey+.040+.10*np.clip(-z-.02,0,.06)*-1; d=np.maximum(d,brim-y); i=dome(p,.004); d=np.maximum(d,-np.maximum(i,-9))
        X=np.abs(x); zz=z-.095; e=np.hypot(X/.080,np.maximum(zz,-.05)/.085)-1; vy=ey+.050-.9*x*x*3-.28*np.maximum(zz,0); v=np.maximum(np.maximum(e*.07,np.abs(y-vy)-.0042),-(z-.055)); btn=np.sqrt(x*x+(y-(top+.018))**2+(z+.005)**2)-.010
        return np.minimum(su(d,v,.006),btn)
    def hel(p):
        x,y,z=p[...,0],p[...,1],p[...,2]; X=np.abs(x); d=su(dome(p,.024),np.sqrt(x**2+((y-ey-.045)/1.04)**2+((z+.005)/1.15)**2)-.112,.03); br=np.where(z>.02,ey+.040,ey-.012-.0*z); br=np.where((z<=.050)&(z>-.045),ey-.075,br); d=np.maximum(d,(br-y)); ear=np.hypot((z+.005)/.030,(y-(ey-.035))/.034)-1; d=np.maximum(d,-np.maximum(ear*.03,.05-X)); d=np.maximum(d,-dome(p,.010))
        zz=z-.105; e=np.hypot(X/.082,np.maximum(zz,-.05)/.070)-1; vy=ey+.050-2.6*x*x-.25*np.maximum(zz,0); return su(d,np.maximum(np.maximum(e*.07,np.abs(y-vy)-.0055),-(z-.06)),.008)
    hw=np.zeros(len(ALL)); hw[IA['head']]=1
    for nm,g,n,z in (('cap',cap,2600,10),('helmet',hel,3000,12))[:1 if flag else 2]:
        v,t=big(*iso(g,lo,hi,.0052)); v,t=simp(v,t,n); N_=vn(v,t); a=Shade([(P,T),(v,t)])(v,N_); vis=np.where((v[:,2]>.10)&(v[:,1]<ey+.062)&(z==10),11,z); msave(nm+kind,v,t,N_,np.tile(hw,(len(v),1)),.3+.7*a,vis,None,(('mid',1000),('far',300)))
    if flag: return
    # the glove, on the left hand: a along the fingers, b to the thumb, n out of the palm
    H=np.array(b.B['handL']); A,B_,N2=np.array([.5736,-.8192,0]),np.array([0,0,1.]),np.array([-.8192,-.5736,0])
    def cp(q,a,c,r): a,c=np.array(a),np.array(c); h=np.clip(((q-a)@(c-a))/((c-a)@(c-a)),0,1); return np.linalg.norm(q-a-h[...,None]*(c-a),axis=-1)-r
    def el(q,c,r): d=(q-np.array(c))/np.array(r); k=np.linalg.norm(d,axis=-1); return (k-1)*min(r)
    def mitt(q):
        d=el(q,(.085,-.005,.004),(.100,.092,.036)); d=su(d,cp(q,(-.035,0,0),(.03,0,0),.040),.03)
        for i,(bb,ln) in enumerate(((-.082,.20),(-.045,.235),(-.006,.250),(.034,.245))): d=su(d,su(cp(q,(.09,bb*.75,.0),(ln-.045,bb*1.12,.014),.0225),cp(q,(ln-.045,bb*1.12,.014),(ln,bb*1.2,.040),.021),.01),.010)
        d=su(d,su(cp(q,(.03,.060,.008),(.105,.118,.030),.025),cp(q,(.105,.118,.030),(.165,.128,.058),.022),.01),.014); w=el(q,(.160,.078,.036),(.075,.062,.0095)); d=su(d,w,.008); return np.maximum(d,-el(q,(.105,.012,.082),(.105,.085,.062)))
    v,t=big(*iso(mitt,(-.09,-.14,-.06),(.29,.17,.11),.0062)); v,t=simp(v,t,3000); nn=vn(v,t); a=Shade([(v,t)])(v,nn); W3=H+v@np.stack([A,B_,N2]); fl=np.linalg.det(np.stack([A,B_,N2]))<0
    if fl: t=t[:,::-1]
    gw=np.zeros(len(ALL)); gw[IA['handL']]=1; msave('mitt'+kind,W3,t,vn(W3,t),np.tile(gw,(len(v),1)),.25+.75*a,np.full(len(v),13),None,(('mid',1000),('far',260)))
def legw(b,p):
    w=np.zeros((len(p),len(ALL))); s=np.where(p[:,0]>0,'L','R'); y=p[:,1]; f=ss(.075,.125,y); up=ss(.41,.46,y)
    for S in 'LR': m=s==S; w[m,IA['shin'+S]]=f[m]; w[m,IA['foot'+S]]=1-f[m]
    return w
def shoew(b,p):
    w=np.zeros((len(p),len(ALL))); s=np.where(p[:,0]>0,'L','R'); y=p[:,1]; f=ss(.095,.150,y)*.85; t=ss(.055,.090,p[:,2])
    for S in 'LR': m=s==S; w[m,IA['shin'+S]]=f[m]; w[m,IA['foot'+S]]=((1-f)*(1-t))[m]; w[m,IA['toe'+S]]=((1-f)*t)[m]
    return w
if __name__=='__main__':
    sport=sys.argv[1]; meta['lod']={}
    for k in 'MF': people(k,sport)
    def flat(im):
        a=np.asarray(im).astype(float)/255; sk=(a[...,0]>a[...,2]*1.15); med=np.median(a[sk],0); r=np.where(sk[...,None],a/med,1.)*.62; return Image.fromarray(np.clip(r*255,0,255).astype(np.uint8))
    lum=lambda im:Image.fromarray(np.clip(np.asarray(im.convert('L')).astype(float)/np.median(np.asarray(im.convert('L')))*128,0,255).astype(np.uint8)).convert('RGB')
    for k,s in (('M','Male_Ligh'),('F','Female_Light_BaseColor')): tex('skin'+k,f'T_Superhero_{s}.png',1024,84,fn=flat)
    tex('nrmM','Normals Unity - Godot/T_Superhero_Male_Normal.png',1024,80); tex('nrmF','Normals Unity - Godot/T_Superhero_Female_Normal.png',1024,80); tex('eye','T_Eye_Brown.png',256,88)
    for i in '12': tex('hair'+i,f'T_Hair_{i}_BaseColor.png',512,80,fn=lum); tex('hn'+i,f'Normals Unity - Godot/T_Hair_{i}_Normal.png',512,80)
    # the people on the stands are the small ones we already had
    if len(sys.argv)>4:
        om=json.load(open(sys.argv[4]+'/src/player-meta.json')); ob=open(sys.argv[4]+'/public/player.bin','rb').read(); m=dict(om['meshes']['crowd']); n,t=m['n'],m['t']
        for k,sz in (('pos',n*6),('nrm',n*4),('za',n*2),('si',n*4),('sw',n*4),('idx',t*6)): m[k]=put(ob[m[k]:m[k]+sz])
        meta['meshes']['crowd']=m; meta['kinds']['C']=dict(bones={k:om['bones'].get(k,om['bones']['handL'] if k.endswith('L') else om['bones']['handR'] if k.endswith('R') else om['bones']['head']) for k in ALL})
    meta['bones']=meta['kinds']['M']['bones']; open(sys.argv[2],'wb').write(out); json.dump(meta,open(sys.argv[3],'w')); print(len(out)//1024,'KB')
