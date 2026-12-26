# Hockey gear, piece by piece, each on one bone: helmet, visor, gloves, sleeves, pants, shin pads, skates, and what a goalie wears.   python3 gear.py out.bin out.json
import sys; ARG=sys.argv[:]; sys.argv=['x','ice']
exec(open('/home/claude/hero/kit.py').read().split("if __name__=='__main__':")[0])
meta['meshes']={}; meta['lod']={}; ACC={}
def cap(p,a,b,r1,r2=None):
    a,b=np.array(a,float),np.array(b,float); d=b-a; h=np.clip(((p-a)@d)/(d@d),0,1); r2=r1 if r2 is None else r2; return np.linalg.norm(p-a-h[...,None]*d,axis=-1)-(r1+(r2-r1)*h)
def box(p,c,h,r): q=np.abs(p-np.array(c))-(np.array(h)-r); return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def ell(p,c,r): d=(p-np.array(c))/np.array(r); k=np.linalg.norm(d,axis=-1); return (k-1)*min(r)
def mk(f,lo,hi,h,n): v,t=big(*iso(f,lo,hi,h)); return simp(v,t,n)
def add(group,kind,v,t,bone,piece,mirror=None,ao=None):
    N=vn(v,t); w=np.zeros((len(v),len(ALL))); w[:,IA[bone]]=1; a=np.full(len(v),.9) if ao is None else ao; ACC.setdefault(group+kind,[]).append((v,t,N,w,a,np.full(len(v),piece)))
    if mirror: m=v*[-1,1,1]; w2=np.zeros_like(w); w2[:,IA[mirror]]=1; ACC[group+kind].append((m,t[:,::-1],N*[-1,1,1],w2,a,np.full(len(v),piece)))
A_=np.array([.5736,-.8192,0]); B_=np.array([0,0,1.]); N_=np.array([-.8192,-.5736,0]); FR=np.stack([A_,B_,N_])
def world(H,v,t):
    w=np.array(H)+v@FR; return (w,t[:,::-1]) if np.linalg.det(FR)<0 else (w,t)
def build(kind):
    b=Base(kind); J=b.B; g=1. if kind=='M' else .95; AR,FO,HA=[np.array(J[k],float) for k in ('armL','foreL','handL')]; L1=np.linalg.norm(FO-AR); L2=np.linalg.norm(HA-FO)
    # sleeves, wide over the elbow pads
    f=lambda p:np.maximum(su(cap(p,AR+A_*.060,FO,.066*g,.064*g),cap(p,FO,FO+A_*.001,.066*g),.02),-((p-AR)@A_-.045)); v,t=mk(f,tuple(AR-[.10,.36,.10]),tuple(AR+[.26,.10,.10]),.0075,900); add('g_base',kind,v,t,'foreL' if 0 else 'armL',22,'armR')
    f=lambda p:np.maximum(su(su(cap(p,FO,FO+A_*.001,.0665*g),cap(p,FO,HA-A_*.035,.063*g,.058*g),.02),cap(p,HA-A_*.060,HA-A_*.045,.062*g),.015),(p-HA)@A_+.028); v,t=mk(f,tuple(FO-[.10,.30,.10]),tuple(FO+[.24,.10,.10]),.0075,900); add('g_base',kind,v,t,'foreL',23,'foreR')
    # glove, closed round the stick: a along the fingers, b to the thumb, n out of the palm
    C=lambda a,bb,n:np.array([a,bb,n])
    def gl(p):
        d=box(p,(-.045,0,-.004),(.038,.054,.046),.022)                                   # cuff
        d=np.minimum(d,box(p,(.042,-.002,-.016),(.052,.049,.026),.018))                  # back of the hand
        for i in range(4):
            q=-.036+i*.024; r=.0145; k=.9+.1*np.sin(i*1.2+.6)
            e=np.minimum(cap(p,C(.075,q,-.020),C(.108*k+.004,q,.004),r),np.minimum(cap(p,C(.108*k+.004,q,.004),C(.110*k,q,.046),r),cap(p,C(.110*k,q,.046),C(.070,q,.070),r*.95))); d=su(d,e,.006)
        th=np.minimum(cap(p,C(.012,.042,.008),C(.048,.060,.030),.018),cap(p,C(.048,.060,.030),C(.090,.056,.058),.0155)); return su(d,th,.008)
    v,t=mk(gl,(-.10,-.075,-.07),(.145,.10,.10),.0052,2200); w,tt=world(HA,v,t); a=.55+.45*ss(-.004,.03,np.abs(gl(v+vn(v,t)*.012)-.0)+0); add('g_glove',kind,w,tt,'handL',24,'handR',np.clip(.62+16*gl(v+vn(v,t)*.014),.35,1))
    # pants: wide and padded
    f=lambda p:np.maximum(np.maximum(cap(p*[1,1,.93],(.086,.790,.0),(.106,.500,.003),.092*g,.104*g),.488-p[...,1]),-.004-p[...,0]+.012*0); v,t=mk(f,(-.02,.46,-.15),(.26,.95,.15),.0085,1100); add('g_base',kind,v,t,'thighL',25,'thighR')
    v,t=mk(lambda p:np.maximum(ell(p,(0,.810,-.004),(.172*g,.110,.122)),.70-p[...,1]),(-.24,.66,-.18),(.24,.96,.18),.010,900); add('g_base',kind,v,t,'hips',25)
    # shin pads under the sock
    f=lambda p:np.maximum(np.maximum(su(su(cap(p,(.086,.455,.006),(.087,.17,-.008),.066,.049),cap(p,(.086,.455,.030),(.086,.420,.034),.050),.02),cap(p,(.087,.36,.030),(.088,.20,.012),.044,.036),.02),.128-p[...,1]),p[...,1]-.515); v,t=mk(f,(-.01,.10,-.09),(.18,.55,.11),.0075,1100); add('g_base',kind,v,t,'shinL',26,'shinR')
    # skate
    def boot(p):
        d=su(cap(p,(.087,.062,-.050),(.090,.052,.098),.044,.038),cap(p,(.087,.075,-.030),(.087,.175,-.022),.049,.050),.028); d=su(d,cap(p,(.087,.17,-.066),(.087,.205,-.072),.016),.012); d=su(d,box(p,(.088,.110,.030),(.022,.040,.012),.010)-.002,.02); return np.maximum(np.maximum(d,.016-p[...,1]),p[...,1]-.212)
    v,t=mk(boot,(.02,.0,-.13),(.16,.24,.16),.0058,1600); add('g_base',kind,v,t,'footL',27,'footR')
    def holder(p):
        x=np.abs(p[...,0]-.0885); z=p[...,2]; y=p[...,1]; rail=np.maximum(np.maximum(x-.0060,np.abs(y+.022)-.0085),np.maximum(-.096-z,z-.138)); f_=np.maximum(np.maximum(x-(.0065+.020*ss(-.015,.022,y)),np.abs(z-.078)-(.020+.022*ss(-.02,.02,y))),np.maximum(-.020-y,y-.024)); h_=np.maximum(np.maximum(x-(.0065+.018*ss(-.015,.022,y)),np.abs(z+.050)-(.017+.018*ss(-.02,.02,y))),np.maximum(-.020-y,y-.024)); return np.minimum(rail,np.minimum(f_,h_))
    v,t=iso(holder,(.055,-.04,-.115),(.125,.035,.155),.0036); v,t=simp(v,t,900); add('g_base',kind,v,t,'footL',28,'footR')
    n=26; zz=np.linspace(-.103,.146,n); u=(zz-.02)/.125; lowy=-.055+.0045*np.clip(np.abs(u),0,2)**4+.02*ss(.86,1.02,np.abs(u)); hi=np.full(n,-.026); P=[];Tt=[]
    for s in (-1,1):
        for i in range(n): P+=[[.0885+s*.0028,lowy[i],zz[i]],[.0885+s*.0028,hi[i],zz[i]]]
    P=np.array(P)
    for i in range(n-1):
        a,b2,c,d=2*i,2*i+1,2*i+2,2*i+3; Tt+=[[a,c,b2],[b2,c,d]]; a,b2,c,d=[q+2*n for q in (a,b2,c,d)]; Tt+=[[a,b2,c],[b2,d,c]]; Tt+=[[2*i,2*i+2*n,2*i+2],[2*i+2,2*i+2*n,2*i+2+2*n]]
    v,t=P,np.array(Tt); add('g_base',kind,v,t,'footL',29,'footR')
    # helmet: from the head itself
    c_,r_,_,info=shapes(b); ey=c_[1]; Pb,Tb=b.body['P'],b.body['t']; hd=Pb[:,1]>ey-.16; HT=Tb[hd[Tb].all(1)]; hz=b.hat('Hair_Buzzed' if kind=='M' else 'Hair_BuzzedFemale'); m=merge((Pb,HT),(hz['P'],hz['t'])); f0=grid(m[0],m[1],(-.17,ey-.15,-.20),(.17,m[0][:,1].max()+.10,.27),.008)
    def shell(p,off,by):
        x,y,z=p[...,0],p[...,1],p[...,2]; X=np.abs(x); d=su(f0(p)-off,np.sqrt(x**2+((y-ey-.045)/1.02)**2+((z+.006)/1.17)**2)-(off+.090),.03); d=d-.004*np.clip(1-np.abs(X-.040)/.010,0,1)*(y>ey+.06)-.003*np.clip(1-np.abs(X-.075)/.010,0,1)*(y>ey+.02); br=np.where(z>.035,ey+.046,ey-.050+.02*ss(-.09,-.03,z)); br=np.where((z<=.035)&(z>-.052),ey-.058,br); d=np.maximum(d,br-y); ear=np.hypot((z+.010)/.026,(y-(ey-.022))/.030)-1; d=np.maximum(d,-np.maximum(ear*.028,.05-X)); return np.maximum(d,-(f0(p)-.008))
    lo=(-.165,ey-.11,-.195); hi_=(.165,m[0][:,1].max()+.085,.19)
    v,t=mk(lambda p:shell(p,.025,0),lo,hi_,.0056,3000); add('g_helmet',kind,v,t,'head',20)
    # the clear shield and the cage follow the same curve in front of the face
    top=ey+.052; cy=ey-.030; R=np.array([.106,.150,.158]); cz=-.010
    def face(th,y): k=np.sqrt(np.clip(1-((y-cy)/R[1])**2,.02,1))*np.ones_like(th); return np.stack([R[0]*k*np.sin(th),y*np.ones_like(th),cz+R[2]*k*np.cos(th)],-1)
    a=np.linspace(-1.42,1.42,29); ys=np.linspace(top,ey-.140,15); G=[]
    for i,y in enumerate(ys): q=(y-(ey-.140))/(top-ey+.140); w=1-.42*ss(.45,.0,q); G.append(face(a*w,y))
    G=np.array(G); nr,nc=G.shape[:2]; v=G.reshape(-1,3); t=[]
    for i in range(nr-1):
        for j in range(nc-1): p,q=i*nc+j,i*nc+j+1; t+=[[p,p+nc,q],[q,p+nc,p+nc+1]]
    add('g_visor',kind,v,np.array(t),'head',21)
    def tube(c,r,n=6):
        c=np.array(c); d=np.gradient(c,axis=0); d/=np.linalg.norm(d,axis=1,keepdims=True); up=np.array([0,1.,0])*np.ones_like(d); up=np.where(np.abs(d[:,1:2])>.9,[[0,0,1.]],up); s=np.cross(d,up); s/=np.linalg.norm(s,axis=1,keepdims=True); u2=np.cross(s,d); an=np.linspace(0,2*np.pi,n,endpoint=False); v=(c[:,None]+r*(np.cos(an)[None,:,None]*s[:,None]+np.sin(an)[None,:,None]*u2[:,None])).reshape(-1,3); t=[]
        for i in range(len(c)-1):
            for k in range(n): p,q=i*n+k,i*n+(k+1)%n; t+=[[p,q,p+n],[q,q+n,p+n]]
        return v,np.array(t)[:,::-1]
    TB=[]
    for y in np.linspace(top-.004,ey-.136,8): q=(y-(ey-.140))/(top-ey+.140); w=1-.42*ss(.45,.0,q); TB.append(tube(face(np.linspace(-1.40,1.40,21)*w,y),.0030))
    for a0 in (-1.05,-.62,-.22,.22,.62,1.05):
        yy=np.linspace(top-.004,ey-.136,14); TB.append(tube(np.array([face(np.array([a0*(1-.42*ss(.45,.0,(y-(ey-.140))/(top-ey+.140)))]),y)[0] for y in yy]),.0028))
    v,t=merge(*TB); add('g_cage',kind,v,t,'head',33)
    # goalie: leg pads, blocker, catching glove
    def pad_(p):
        x=p[...,0]-.092; y=p[...,1]; z=p[...,2]-.080-.02*np.cos((y-.30)*4.2); w=.098-.010*ss(.45,.68,y); d=box(np.stack([x,y,z],-1),(0,.345,0),(1,.335,.040),.022); d=np.maximum(d,np.abs(x)-w); d=np.maximum(d,box(np.stack([x,y,z],-1),(0,.345,0),(.100,.335,.048),.030)); 
        for yy in (.415,.36): d=d+.007*np.clip(1-np.abs(y-yy)/.008,0,1)
        return d-.008*np.clip(1-np.abs(np.abs(x)-.062)/.016,0,1)*(z>0)
    v,t=mk(pad_,(-.05,-.02,-.02),(.24,.72,.19),.0085,1700); add('g_goalie',kind,v,t,'shinL',30,'shinR')
    def blk(p): d=box(p,(.020,0,-.066),(.165,.098,.017),.012); return np.minimum(d,box(p,(.0,0,-.045),(.10,.045,.02),.012))
    v,t=mk(blk,(-.17,-.12,-.10),(.21,.12,-.01),.0072,900); w,tt=world(HA,v,t); w=w*[-1,1,1]; add('g_goalie',kind,w,tt[:,::-1],'handR',31)
    def mitt(q):
        el2=lambda q,c,r:(np.linalg.norm((q-np.array(c))/np.array(r),axis=-1)-1)*min(r); d=el2(q,(.085,-.005,.0),(.125,.112,.044)); d=su(d,cap(q,(-.07,0,0),(.03,0,0),.052),.03)
        for i,(bb,ln) in enumerate(((-.095,.22),(-.050,.262),(-.004,.282),(.042,.272))): d=su(d,su(cap(q,(.09,bb*.75,.0),(ln-.045,bb*1.12,.018),.028),cap(q,(ln-.045,bb*1.12,.018),(ln,bb*1.2,.050),.025),.01),.012)
        d=su(d,su(cap(q,(.03,.070,.010),(.120,.140,.040),.031),cap(q,(.120,.140,.040),(.200,.150,.075),.027),.01),.016); w=el2(q,(.185,.092,.045),(.092,.078,.0125)); d=su(d,w,.008); return np.maximum(d,-el2(q,(.125,.016,.100),(.125,.100,.074)))
    v,t=mk(mitt,(-.14,-.17,-.075),(.34,.21,.14),.0075,2600); w,tt=world(HA,v,t); add('g_goalie',kind,w,tt,'handL',32)
    v,t=mk(gl,(-.10,-.075,-.07),(.145,.10,.10),.0056,1800); w,tt=world(HA,v,t); add('g_gblock',kind,w*[-1,1,1],tt[:,::-1],'handR',24)
for k in 'MF': build(k)
for n,ps in ACC.items():
    o=0; V=[];Tt=[];NN=[];W=[];AO=[];Z=[]
    for v,t,N,w,a,z in ps: V.append(v);Tt.append(t+o);NN.append(N);W.append(w);AO.append(a);Z.append(z);o+=len(v)
    V=np.vstack(V); Tt=np.vstack(Tt); k=len(Tt); msave(n,V,Tt,np.vstack(NN),np.vstack(W),np.concatenate(AO),np.concatenate(Z),None,(('mid',int(k*.42)),('far',int(k*.13))))
open(ARG[1],'wb').write(out); json.dump(dict(meshes=meta['meshes'],lod=meta['lod']),open(ARG[2],'w')); print(len(out)//1024,'KB')
