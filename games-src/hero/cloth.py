# Clothes: a sheet round the body, cut open like a pattern, then left to fall on the body in Blender's cloth simulation.
import bpy,numpy as np,sys,time
from mathutils.bvhtree import BVHTree; from mathutils import Vector
from skimage.measure import marching_cubes
from base import *
def tree(P,T): return BVHTree.FromPolygons([tuple(p) for p in P],[tuple(map(int,t)) for t in T])
def grid(P,T,lo,hi,h,band=.16):
    """signed distance to a mesh on a grid (coarse grid, then interpolated)"""
    bt=tree(P,T); ax=[np.arange(l,u+h,h) for l,u in zip(lo,hi)]; g=np.zeros([len(a) for a in ax]); fn=bt.find_nearest
    for i,x in enumerate(ax[0]):
        for j,y in enumerate(ax[1]):
            for k,z in enumerate(ax[2]):
                c,n,_,d=fn((x,y,z)); g[i,j,k]=d if (x-c[0])*n[0]+(y-c[1])*n[1]+(z-c[2])*n[2]>0 else -d
    from scipy.ndimage import map_coordinates
    def f(p): q=[(p[...,a]-lo[a])/h for a in range(3)]; return map_coordinates(g,q,order=1,mode='nearest')
    return f
def cone(p,a,b,r1,r2,sz=1.):
    a=np.array(a,float); b=np.array(b,float); q=p*[1,1,sz]; a[2]*=sz; b[2]*=sz; d=b-a; t=np.clip(((q-a)@d)/(d@d),0,1); return np.linalg.norm(q-a-t[...,None]*d,axis=-1)-(r1+(r2-r1)*t)
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def iso(f,lo,hi,h):
    ax=[np.arange(l,u+h,h) for l,u in zip(lo,hi)]; P=np.stack(np.meshgrid(*ax,indexing='ij'),-1); v,t,_,_=marching_cubes(f(P),0,spacing=(h,)*3); v=v+np.array(lo); 
    n=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); c=v[t].mean(1); e=1e-3; d=f(c+n/np.linalg.norm(n,axis=1,keepdims=True)*e*2)-f(c); 
    if d.mean()<0: t=t[:,::-1]
    return relax(v,t,3)
def relax(v,t,k,fix=None):
    E=np.unique(np.sort(np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]),1),axis=0)
    for _ in range(k):
        s=np.zeros_like(v); c=np.zeros(len(v)); np.add.at(s,E[:,0],v[E[:,1]]); np.add.at(s,E[:,1],v[E[:,0]]); np.add.at(c,E.reshape(-1),1); q=s/np.maximum(c,1)[:,None]; m=c>0
        if fix is not None: m&=~fix
        v=v.copy(); v[m]+=.6*(q[m]-v[m])
    return v,t
def cut(v,t,g):
    """keep the part of a sheet where g(v)<0; points next to the line move onto it"""
    for _ in range(2):
        d=g(v); E=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); a,b=E[:,0],E[:,1]; x=d[a]*d[b]<0; a,b=a[x],b[x]; u=d[a]/(d[a]-d[b]); near=np.where(u<.5,a,b); far=np.where(u<.5,b,a); uu=np.where(u<.5,u,1-u); v=v.copy(); v[near]=v[near]+(v[far]-v[near])*uu[:,None]
    d=g(v); keep=(d[t]<=2e-3).all(1)&(d[t].mean(1)<0); return pack(v,t[keep])
def border(v,t,k=10,only=None):
    E=np.vstack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]); _,inv,c=np.unique(np.sort(E,1),axis=0,return_inverse=True,return_counts=True); b=E[c[inv.reshape(-1)]==1]; v=v.copy(); n=np.zeros(len(v)); np.add.at(n,b.reshape(-1),1); ok=n==2
    if only is not None: ok&=only(v)
    for _ in range(k):
        s=np.zeros_like(v); np.add.at(s,b[:,0],v[b[:,1]]); np.add.at(s,b[:,1],v[b[:,0]]); v[ok]+=.5*(s[ok]/2-v[ok])
    return v,t
def spikes(v,t,k=8):
    for _ in range(k):
        E=np.sort(np.stack([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]],1),2); _,inv,c=np.unique(E.reshape(-1,2),axis=0,return_inverse=True,return_counts=True); b=(c[inv.reshape(-1)]==1).reshape(-1,3).sum(1); on=np.bincount(t.reshape(-1),minlength=len(v)); z=ARMH(v)[t].all(1); bad=z&((b>=2)|((on[t]<=2).any(1)&(b>=1)))
        if not bad.any(): break
        v,t=pack(v,t[~bad])
    return v,t
def pack(v,t):
    u=np.unique(t); m=np.full(len(v),-1); m[u]=np.arange(len(u)); v,t=v[u],m[t]
    # only the big piece
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    E=np.vstack([t[:,[0,1]],t[:,[1,2]]]); n,l=connected_components(coo_matrix((np.ones(len(E)),(E[:,0],E[:,1])),(len(v),len(v))),False); 
    if n>1: k=np.bincount(l).argmax(); t=t[l[t[:,0]]==k]; u=np.unique(t); m=np.full(len(v),-1); m[u]=np.arange(len(u)); v,t=v[u],m[t]
    return v,t
B2=lambda a:(a[0],-a[2],a[1])
def mk(name,v,t):
    m=bpy.data.meshes.new(name); m.from_pydata([B2(a) for a in v],[],[tuple(map(int,x)) for x in t]); o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o); m.polygons.foreach_set('use_smooth',[True]*len(m.polygons)); return o
def drape(v,t,colls,pin,frames=36,grow=.05,bend=.25,mass=.22,tens=12,grav=1.,thick=.004,selfc=True):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.frame_start=1; s.frame_end=frames; s.render.fps=30
    for i,(cv,ct) in enumerate(colls):
        o=mk(f'c{i}',cv,ct); o.modifiers.new('c','COLLISION'); o.collision.thickness_outer=thick; o.collision.cloth_friction=8
    o=mk('cloth',v,t); g=o.vertex_groups.new(name='pin')
    for i,w in enumerate(pin):
        if w>0: g.add([i],float(w),'REPLACE')
    c=o.modifiers.new('cl','CLOTH'); q=c.settings; q.quality=7; q.mass=mass; q.tension_stiffness=q.compression_stiffness=tens; q.shear_stiffness=tens*.4; q.bending_stiffness=bend; q.vertex_group_mass='pin'; q.pin_stiffness=1; q.shrink_min=-grow; q.air_damping=2.; q.effector_weights.gravity=grav
    k=c.collision_settings; k.collision_quality=3; k.distance_min=thick; k.use_self_collision=selfc; k.self_distance_min=.003; t0=time.time()
    c.point_cache.frame_start=1; c.point_cache.frame_end=frames
    for f in range(1,frames+1): s.frame_set(f)
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()); m=e.to_mesh(); a=np.zeros(len(m.vertices)*3); m.vertices.foreach_get('co',a); a=a.reshape(-1,3); print('draped',len(v),'in',round(time.time()-t0,1),'s',flush=True); return np.stack([a[:,0],a[:,2],-a[:,1]],1)
BY=.893
su_max=lambda a,b,k=.03:-su(-a,-b,k)
ARMH=lambda v:(np.abs(v[:,0])>.105)&(v[:,1]>.95)
def gi(kind,h=.0115):
    b=Base(kind); P,T=b.body['P'],b.body['t']; W=b.body['W']; armw=sum(W[:,I[k+s]] for s in 'LR' for k in ['fore','fore2','hand']+[f'{f}{i}' for f in FG for i in (1,2,3)]); keep=(armw[T].max(1)<.5)&(P[T][:,:,1].max(1)<1.30); bT=T[keep]; col=[(P,T)]
    f0=grid(P,bT,(-.34,.0,-.24),(.34,1.34,.26),.018); SH=b.B['armL']; g=1.0 if kind=='M' else .92; out={}
    # trousers
    def tr(p):
        q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); d=f0(p)-.013; leg=cone(q,(.080,.74,.0),(.094,.13,-.004),.082*g,.077*g,1.02); d=su(d,leg,.03); d=np.maximum(d,.012*ss(.74,.66,p[...,1])-np.abs(p[...,0])-.03*ss(.66,.74,p[...,1])); return d
    v,t=iso(tr,(-.30,.10,-.20),(.30,.97,.22),h); v,t=cut(v,t,lambda p:p[:,1]-.915); v,t=cut(v,t,lambda p:.168+.006*np.sin(p[:,2]*30)-p[:,1]); v,t=border(v,t); pin=ss(.875,.895,v[:,1]); print('trousers',len(v)); w=drape(v,t,col,pin,frames=34,grow=.06,bend=1.6); out['trousers']=(w,t)
    # jacket
    X=SH[0]+ (.020 if kind=='M' else .024)
    def ja(p):
        q=np.stack([np.abs(p[...,0]),p[...,1],p[...,2]],-1); y=p[...,1]; d=f0(p)-.012-.010*ss(1.10,.95,y); d=su(d,cone(q,(.0,.95,.004),(.028*g,.64,.004),.112*g+.01,.150*g,1.14),.05); return d+.010*np.exp(-((y-BY)/.028)**2)
    v,t=iso(ja,(-.33,.60,-.24),(.33,1.29,.25),h)
    def arm(p): a=np.abs(p[:,0]); q=np.stack([a,p[:,1],p[:,2]],1); n=np.array([.92,-.10,0]); n/=np.linalg.norm(n); xs=(.156 if kind=='M' else .130)+(.034 if kind=='M' else .024)*ss(.95,1.06,q[:,1]); return su_max(np.minimum(q[:,0]-xs,q[:,1]-.90),np.minimum((q-(SH+[.020 if kind=='M' else .022,0,0]))@n+.022*ss(1.13,1.04,q[:,1]),q[:,1]-(1.066 if kind=='M' else 1.078)))
    def neck(p):       # the opening: a V in front, a round neck behind
        x,y,z=np.abs(p[:,0]),p[:,1],p[:,2]; vee=(.082 if kind=='M' else .060)*np.clip((y-(1.035 if kind=='M' else 1.085))/(.17 if kind=='M' else .12),-1,1.15)-x; back=np.where(x<.070,y-1.238,-9.); nk=(.070 if kind=='M' else .064)-np.hypot(x,z+(.004 if kind=='M' else .020))*np.where(y>1.15,1,9); fr=ss(-.02,.03,z); return np.maximum(np.where(z>.0,vee,-9),np.maximum(back,nk*np.where(y>1.18,1,0)-np.where(y>1.18,0,9)))
    v,t=cut(v,t,arm); v,t=cut(v,t,neck); v,t=cut(v,t,lambda p:.690+.006*np.sin(p[:,0]*28)-p[:,1])
    # slits at the sides below the belt, and the front edges fall apart
    for sx in (1,-1): m=~((v[t][:,:,1].mean(1)<.80)&(np.abs(v[t][:,:,2].mean(1)-(-.01))<.006)&(v[t][:,:,0].mean(1)*sx>0)); v,t=pack(v,t[m])
    v,t=spikes(v,t); v,t=border(v,t,40,ARMH); v,t=spikes(v,t,3); v,t=border(v,t,5); pin=np.exp(-((v[:,1]-BY)/.016)**4); pin[pin<.05]=0; ne=neck(v)>-.012; pin=np.maximum(pin,ne*.6); print('jacket',len(v)); w=drape(v,t,[(P,T),out['trousers']],pin,frames=34,grow=.055,bend=1.4); out['jacket']=(w,t)
    np.savez(f'/tmp/hr/gi{kind}.npz',**{k+n:a for k,(v,t) in out.items() for n,a in (('v',v),('t',t))}); return out
if __name__=='__main__':
    for k in sys.argv[1]: gi(k)
