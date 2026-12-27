# The grounds of the free-kick and penalty games: the same places, turned so that the best side stands behind the goal.
# There the goal line is z=0 and the kicker looks to -z:  x' = z,  z' = 16 - x.  On his own side the ground is cleared for long kicks.
import numpy as np, re, sys
OFF=16.
def load(ns,name,sub=(),cut=True,rect=(-31.,31.,-7.,62.,8),flat=False):
    s=open(f'/home/claude/world/tools/{name}.py').read()
    for a,b in sub: assert a in s,(name,a);s=s.replace(a,b)
    exec(compile(s,name,'exec'),ns); g=ns['g'];tp=lambda P:np.stack([P[:,2],P[:,1],OFF-P[:,0]],1);tn=lambda N:np.stack([N[:,2],N[:,1],-N[:,0]],1);keep=[]
    for p in g.p:
        p['P']=tp(p['P']);p['Q']=tp(p['Q']);p['N']=tn(p['N'])
        if cut:
            c=p['P'][p['F']].mean(1);m=(c[:,2]>33)&(np.abs(c[:,0])<30.4)&(c[:,2]<75)
            if p['m']=='leaf': m[:]=m.mean()>.4
            if m.any():
                if m.all(): continue
                F=p['F'][~m];u=np.unique(F);mp=np.zeros(len(p['P']),int);mp[u]=np.arange(len(u));p['F']=mp[F]
                for k in 'PQNUC': p[k]=p[k][u]
        keep.append(p)
    g.p[:]=keep; T=lambda q:(q[2],q[1],OFF-q[0]); out=lambda q:not(cut and q[2]>33 and abs(q[0])<30.4)
    S=np.array(ns['SUN'],float);ns['SUN']=[S[2],S[1],-S[0]];M=ns['marks'];L=ns['LIGHTS'];L[:]=[(*T(l),*l[3:]) for l in L];L[:]=[l for l in L if out(l)]
    r=lambda q:[round(float(v),2) for v in q]
    if 'seats' in M: M['seats']=[r([*T(q),q[3]+np.pi/2]) for q in M['seats'] if out(T(q))]
    for k in('glow','lights'):
        if k in M: M[k]=[r(T(q))+list(q[3:]) for q in M[k] if out(T(q))]
    if 'beam' in M: M['beam']=[r(T(q))+r(T(q[3:6]))+list(q[6:]) for q in M['beam'] if out(T(q))]
    if 'rail' in M: M['rail']=[r(T(q)) for q in M['rail']]
    if 'sea' in M:
        s=M['sea'];d=np.array(s['d']).reshape(s['h'],s['w']);M['sea']=dict(s,x0=s['z0'],z0=OFF-(s['x0']+(s['w']-1)*s['s']),w=s['h'],h=s['w'],d=[float(v) if isinstance(s['d'][0],float) else int(v) for v in d[:,::-1].T.ravel()])
    M['mid']=[0,16]; ns['SUNRECT']=rect; t0=ns['top'];zero=(not flat);ns['top']=(lambda x,z:np.zeros_like(x)) if zero else (lambda x,z:np.zeros_like(x)+30)
