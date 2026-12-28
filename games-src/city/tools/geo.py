# Building pieces for the city: flat patches with a fine grid, so that light can be worked out at every point.
import numpy as np, math
from math import sin,cos,pi,sqrt
LAY=['plain','stone','rough','brick','plaster','cobble','pave','slabs','roof','window','shutter','door','shopA','inside','clay','wood','copper','forest','grass','metal','clock','screen','wing','winB','sand','mural','court','pitch','clad','seat','trainA','trainB','stadA','sedum','gtile','shoji','pdoor','moss','lwin','steel','conc','hwood','seam','seatb','hmural','hfloor','snow','cliff','ice','fstone','psnow','ptile','bmetal','slate','lead','cdoor','cwing','rooms','rooms2','bdoor','rwin','cwin','view','lap','bark','cstone','wdoor','cwins','ddoor','cend','corr','rroof','nwing','seatw','st1','st2','st3','st4','st5','st6','sfloor']
L={n:i for i,n in enumerate(LAY)}
SIZE=dict(plain=1,stone=2.6,rough=1.9,brick=1.25,plaster=3,cobble=2.5,pave=2.2,slabs=2.4,roof=1.9,clay=2.4,wood=2,copper=2,forest=14,grass=4,metal=1,sand=3,mural=1,clad=2.4,seat=2.4,mesh=.5,sedum=3,gtile=1.9,moss=2.2,steel=1.75,conc=3.2,hwood=4,seam=2.4,seatb=2.4,snow=4,cliff=6,ice=9,fstone=2.4,psnow=3.4,ptile=3,bmetal=2.4,slate=2.6,cwing=8,lap=2.4,bark=2.2,cstone=2.4,corr=2.4,rroof=5,sfloor=4.8)
def hexc(h):
    if isinstance(h,str): h=h.lstrip('#'); return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)])
    return np.array(h,float)
def lin(c): c=np.asarray(c,float); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
class Geo:
    def __init__(s): s.p=[];s.M=[np.eye(4)];s.fx=[];s.sub=.75;s.col=[]
    # --- where things go
    def push(s,x=0,y=0,z=0,ry=0,sc=1,ax=None):
        c,q=cos(ry),sin(ry); m=np.eye(4); m[:3,:3]=np.array([[c,0,q],[0,1,0],[-q,0,c]])*np.asarray(sc,float).reshape(-1 if np.ndim(sc) else 1)
        if ax is not None: m[:3,:3]=np.asarray(ax,float).T
        m[:3,3]=[x,y,z]; s.M.append(s.M[-1]@m); return s
    def pop(s): s.M.pop(); return s
    def __enter__(s): return s
    def __exit__(s,*a): s.pop()
    def w(s,P): return np.asarray(P,float)@s.M[-1][:3,:3].T+s.M[-1][:3,3]
    def add(s,mat,P,N,U,F,c='#ffffff',kind=0,soft=0,Q=None):
        P=np.asarray(P,float).reshape(-1,3);N=np.asarray(N,float).reshape(-1,3);F=np.asarray(F,int).reshape(-1,3)
        Q=P+N*.03 if Q is None else np.asarray(Q,float)
        for f in s.fx: P,N,Q=f(P,N,Q)
        R=s.M[-1][:3,:3]; det=np.linalg.det(R); Ri=np.linalg.inv(R)
        N=N@Ri; N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
        if det<0: F=F[:,::-1]
        col=np.broadcast_to(lin(hexc(c)) if np.ndim(c)<2 else np.asarray(c),P.shape)
        s.p.append(dict(m=mat if isinstance(mat,str) else mat,P=s.w(P),N=N,U=np.asarray(U,float).reshape(-1,2),F=F,C=col.copy(),Q=s.w(Q),k=kind,soft=soft))
    # --- a flat four-cornered piece, corners against the clock seen from outside
    def quad(s,mat,a,b,c,d,col='#ffffff',uv=None,sub=None,off=(0,0),kind=0,rot=0):
        a,b,c,d=[np.asarray(q,float) for q in(a,b,c,d)]; sub=sub or s.sub
        lu=max(np.linalg.norm(b-a),np.linalg.norm(c-d)); lv=max(np.linalg.norm(d-a),np.linalg.norm(c-b))
        nu=max(1,min(400,round(lu/sub))); nv=max(1,min(400,round(lv/sub)))
        u=np.linspace(0,1,nu+1);v=np.linspace(0,1,nv+1); U,V=np.meshgrid(u,v); U=U.ravel()[:,None];V=V.ravel()[:,None]
        P=(a*(1-U)+b*U)*(1-V)+(d*(1-U)+c*U)*V; n=np.cross(c-a,d-b); n=n/(np.linalg.norm(n)+1e-12)
        if uv is None:
            z=SIZE.get(mat,1); uu=np.concatenate([U*lu/z+off[0],V*lv/z+off[1]],1)
            if rot: uu=uu[:,::-1]
        else: uu=np.concatenate([uv[0]+(uv[2]-uv[0])*U,uv[1]+(uv[3]-uv[1])*V],1)
        i=(np.arange(nv)[:,None]*(nu+1)+np.arange(nu)).ravel(); F=np.concatenate([np.stack([i,i+1,i+nu+2],1),np.stack([i,i+nu+2,i+nu+1],1)])
        ce=P.mean(0); dd=ce-P; q=np.linalg.norm(dd,axis=1,keepdims=True); Q=P+dd*np.minimum(1,.05/(q+1e-9))+n*.03
        s.add(mat,P,np.repeat(n[None],len(P),0),uu,F,col,kind,Q=Q)
    def box(s,mat,x,y,z,w,h,d,col='#ffffff',skip='',sub=None,off=(0,0),uv=None):
        X0,X1,Y0,Y1,Z0,Z1=x-w/2,x+w/2,y,y+h,z-d/2,z+d/2; q=lambda *a:s.quad(mat,*a,col=col,sub=sub,off=off,uv=uv)
        if 'f' not in skip:q((X0,Y0,Z1),(X1,Y0,Z1),(X1,Y1,Z1),(X0,Y1,Z1))
        if 'b' not in skip:q((X1,Y0,Z0),(X0,Y0,Z0),(X0,Y1,Z0),(X1,Y1,Z0))
        if 'r' not in skip:q((X1,Y0,Z1),(X1,Y0,Z0),(X1,Y1,Z0),(X1,Y1,Z1))
        if 'l' not in skip:q((X0,Y0,Z0),(X0,Y0,Z1),(X0,Y1,Z1),(X0,Y1,Z0))
        if 't' not in skip:q((X0,Y1,Z1),(X1,Y1,Z1),(X1,Y1,Z0),(X0,Y1,Z0))
        if 'u' not in skip:q((X0,Y0,Z0),(X1,Y0,Z0),(X1,Y0,Z1),(X0,Y0,Z1))
    # a wall in the plane z, looking to +z, with square holes (x0,y0,x1,y1)
    def wall(s,mat,x0,y0,x1,y1,z=0,holes=(),col='#ffffff',off=(0,0),sub=None):
        xs=sorted({x0,x1,*[min(x1,max(x0,h[i])) for h in holes for i in(0,2)]});ys=sorted({y0,y1,*[min(y1,max(y0,h[i])) for h in holes for i in(1,3)]}); z0=SIZE.get(mat,1)
        for j in range(len(ys)-1):
            run=None
            for i in range(len(xs)):
                ok=i<len(xs)-1 and not any(h[0]<(xs[i]+xs[i+1])/2<h[2] and h[1]<(ys[j]+ys[j+1])/2<h[3] for h in holes)
                if ok and run is None: run=xs[i]
                if not ok and run is not None:
                    a,b=run,xs[i]; s.quad(mat,(a,ys[j],z),(b,ys[j],z),(b,ys[j+1],z),(a,ys[j+1],z),col,uv=(a/z0+off[0],ys[j]/z0+off[1],b/z0+off[0],ys[j+1]/z0+off[1]),sub=sub); run=None
    # half a ring of stone over a window; front, outside and inside faces
    def arch(s,mat,cx,cy,r0,r1,z0,z1,a0=0,a1=pi,n=12,col='#ffffff',ry=None,key=0):
        ry=ry or 1; A=np.linspace(a0,a1,n+1); T=lambda r,a,z:(cx+r*cos(a),cy+r*sin(a)*ry,z); z=SIZE.get(mat,1)
        for i in range(n):
            a,b=A[i],A[i+1]; l=(r1*(b-a))/z
            s.quad(mat,T(r1,a,z1),T(r1,b,z1),T(r0,b,z1),T(r0,a,z1),col,sub=9,uv=(i*l,0,(i+1)*l,(r1-r0)/z))
            s.quad(mat,T(r1,a,z0),T(r1,b,z0),T(r1,b,z1),T(r1,a,z1),col,sub=9); s.quad(mat,T(r0,b,z0),T(r0,a,z0),T(r0,a,z1),T(r0,b,z1),col,sub=9)
        if key: s.box(mat,cx,cy+r0*ry-.03,z1-.02,.34*key,(r1-r0)*1.25,.14,col,skip='b')
    # what fills the space between a square hole and an arch in it
    def spandrel(s,mat,cx,cy,r,top,z,n=10,col='#ffffff',ry=1,off=(0,0)):
        A=np.linspace(0,pi,n+1); q=SIZE.get(mat,1); P=[];U=[];F=[]
        for i,a in enumerate(A):
            for p in((cx+r*cos(a),cy+r*ry*sin(a)),(cx+r*cos(a),top)): P.append((p[0],p[1],z));U.append((p[0]/q+off[0],p[1]/q+off[1]))
        for i in range(n): k=2*i;F+=[(k,k+1,k+3),(k,k+3,k+2)]
        s.add(mat,P,[(0,0,1)]*len(P),U,F,col)
    # turned on a wheel: profile [(r,y)...]
    def lathe(s,mat,x,y,z,prof,n=12,col='#ffffff',sm=1,a0=0,a1=2*pi,uvs=1):
        pr=np.array(prof,float); A=np.linspace(a0,a1,n+1); P=[];N=[];U=[];F=[]; d=np.diff(pr,axis=0); nn=np.stack([d[:,1],-d[:,0]],1); nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
        ln=np.concatenate([[0],np.cumsum(np.linalg.norm(d,axis=1))])
        for k in range(len(pr)-1):
            o=len(P)
            for j in(0,1):
                r,h=pr[k+j]; m=nn[k]
                if sm:
                    k2=k-1 if j==0 else k+1
                    if 0<=k2<len(nn) and nn[k]@nn[k2]>.55: m=nn[k]+nn[k2]
                for i,a in enumerate(A): P.append((x+r*cos(a),y+h,z+r*sin(a)));N.append((m[0]*cos(a),m[1],m[0]*sin(a)));U.append((i/n*uvs,ln[k+j]*uvs))
            w=n+1
            for i in range(n): F+=[(o+i,o+w+i,o+w+i+1),(o+i,o+w+i+1,o+i+1)]
        N=np.array(N);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; s.add(mat,P,N,U,F,col)
    # a round bar along points
    def tube(s,mat,pts,r,n=6,col='#ffffff',cap=0):
        P0=np.array(pts,float); m=len(P0); T=np.gradient(P0,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9; P=[];N=[];U=[];F=[]; up=np.array([0,1,0.]) if abs(T[0][1])<.9 else np.array([1,0,0.]); r=np.broadcast_to(r,(m,))
        for i in range(m):
            b=np.cross(T[i],up);b/=np.linalg.norm(b)+1e-9;u=np.cross(b,T[i])
            for j in range(n+1): a=2*pi*j/n;d=b*cos(a)+u*sin(a);P.append(P0[i]+d*r[i]);N.append(d);U.append((j/n,i))
        w=n+1
        for i in range(m-1):
            for j in range(n): F+=[(i*w+j,i*w+j+1,i*w+w+j+1),(i*w+j,i*w+w+j+1,i*w+w+j)]
        s.add(mat,P,N,U,F,col)
    def bar(s,mat,a,b,w,h=None,col='#ffffff',up=(0,1,0)):
        a,b=np.asarray(a,float),np.asarray(b,float); d=b-a;l=np.linalg.norm(d);t=d/l;h=h or w; x=np.cross(up,t); q=np.linalg.norm(x); x=x/q if q>1e-6 else np.array([1,0,0.]); y=np.cross(t,x)
        with s.push(*a,ax=(x,y,t)): s.box(mat,0,-h/2,l/2,w,h,l,col,sub=9)
    def tri(s,mat,a,b,c,col='#ffffff',uv=None):
        a,b,c=[np.asarray(q,float) for q in(a,b,c)];n=np.cross(b-a,c-a);n/=np.linalg.norm(n)+1e-9;z=SIZE.get(mat,1);e=(b-a)/np.linalg.norm(b-a);f=np.cross(n,e)
        U=uv or [((p-a)@e/z,(p-a)@f/z) for p in(a,b,c)]; s.add(mat,[a,b,c],[n]*3,U,[(0,1,2)],col)
    # leaves and flowers: pictures on small cards. kind 1
    def card(s,x,y,z,w,h,ry,tilt,tile,col='#ffffff',nrm=None,roll=0):
        c,q=cos(ry),sin(ry); ex=np.array([c,0,-q]); ez=np.array([q,0,c]); ey=np.array([0,cos(tilt),0])+ez*sin(tilt); cr,sr=cos(roll),sin(roll); ex,ey=ex*cr+ey*sr,ey*cr-ex*sr
        o=np.array([x,y,z]); P=[o-ex*w/2-ey*h/2,o+ex*w/2-ey*h/2,o+ex*w/2+ey*h/2,o-ex*w/2+ey*h/2]; n=np.cross(ex,ey)
        tx,ty=tile%4/4,1-(tile//4+1)/4; e=.004; U=[(tx+e,ty+e),(tx+.25-e,ty+e),(tx+.25-e,ty+.25-e),(tx+e,ty+.25-e)]
        N=[n]*4 if nrm is None else [np.asarray(nrm)*.75+(p-o)*.5/max(w,h) for p in P]
        s.add('leaf',P,N,U,[(0,1,2),(0,2,3)],col,1,Q=np.repeat((o+np.asarray(nrm if nrm is not None else n)*.12)[None],4,0))
