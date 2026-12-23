# Hair made the way film and console games make it: many thin ribbons of strands, rooted on the scalp and combed.
import numpy as np
C=np.array([0,1.452,-.008]); E=np.array([.113,.118,.124]); nz=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def st(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def dirs(n): i=np.arange(n)+.5; ph=np.arccos(1-2*i/n); th=np.pi*(1+5**.5)*i; return np.stack([np.cos(th)*np.sin(ph),np.cos(ph),np.sin(th)*np.sin(ph)],-1)
def lim(z,front=1.500,side=1.44,back=1.350): return side+(front-side)*st(.03,.095,z) if z>0 else back+(side-back)*st(-.10,0,z)
class Cards:
    def __init__(s,seed=3): s.r=np.random.default_rng(seed); s.P=[];s.N=[];s.T=[];s.C=[];s.n=0
    def add(s,path,w,nor,taper=.45,kind=0):   # path: k x 3, w: half width, nor: k x 3 shading normals
        k=len(path); d=nz(np.gradient(path,axis=0)); side=nz(np.cross(d,nor)); t=np.linspace(0,1,k); ww=w*(1-(1-taper)*t**1.6)*(0.75+.25*np.minimum(1,t*4)); b=s.n; q=s.r.random()
        for j in range(3):   # three points across, bowed, so a ribbon has body
            u=j-1; s.P.append(path+side*(ww*u)[:,None]-nor*(abs(u)*ww*.38)[:,None]); s.N.append(nz(nor+side*u*.55)); s.C.append(np.stack([np.full(k,j*.5),t,np.full(k,q+2*kind)],1))
        for j in range(2):
            for i in range(k-1): a=b+j*k+i; c=a+k; s.T+=[[a,a+1,c],[c,a+1,c+1]]
        s.n+=3*k
    def out(s): return np.concatenate(s.P),np.concatenate(s.N),np.array(s.T),np.concatenate(s.C)
def comb(c,n,flow,length,width,lift=.35,fall=.0,k=5,where=lambda p,u:True,front=1.500,jit=.18,shell=1.012,hug=.75,taper=.45,line=(1.44,1.350),slick=None,off=.055):
    for u in dirs(n):
        p=C+u*E*shell
        if p[1]<lim(p[2],front,*line)+.002 or not where(p,u): continue
        L=length(p,u)*(1+.22*(c.r.random()-.5)*2)
        if L<.006: continue
        f0=nz(np.asarray(flow(p,u),float)+c.r.normal(size=3)*jit); un=nz(u/E); f0=nz(f0-un*(f0@un)*(1-lift)+un*lift*.6); path=[p-un*.003]; d=f0; h=L/(k-1)
        for i in range(k-1):
            q=path[-1]+d*h; o=nz((q-C)/E**2); r=np.linalg.norm((q-C)/E); 
            lo=shell+(slick or off*min(1,(i+1)/2)); 
            if r<lo or slick: q=C+(q-C)*(lo/r)          # never into the skull
            path.append(q)
            if slick: f=np.asarray(flow(q,(q-C)/E),float); d=nz(f-o*(f@o)+1e-6)
            else: d=nz(d-o*max(0,d@o)*hug*.35+np.array([0,-fall,0]))
        path=np.array(path); nor=nz((path-C)/E**2*1.0+0*path); c.add(path,width*(.8+.4*c.r.random()),nor,taper)
def side_len(top,sides): return lambda p,u: sides+(top-sides)*st(.10,.55,u[1])
def crop(c):     # Kian: textured crop, longer on top, swept forward and up
    fl=lambda p,u:np.array([.30+.5*u[0],.10+.75*st(.0,.8,u[2]),.75-.5*st(.3,.9,u[2])]) if u[1]>.25 else np.array([.0,-.85,-.35 if u[2]<.2 else .1])
    comb(c,560,fl,side_len(.070,.034),.0090,.32,.05,front=1.499); comb(c,250,fl,side_len(.066,.030),.0068,.62,.02,where=lambda p,u:u[1]>.32,jit=.26,front=1.501)
def swept(c):    # Mika: long on top, brushed to one side, tight sides
    fl=lambda p,u:np.array([.95,.30*st(-.2,.9,u[2]),.25]) if u[1]>.30 else np.array([.0,-.9,-.25])
    comb(c,560,fl,side_len(.092,.028),.0092,.36,.10,front=1.499,off=.09); comb(c,260,fl,side_len(.090,.02),.0072,.62,.09,where=lambda p,u:u[1]>.40,jit=.18,front=1.501,off=.13)
def mop(c):      # heavy fringe
    cr=nz(np.array([.10,.95,-.30]))
    def fl(p,u): g=u-cr; return nz(g)+np.array([.12,-.25,0])
    comb(c,520,fl,lambda p,u:.070 if p[2]<0 else min(.070,max(.02,(p[1]-1.462)*1.25)),.0090,.15,.22,front=1.500); comb(c,240,fl,lambda p,u:.055 if p[2]<0 else min(.055,max(.018,(p[1]-1.466)*1.2)),.0070,.32,.22,jit=.25,front=1.505)
def tail(c):     # Ruby: combed back into a full ponytail
    k=C+np.array([0,.088,-.118])
    def fl(p,u): return nz(k-p)
    comb(c,560,fl,lambda p,u:max(.03,min(.085,np.linalg.norm(k-p)*.75)),.0095,.0,0,k=6,front=1.500,jit=.04,shell=1.035,taper=.8,line=(1.435,1.352),slick=.022)
    P=np.array([[0,1.520,-.112],[0,1.560,-.160],[0,1.535,-.215],[0,1.45,-.243],[0,1.35,-.240],[0,1.25,-.215]]); R=np.array([.014,.030,.042,.044,.034,.016]); tt=np.linspace(0,1,9); X=np.array([np.interp(tt*5,range(6),P[:,j]) for j in range(3)]).T; rr=np.interp(tt*5,range(6),R)
    for lay,n in ((1,64),(.72,40),(1.12,26)):
        for i in range(n):
            a=2*np.pi*(i+c.r.random()*.6)/n; o=np.stack([np.cos(a)*rr*lay,np.sin(a)*rr*lay*.45,np.sin(a)*rr*lay*.85],1); wv=.006*np.sin(tt*9+a*3)[:,None]*np.array([1,0,.4]); path=X+o+wv; m=int(round(9*(.80+.2*c.r.random()))); path=path[:max(6,m)]
            c.add(path,.0125,nz(o[:len(path)]+np.array([0,.01,-.004])),.35)
    for s in (1,-1):
        for i in range(7): j=c.r.normal(size=3)*.0035; c.add(np.array([[.026*s,1.535,.098],[.060*s,1.518,.104],[.088*s,1.485,.092],[.102*s,1.445,.074],[.106*s,1.405,.062],[.100*s,1.375,.056]])+j,.0058,nz(np.array([[.2*s,.6,.8]]*2+[[.7*s,.2,.7]]*4)),.25)
def fuzz(c,cent,rad,n,L,w,keep):   # curls: short springs standing off a rounded mass
    for u in dirs(n):
        p=cent+u*rad
        if not keep(p,u): continue
        a=nz(np.cross(u,c.r.normal(size=3))); b=np.cross(u,a); l=L*(.7+.6*c.r.random()); t=np.linspace(0,1,5); turn=c.r.random()*6.28; k=4.6
        path=p-u*.006+u*(t*l)[:,None]+a*(np.cos(turn+t*k)*l*.30)[:,None]+b*(np.sin(turn+t*k)*l*.30)[:,None]; c.add(path,w,np.repeat(nz(u+.35*c.r.normal(size=3)*.6)[None],5,0),.55,1)
def curly(c): fuzz(c,C+np.array([0,.004,-.004]),np.array([.137,.146,.146]),700,.030,.0078,lambda p,u:p[1]>lim(p[2],1.496,1.425,1.345)+.002)
def flat(c): fuzz(c,np.array([0,1.522,-.012]),np.array([.111,.090,.117]),600,.019,.0066,lambda p,u:p[1]>1.503)
def puffs(c):
    fl=lambda p,u:nz(np.array([.098*np.sign(p[0]),1.560,-.030])-p); comb(c,460,fl,lambda p,u:min(.07,np.linalg.norm(np.array([.098*np.sign(p[0]),1.560,-.030])-p)*.6),.0085,.0,0,k=5,front=1.499,jit=.04,shell=1.03,taper=.8,slick=.022,where=lambda p,u:abs(p[0])>.005)
    for s in (1,-1): fuzz(c,np.array([.098*s,1.566,-.030]),np.array([.060,.060,.060]),230,.022,.0068,lambda p,u:True)
STY=dict(short=crop,side=swept,mop=mop,tail=tail,curly=curly,flat=flat,puffs=puffs)
def cards(name): c=Cards(); STY[name](c); return c.out()
if __name__=='__main__':
    for n in STY: v,nn,t,c=cards(n); print(n,len(v),len(t),'visible tris')
