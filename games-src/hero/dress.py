# Trims on the draped cloth: lapels, belt with its knot and tails, headband. And thickness, weights, soft shadow.
import numpy as np,sys
from cloth import *
from scipy.spatial import cKDTree
def smooth_path(pts,n):
    from scipy.interpolate import PchipInterpolator
    p=np.array(pts,float); u=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; x=np.linspace(0,u[-1],n); return np.stack([PchipInterpolator(u,p[:,k])(x) for k in range(3)],1)
def ribbon(c,s,n,w,lift,th,close=False):
    """a band with a flat top and two soft edges: c centre line, s sideways, n outwards"""
    prof=[(-1,0),(-.94,.8),(-.82,1),(0,1.06),(.82,1),(.94,.8),(1,0)]; K=len(prof); V_=[]
    for a,b in prof: V_.append(c+s*(a*w if np.isscalar(w) else a*w[:,None])+n*(lift+b*th))
    v=np.stack(V_,1).reshape(-1,3); N=len(c); t=[]
    for i in range(N if close else N-1):
        for k in range(K-1): a=i*K+k; b=((i+1)%N)*K+k; t+=[[a,b,a+1],[a+1,b,b+1]]
    t=np.array(t); f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); 
    if (f*n[np.minimum(t[:,0]//K,N-1)]).sum()<0: t=t[:,::-1]
    return v,t
def on(bt,p): c,n,_,_=bt.find_nearest(tuple(p)); return np.array(c),np.array(n)
def loops(v,t):
    E=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); _,inv,c=np.unique(np.sort(E,1),axis=0,return_inverse=True,return_counts=True); nx={}
    for a,b in E[c[inv.reshape(-1)]==1]: nx.setdefault(int(a),int(b))
    L=[];seen=set()
    for s in list(nx):
        if s in seen: continue
        l=[];i=s
        while i in nx and i not in seen: seen.add(i);l.append(i);i=nx[i]
        L.append(v[l])
    return L
def neckline(J):                      # the edge of the neck, from the middle of the back round to the point of the V, both ways
    L=max((l for l in loops(*J) if len(l)>20 and l[:,1].mean()>1.10 and abs(l[:,0].mean())<.04),key=len); k=np.argmin(np.where(L[:,2]<0,np.abs(L[:,0]),9)); L=np.roll(L,-k,0)
    if L[len(L)//5,0]<0: L=np.roll(L[::-1],1,0)
    a=np.argmin(L[:,1]); f=lambda P:np.array([P[max(0,i-3):i+4].mean(0) for i in range(len(P))]); return f(L[:a+1]),f(np.vstack([L[:1],L[a:][::-1]]))
def lapel2(bt,edge,more,n,w,lift):
    p=np.vstack([edge[::3],more]) if len(more) else edge[::3]; u=np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=1))]; ue=u[len(edge[::3])-1]; x=np.linspace(0,u[-1],n); q=np.stack([np.interp(x,u,p[:,k]) for k in range(3)],1)
    for _ in range(8): q[1:-1]=(q[:-2]+2*q[1:-1]+q[2:])/4
    q[0,0]=0; C=[];N=[]
    for a in q: c,m=on(bt,a); C.append(c);N.append(m)
    C=np.array(C);N=np.array(N)
    for _ in range(10): N[1:-1]=(N[:-2]+2*N[1:-1]+N[2:])/4
    N/=np.linalg.norm(N,axis=1,keepdims=True); t=np.gradient(C,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); s=np.cross(N,t); s/=np.linalg.norm(s,axis=1,keepdims=True)
    sg=np.array([np.sign(bt.find_nearest(tuple(C[i]-s[i]*.03))[3]-bt.find_nearest(tuple(C[i]+s[i]*.03))[3]) for i in range(n)]); on_=x<ue-.01; sg=np.sign(np.sum(sg[on_])) ; k=(1-ss(ue-.05,ue+.03,x))
    C=C+s*(sg*k*w*.78)[:,None]; 
    for _ in range(4): C[1:-1]=(C[:-2]+2*C[1:-1]+C[2:])/4
    N[0,0]=0; return ribbon(C,s,N,w,lift,.0050)
def lapel(bt,pts,n,w,lift):
    p=smooth_path(pts,n); C=np.array([on(bt,q)[0] for q in p]); N=np.array([on(bt,q)[1] for q in p])
    for _ in range(6): N[1:-1]=(N[:-2]+2*N[1:-1]+N[2:])/4; C[1:-1]=(C[:-2]+2*C[1:-1]+C[2:])/4
    N/=np.linalg.norm(N,axis=1,keepdims=True); t=np.gradient(C,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); s=np.cross(N,t); s/=np.linalg.norm(s,axis=1,keepdims=True); return ribbon(C,s,N,w,lift,.0050)
def ring(bt,y0,tilt,n,lift,cz=0.,hw=.018):
    c=[];
    for a in np.linspace(0,2*np.pi,n,endpoint=False):
        d=Vector((np.sin(a),tilt*np.cos(a),np.cos(a))).normalized(); r=0
        for dy in (-.7,0,.7):
            o=Vector((0,y0+dy*hw,cz))+d*.6; h=bt.ray_cast(o,-d,.6); 
            if h[0] is not None: r=max(r,.6-h[3])
        c.append(r)
    r=np.array(c); 
    for _ in range(5): r=np.maximum((np.roll(r,1)+2*r+np.roll(r,-1))/4,r*.985)
    a=np.linspace(0,2*np.pi,n,endpoint=False); D=np.stack([np.sin(a),tilt*np.cos(a),np.cos(a)],1); D/=np.linalg.norm(D,axis=1,keepdims=True); C=np.array([0,y0,cz])+D*(r+lift)[:,None]; T=np.roll(C,-1,0)-np.roll(C,1,0); T/=np.linalg.norm(T,axis=1,keepdims=True); up=np.array([0,1.,0]); s=up-T*(T@up)[:,None]; s/=np.linalg.norm(s,axis=1,keepdims=True); N=np.cross(T,s); N*=np.sign((N*D).sum(1))[:,None]; return C,s,N,r
def tail(p0,d0,L,w,n,drop,fwd):       # a loose end of cloth
    u=np.linspace(0,1,n)[:,None]; c=p0+d0*L*.35*np.sin(u*np.pi/2)+np.array([0,-1,0])*L*(u**1.25)*drop+np.array([0,0,1.])*fwd*np.sin(u*np.pi); t=np.gradient(c,axis=0); t/=np.linalg.norm(t,axis=1,keepdims=True); return c,t
def two(v,t,th=.006):                 # cloth has two sides and an edge
    n=vn(v,t); E=np.sort(np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1); D=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); _,inv,c=np.unique(E,axis=0,return_inverse=True,return_counts=True); b=D[c[inv.reshape(-1)]==1]; N=len(v); v2=v-n*th; rim=np.vstack([np.stack([b[:,0],b[:,0]+N,b[:,1]],1),np.stack([b[:,1],b[:,0]+N,b[:,1]+N],1)])
    # the edge gets its own points, so that it is a crisp hem
    return np.vstack([v,v2]),np.vstack([t,t[:,::-1]+N,rim])
def vn(v,t):
    n=np.zeros_like(v); f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); [np.add.at(n,t[:,k],f) for k in range(3)]; return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
def merge(*m):
    V_=[];T_=[];o=0
    for v,t in m: V_.append(v);T_.append(t+o);o+=len(v)
    return np.vstack(V_),np.vstack(T_)
def trims(kind,b,cl):
    J=cl['jacket']; bt=tree(*J); g=1. if kind=='M' else .92; out={}
    if kind=='M': A=[(0,1.226,-.085),(.050,1.232,-.060),(.082,1.222,-.010),(.080,1.185,.050),(.060,1.130,.10),(.034,1.08,.12),(.004,1.030,.13),(-.030,.960,.13),(-.050,BY,.12),(-.054,.80,.14),(-.058,.693,.15)]
    else: A=[(0,1.212,-.088),(.044,1.222,-.066),(.066,1.216,-.005),(.062,1.180,.050),(.040,1.130,.10),(.006,1.075,.12),(-.026,.985,.12),(-.044,BY,.11),(-.050,.80,.13),(-.054,.693,.14)]
    a,b_=neckline(J); D_=np.array([p for p in A if p[1]<a[-1][1]-.05]); R_=np.array([[.024,a[-1][1]-.045,a[-1][2]]]); out['lapel']=merge(lapel2(bt,b_,R_,44,.0165,.0005),lapel2(bt,a,D_,76,.0165,.0030))
    # belt
    bb=tree(*merge(J,cl['trousers'])); C,s,N,r=ring(bb,BY,-.06,72,.0045); belt=ribbon(C,s,N,.0175,0,.0065,True); f=C[0]+N[0]*.006
    def kn(p):
        q=p-f; d=np.linalg.norm(q/np.array([.030,.0235,.015]),axis=-1); d=(d-1)*.015; cr=cone(q,(-.022,-.012,.004),(.022,.012,.004),.0135,.0135); return su(d,cr,.006)
    kv=iso(kn,tuple(f-[.05,.045,.03]),tuple(f+[.05,.045,.04]),.0042); T_=[]
    TL=[]
    for i,sx in enumerate((1,-1)):
        c,t=tail(f+np.array([sx*.012,-.012,.006]),np.array([sx*.55,-.2,.35]),.215 if i else .200,.016,16,1.,.018); s_=np.cross(np.tile([0,0,1.],(16,1)),t); s_/=np.linalg.norm(s_,axis=1,keepdims=True); n_=np.cross(t,s_); n_*=np.sign(n_[:,2:3]+1e-9); a=ribbon(c,s_,n_,.0165,-.0015,.0035); bk=ribbon(c,s_,-n_,.0165,-.0015,.0035); TL.append((merge(a,bk),c))
    out['belt']=merge(belt,kv); out['tails']=TL; return out
if __name__=='__main__':
    import pickle
    for k in sys.argv[1]:
        d=np.load(f'/tmp/hr/gi{k}.npz'); cl={n:(d[n+'v'],d[n+'t']) for n in ('trousers','jacket')}; b=Base(k); cl={n:border(*border(*relax(v,t,1),14,ARMH),4) for n,(v,t) in cl.items()}; o=trims(k,b,cl); o.update(jacket=two(*cl['jacket']),trousers=two(*cl['trousers'])); pickle.dump(o,open(f'/tmp/hr/dress{k}.pkl','wb')); print(k,{n:(len(v[0]) if n!='tails' else 0) for n,v in o.items()})
