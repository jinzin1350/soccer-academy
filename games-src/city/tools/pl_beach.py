# Crab Beach: sand, blue ribbons, palms, a house for the lifeguard and an island in the sea.
import stadlib; from stadlib import *
SUN=[-.42,.78,-.46];SUNC=[1.12,1.0,.82];SKY=[.55,.78,1.10];HOR=[.95,1.0,1.02];AMB=[.50,.50,.46];GND=[.62,.54,.38]
_f=open('/home/claude/world/tools/bay.py').read().split('\n');_i=[i for i,l in enumerate(_f) if l.startswith('def palm(')][0];_j=[i for i,l in enumerate(_f) if l.startswith('def urn(')][0]
Xs=lambda z:37.5+1.6*np.sin(np.asarray(z,float)*.06+.6)+.8*np.sin(np.asarray(z,float)*.17)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);d=x-Xs(z);sea_=-.02-np.clip(d+6,0,60)*.085-np.clip(d-20,0,200)*.05
    dune=.25*vnoise(x/5,z/5,3)*ss(21,27,np.maximum(np.abs(x),np.abs(z)-9.6))*ss(2,-8,d);land=ss(26,60,np.maximum(-x,np.abs(z)-10))*ss(0,-20,d)*(3.4+2.6*vnoise(x/17,z/17,5))+ss(60,200,np.hypot(np.minimum(x,0),z))*ss(20,-60,d)*(16+14*vnoise(x/60,z/60,6))
    return sea_*(d>-6)+dune+land
exec('\n'.join(_f[_i:_j]))
def terr(x0,x1,z0,z1,st,mat='sand',c='#ffe2ac',hole=1):
    X,Z=np.meshgrid(np.arange(x0,x1+.01,st),np.arange(z0,z1+.01,st));Y=hh(X,Z)-.012;n,m=X.shape;e=.5;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);k=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([k,k+m,k+m+1],1),np.stack([k,k+m+1,k+1],1)]);ce=P[F].mean(1);F=F[~((np.abs(ce[:,0])<TX)&(np.abs(ce[:,2])<TZ))] if hole else F
    wet=ss(-.12,-.55,P[:,1])[:,None];C_=lin(hexc(c))*(1-wet*.42);g.add(mat,P,N,P[:,[0,2]]*[1,-1]/SIZE[mat],F,C_,2)
terr(-44,64,-61.6,61.6,1.6) if 0 else None
# the pitch leaves a hole that fits the squares of the grid
def terr2():
    xs=np.unique(np.concatenate([np.linspace(-46,-TX,17),np.linspace(-TX,TX,2),np.linspace(TX,66,30)]));zs=np.unique(np.concatenate([np.linspace(-66,-TZ,22),np.linspace(-TZ,TZ,34),np.linspace(TZ,66,22)]))
    X,Z=np.meshgrid(xs,zs);Y=hh(X,Z);Y=np.where((np.abs(X)<=TX+.01)&(np.abs(Z)<=TZ+.01),0,Y)-.012;n,m=X.shape;e=.5;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);k=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([k,k+m,k+m+1],1),np.stack([k,k+m+1,k+1],1)]);ce=P[F].mean(1);F=F[~((np.abs(ce[:,0])<TX)&(np.abs(ce[:,2])<TZ))];wet=ss(-.25,-.6,P[:,1])[:,None];g.add('sand',P,N,P[:,[0,2]]*[1,-1]/SIZE['sand'],F,lin(hexc('#ffe6b4'))*(1-wet*.45),2)
terr2()
meshland(hh,-330,40,-330,330,8.,lambda x,z:(x>-42)&(np.abs(z)<62)|(x>30),lambda P,N:lin(hexc('#ffffff'))*np.array([1.4,1.6,.8]),far=(200,460,'#cfe4ea'))
WY=-.52;s_=3.;gx=np.arange(28,400,s_ if 0 else 3.)[:92];gz=np.arange(-165,166,3.)[:110];X,Z=np.meshgrid(gx,gz);marks['sea']=dict(x0=28.,z0=-165.,s=3.,w=len(gx),h=len(gz),y=WY,d=[int(v) for v in np.round((WY-hh(X,Z)).clip(-.6,9)*20).ravel()])
BM='#d8b070'
def bam(a,b,w=.10): g.tube('plain',[a,b],w,7,BM);[g.tube('plain',[np.array(a,float)+(np.array(b,float)-np.array(a,float))*t,np.array(a,float)+(np.array(b,float)-np.array(a,float))*(t+.012)],w*1.16,7,'#b88a4c') for t in np.linspace(.12,.88,max(2,int(np.linalg.norm(np.subtract(b,a))/.7)))]
def bambar(x,z,ry,L=11.,rows=3):   # a stand of bamboo with a roof of straw and cushions
    W=frame(x,z,ry);D=rows*.95+.5
    with g.push(x,0,z,ry):
        bx('cstone',0,-.4,-D/2+.1,L+.7,.85,D+.7,'#e8dcc4',skip='u',sub=.8)
        for i in range(rows):
            y=.45+i*.45;zc=-.45-i*.95;[bam((-L/2+.1,y+.02+.0,zc+.46-k*.19),(L/2-.1,y+.02,zc+.46-k*.19),.085) for k in range(5)];g.quad('plain',(-L/2+.1,y-.42,zc+.5),(L/2-.1,y-.42,zc+.5),(L/2-.1,y+.05,zc+.5),(-L/2+.1,y+.05,zc+.5),'#b88a4c',sub=1.2)
            for k in range(int(L/1.25)):
                a=-L/2+.85+k*1.25;c=['#e8502e','#1f9ab0','#ffc23a','#f4f0e6'][(k+i)%4];bx('plain',a,y+.10,zc-.02,1.1,.16,.66,c,sub=1.);[bx('plain',a+t*.33,y+.262,zc-.02,.12,.004,.66,'#fff6dc',sub=9) for t in(-1,0,1)];bx('plain',a,y+.24,zc-.36,1.05,.46,.15,['#1f9ab0','#ffc23a','#e8502e','#ff7a3a'][(k*2+i)%4],sub=1.)
                r.random()<.72 and seat(W,a,y+.22,zc-.05,ry)
        H=3.5
        for a in np.linspace(-L/2,L/2,4): bam((a,.3,.15),(a,H,.15),.12);bam((a,.3,-D+.1),(a,H+.1,-D+.1),.12);[bam((a,H-.9,.15),(a+s*.7,H-.05,.15),.06) for s in(-1,1)]
        for q in(.15,-D+.1): bam((-L/2-.5,H,q),(L/2+.5,H,q),.10)
        for s in(1,-1):   # straw in three layers
            for k in range(4): v0=k/4;v1=(k+1)/4+.05;zz=lambda v:(1.0-(D/2+.95)*v) if s>0 else (-D-.9+(D/2+.95)*v);yy=lambda v:H-.28+1.75*v+.05*(4-k)*.4;q=[(-L/2-.9,yy(v0)+.08,zz(v0)),(L/2+.9,yy(v0)+.08,zz(v0)),(L/2+.9,yy(v1),zz(v1)),(-L/2-.9,yy(v1),zz(v1))];g.quad('bark',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#ffe0a0',sub=1.);g.quad('bark',*([q[1],q[0],q[3],q[2]] if s>0 else q),'#c8a060',sub=1.4)
        for i in range(int(L*4.4)): a=-L/2-.8+i*(L+1.6)/int(L*4.4);[g.card(a,H-.36,zq,.5,.62,0 if zq>0 else pi,.12,12,'#e0c070',nrm=(0,.6,.8 if zq>0 else -.8)) for zq in(1.02,-D-.92)]
        for i in range(7): a=-L/2+.6+i*(L-1.2)/6;bush(g,a,H+.75+r.uniform(-.2,.5),.35-r.random()*.6,.75,.36,.45,[4,4,5],20,r,(.4,.66))
for x,z,ry,L in((25.6,-13,-pi/2,13),(-11.5,35.0,pi,12),(11.8,-35.2,0,11)): bambar(x,z,ry,L)
def guard(x,z,ry):
    WH='#fbf6ea';y=2.9
    with g.push(x,float(hh(x,z)),z,ry):
        for a in(-1.35,1.35):
            for b in(-1.35,1.35): bx('plain',a,-.6,b,.24,y+.6,.24,WH,sub=1.)
        for a,b in(((-1.35,.3,1.35),(1.35,2.5,1.35)),((1.35,.3,1.35),(-1.35,2.5,1.35)),((-1.35,.3,-1.35),(-1.35,2.5,1.35)),((1.35,.3,1.35),(1.35,2.5,-1.35))): g.bar('plain',a,b,.12,.14,WH)
        bx('lap',0,y,.0,4.3,.18,4.3,'#ffffff',sub=1.);[bx('lap',s*1.35,y+.18,.0,.12,2.5,2.7,'#ff7a5a',sub=1.) for s in(-1,1)];bx('lap',0,y+.18,-1.35,2.7,2.5,.12,'#ff7a5a',sub=1.);g.wall('lap',-1.35,y+.18,1.35,y+2.68,1.41,[(-1.0,y+1.05,-.1,y+2.2),(.2,y+.18,1.05,y+2.2)],'#ff7a5a',sub=1.);g.quad('window',(-1.0,y+1.05,1.36),(-.1,y+1.05,1.36),(-.1,y+2.2,1.36),(-1.0,y+2.2,1.36),uv=(0,0,1,1));g.quad('plain',(.2,y+.18,1.34),(1.05,y+.18,1.34),(1.05,y+2.2,1.34),(.2,y+2.2,1.34),'#2f8fb0')
        [bx('plain',a,y+.18,b,.16,2.5,.16,WH,sub=1.) for a in(-1.38,1.38) for b in(-1.38,1.42)];[bx('plain',(q0+q1)/2,yy,1.46,q1-q0+.14,.09,.08,WH,sub=9) for q0,q1,yy in((-1.,-.1,y+1.0),(-1.,-.1,y+2.2),(.2,1.05,y+2.2))]
        for s in range(4): t=[(-2.1,y+2.6,2.1),(2.1,y+2.6,2.1),(0,y+3.9,0)];g.push(0,0,0,s*pi/2);g.tri('roof',*t,'#5ac8f0');g.quad('plain',(2.1,y+2.55,2.1),(-2.1,y+2.55,2.1),(-1.3,y+2.6,1.3),(1.3,y+2.6,1.3),WH);g.pop()
        g.lathe('plain',0,y+3.8,0,[(.05,0),(.05,.2),(.2,.32),(.2,.5),(.001,.68)],12,WH)
        for s,(a,b) in enumerate((((-2.05,2.05),(2.05,2.05)),((2.05,2.05),(2.05,-2.05)),((-2.05,-2.05),(-2.05,2.05)))):
            A,B_=np.array([a[0],y+.18,a[1]]),np.array([b[0],y+.18,b[1]]);g.bar('plain',A+[0,.95,0],B_+[0,.95,0],.09,.09,WH);n=3
            for i in range(n+1): p=A+(B_-A)*i/n;bx('plain',p[0],y+.18,p[2],.10,.98,.10,WH,sub=9)
            for i in range(n): p,q=A+(B_-A)*i/n,A+(B_-A)*(i+1)/n;g.bar('plain',p+[0,.05,0],q+[0,.92,0],.06,.06,WH);g.bar('plain',q+[0,.05,0],p+[0,.92,0],.06,.06,WH)
        for i in range(11): bx('wood',2.5+i*.30,y-.10-i*.28,-1.5,.3,.07,1.,'#e8c898',sub=9)
        [g.bar('plain',(2.3,y+.05,-1.5+s*.52),(5.7,-.2,-1.5+s*.52),.09,.24,WH) for s in(-1,1)]
        for i in range(12): a=r.uniform(0,6.28);g.lathe('cstone',cos(a)*2.4,-.4,sin(a)*2.4,[(.6,0),(.55,.4),(.3,.75),(.001,.8)],7,'#e8dcc4')
guard(27.5,14.5,-pi/2)
for x,z,h,ln in((30.5,-24,8.5,2.6),(33,-21.5,6.5,.3),(27,-3.2,8.8,2.9),(29.6,-1.2,6.4,.6),(26,26.5,9,3.4),(31,29,7,.8),(-3,35.6,8.2,-1.9),(3,38,9.5,-1.2),(18,37,8.8,-2.2),(-23,37,9.4,-1.),(-37,20,8.6,.4),(-41,-3,9.6,-.3),(-37,-20,8.,.2),(-22,-37,9.2,1.),(-2,-37.5,8.4,1.5),(3,-41,9.8,1.2),(22,-38,8.8,2.2),(-39,9,10,0),(-36,-14,9,.5),(-33,30,9.5,-.5),(-38,-30,9,.4)): palm(x,z,h,lean=ln,coll=0)
def umb(x,z,c):
    y=float(hh(x,z))
    with g.push(x,y,z,r.uniform(0,3),1,): 
        g.tube('plain',[(0,-.3,0),(.15,2.35,0)],.035,6,'#fbf6ea');n=8
        for i in range(n): a0,a1=2*pi*i/n,2*pi*(i+1)/n;q=[(.15+1.5*cos(a1),1.85,1.5*sin(a1)),(.15+1.5*cos(a0),1.85,1.5*sin(a0)),(.15,2.45,0)];g.tri('plain',*q,c if i%2 else '#fff8ec');g.tri('plain',*q[::-1],c if i%2 else '#fff8ec')
        bx('plain',-.9,.03,.3,.8,.05,1.8,c,sub=2);bx('plain',.3,.03,1.2,.8,.05,1.8,'#ffc23a',sub=2)
for x,z,c in((31.5,-8.4,'#e8402a'),(33,-5,'#2f7fd0'),(33.4,4.6,'#ffc23a'),(31.6,8.6,'#1fa39a'),(33,22,'#e8402a'),(32.5,-29,'#2f7fd0'),(33.5,35,'#1fa39a'),(24,41,'#ff7a3a'),(-14,41,'#2f7fd0')): umb(x,z,c)
def shack(x,z,ry,c):
    y=float(hh(x,z))-.05
    with g.push(x,y,z,ry):
        bx('lap',0,0,-1.4,4.,2.6,2.8,c,skip='u',sub=1.);g.quad('inside',(-1.6,1.0,.02),(1.6,1.0,.02),(1.6,2.3,.02),(-1.6,2.3,.02),'#ffffff',uv=(0,.2,1,.8));bx('wood',0,.92,.2,3.8,.09,.6,'#e8c898',sub=1.)
        n=9
        for i in range(n): a=-2.1+4.2*i/n;q=[(a,2.35,1.25),(a+4.2/n,2.35,1.25),(a+4.2/n,2.95,-.05),(a,2.95,-.05)];g.quad('plain',*q,'#e8402a' if i%2 else '#fff8ec',sub=1.);g.quad('plain',q[1],q[0],q[3],q[2],'#fff0e0',sub=2)
        for s in(-1,1): q=[(-2.3,2.55,.25 if s>0 else -3.05),(2.3,2.55,.25 if s>0 else -3.05),(2.3,3.7,-1.4),(-2.3,3.7,-1.4)];g.quad('bark',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#ffe0a0',sub=1.)
        for i,k in enumerate(('#1fa39a','#ffc23a','#e8502e')): a=2.6+i*.55;g.lathe('plain',a,0,-.2,[(.001,0),(.2,.3),(.27,1.1),(.2,1.9),(.001,2.35)],10,k)
shack(-13+.5,-37.5,0,'#5ac0c8');shack(12,38.,pi,'#ffb03a');shack(-29.5,10,pi/2,'#ff8a6a');shack(-29.,-10,pi/2,'#7ac8e8')
for i in range(150):
    s=r.random();x,z=(r.uniform(-44,-24),r.uniform(-60,60)) if s<.5 else (r.uniform(-30,34),r.choice([-1,1])*r.uniform(37,60));y=float(hh(x,z));k=r.random()
    if k<.45: [g.card(x+r.uniform(-.3,.3),y+.42,z+r.uniform(-.3,.3),1.1,1.0,q,0,12,'#e8f0b0',nrm=(0,1,0)) for q in(0,1.1,2.2)]
    elif k<.7: agave(x,y,z,r.uniform(.9,1.6))
    else: bush(g,x,y+.45,z,.9,.6,.9,r.choice([[4,4,5],[2,10],[9,2],[2,3]]),26,r,(.5,.8))
# ropes between white posts instead of boards
for a,b in zip([(-21.4,-31),(21.4,-31),(21.4,31),(-21.4,31)],[(21.4,-31),(21.4,31),(-21.4,31),(-21.4,-31)]):
    a,b=np.array([a[0],0,a[1]],float),np.array([b[0],0,b[1]],float);n=round(np.linalg.norm(b-a)/3.6)
    for i in range(n): p,q=a+(b-a)*i/n,a+(b-a)*(i+1)/n;g.lathe('wood',p[0],-.3,p[2],[(.11,0),(.10,1.15),(.001,1.22)],8,'#e0b880');g.tube('plain',[p+(q-p)*t+[0,.78-.22*4*t*(1-t),0] for t in np.linspace(0,1,6)],.028,5,'#2f6fd8')
# the island
def isl(cx_,cz_,R,H_,seed):
    n,m=46,16;A,Rr=np.meshgrid(np.linspace(0,2*pi,n+1),np.linspace(0,1,m+1));k=1+.18*np.sin(3*A+seed)+.10*np.sin(7*A+seed*2);X=cx_+np.cos(A)*Rr*R*k;Z=cz_+np.sin(A)*Rr*R*k*1.3;Y=WY-1.5+(H_+1.5)*(1-ss(.0,1.,Rr))**.7*(1+.25*np.sin(X*.3)*np.cos(Z*.23))+ss(1,.9,Rr)*2.;P=np.stack([X,Y,Z],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N/=np.linalg.norm(N,axis=-1,keepdims=True)+1e-9;N*=np.sign(N[...,1:2]+1e-9);w=n+1;i=(np.arange(m)[:,None]*w+np.arange(n)).ravel();F=np.concatenate([np.stack([i,i+w,i+w+1],1),np.stack([i,i+w+1,i+1],1)]);PP=P.reshape(-1,3);t=np.cross(PP[F[60][1]]-PP[F[60][0]],PP[F[60][2]]-PP[F[60][0]]);F=F if t[1]>0 else F[:,::-1];g.add('cstone',PP,N.reshape(-1,3),np.stack([X/5,Y/5+Z/5],-1).reshape(-1,2),F,'#e0c8a4')
    for q in range(150):
        a,rr=r.uniform(0,2*pi),r.random()**.6*.66;x,z=cx_+cos(a)*rr*R,cz_+sin(a)*rr*R*1.3;y=WY+(H_)*(1-ss(0,1,rr))**.7+1.;w=r.uniform(5,9);[g.card(x,y+w*.3,z,w,w*.8,b,0,r.choice([0,1,2]),'#f0ffd0',nrm=(-.3,1,-.2)) for b in(-pi/2,-pi/2+.8)]
isl(168,-22,30,17,1.);isl(215,58,20,11,2.5);isl(235,-110,34,20,4.)
marks.update(seats=seats,farat=86);LIGHTS=lights
SUNRECT=(-31.,37.,-37.,38.,12)
def top(x,z): return np.zeros_like(x)
