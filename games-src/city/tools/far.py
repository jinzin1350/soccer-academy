# Hills, houses on them, and what stands far away
import random; from central import *; from kit import ss
r=random.Random(21); rs=np.random.RandomState(4); K=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in K)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float); e=np.maximum(np.maximum(x-42,0),np.maximum(-84-x,0)); n=np.maximum(-134-z,0); d=np.hypot(e,n*.8); so=ss(60,190,z)
    b=5*ss(0,8,d)+ (np.minimum(d,170)*.23+np.clip(d-170,0,300)*.05); b=b*(1+.34*fn(x,z))+3*fn(x*2,z*2)*ss(10,60,d); riv=ss(26,60,abs(x+43.5+ (np.maximum(-z-150,0)*.35)+14*np.sin(np.minimum(0,z+130)/60))); b=b*riv-7*(1-riv); return np.where(z>66,b*(1-so)-8*so*0-6*so,b)
def patch(x0,x1,z0,z1,st,mat='forest'):
    xs=np.arange(x0,x1+.1,st);zs=np.arange(z0,z1+.1,st);X,Z=np.meshgrid(xs,zs); Y=hh(X,Z)
    if st<=9: Y=Y+1.6*np.sin(X*1.7+Z*.9)*np.sin(Z*1.3-X*.6)*ss(6,24,np.hypot(np.maximum(np.maximum(X-42,0),-84-X),np.maximum(-134-Z,0)))
    else: Y=Y-14*ss(0,60,np.minimum(np.minimum(X+198,198-X),np.minimum(Z+296,232-Z))+30)-1.5
    n,m=X.shape; e=1.5; N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3); P=np.stack([X,Y,Z],-1).reshape(-1,3); i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel(); F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)])
    ce=P[F].mean(1); core=(ce[:,0]>-80)&(ce[:,0]<40)&(ce[:,2]>-132)&(ce[:,2]<70); F=F[~core&(P[F][:,:,1].max(1)>-5.9)]; use=np.unique(F); mp=np.full(len(P),-1); mp[use]=np.arange(len(use)); k=ss(6,40,P[:,1])[:,None]; c=lin(hexc('#c6d98a'))*(1-k)+lin(hexc('#ffffff'))*k; far=ss(200,520,np.hypot(P[:,0],P[:,2]))[:,None]; vn=np.array([.78+.42*(np.sin(p[0]*.031+p[2]*.017)*np.sin(p[2]*.043-p[0]*.011)*.5+.5) for p in P])[:,None]; c=c*vn; c=c*(1-far*.45)+lin(hexc('#b8d2e8'))*far*.45
    g.add(mat,P[use],N[use],(P[use][:,[0,2]]*[1,-1])/SIZE[mat],mp[F],c[use])
patch(-198,198,-296,232,9); patch(-880,880,-1080,440,44)
# snow mountains
rs=np.random.RandomState(8)
def rid(a,s): # ridges: folded waves
    v=0;am=1
    for k in range(6): f=s*2**k; v+=am*(1-np.abs(np.sin(a*f+rs2[k,0])*.6+np.sin(a*f*1.7+rs2[k,1])*.4)*1.5);am*=.5
    return v
rs2=rs.uniform(0,6.28,(6,2)); A=np.linspace(-pi*1.12,pi*.12,300);Rr=np.linspace(0,1,26); AA,RR=np.meshgrid(A,Rr); D0=640+520*RR
X=np.cos(AA)*D0;Z=np.sin(AA)*D0*1.05-60; env=(ss(0,.10,(AA+pi*1.12)/(pi*1.24))*ss(0,.10,(pi*.12-AA)/(pi*1.24)))**.7*np.sin(np.clip(RR*1.02,0,1)*pi)**.9; big=.62+.38*np.sin(AA*3.1+1.2)*np.sin(AA*1.3+.4); w1=rid(AA*5+RR*2.2,1.0);w2=rid(RR*7+AA*9,1.0); Y=env*(150+250*big*np.clip(.55+.33*w1,0,2))*(.80+.16*w2)-6
P=np.stack([X,Y,Z],-1);n,m=X.shape; gu=np.gradient(P,axis=1);gv=np.gradient(P,axis=0);N=np.cross(gu,gv);N/=np.linalg.norm(N,axis=-1,keepdims=True);N*=np.sign(N[...,1:2]+1e-9)
sn=ss(170,235,Y+34*w2-10)*ss(.30,.52,N[...,1]+.10); rock=np.stack([lin(hexc('#566b8a'))]*1)[0];gr=lin(hexc('#4f7d6c')); c=(gr*(1-ss(30,120,Y))[...,None]+rock*ss(30,120,Y)[...,None]); c=c*(1-sn[...,None])+lin(hexc('#dbe8f5'))*sn[...,None]
i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel(); F=np.concatenate([np.stack([i,i+1,i+m+1],1),np.stack([i,i+m+1,i+m],1)]); PP=P.reshape(-1,3); t=np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]]); F=F[:,::-1] if t[1]<0 else F
g.add('plain',PP,N.reshape(-1,3),np.zeros((len(PP),2)),F,c.reshape(-1,3))
def far_house(x,z,w,d,h,ry,c):
    y=float(hh(x,z))-1.2; 
    with g.push(x,y,z,ry):
        for k,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('wing',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),c,uv=(0,0,round(a/3)/4,round(h/3)/4),sub=99)
        o=.5; g.quad('roof',(-w/2-o,h,d/2+o),(w/2+o,h,d/2+o),(w/2-d*.3,h+d*.28,0),(-w/2+d*.3,h+d*.28,0),sub=99);g.quad('roof',(w/2+o,h,-d/2-o),(-w/2-o,h,-d/2-o),(-w/2+d*.3,h+d*.28,0),(w/2-d*.3,h+d*.28,0),sub=99);g.quad('roof',(w/2+o,h,d/2+o),(w/2+o,h,-d/2-o),(w/2-d*.3,h+d*.28,0),(w/2-d*.3,h+d*.28,0),sub=99);g.quad('roof',(-w/2-o,h,-d/2-o),(-w/2-o,h,d/2+o),(-w/2+d*.3,h+d*.28,0),(-w/2+d*.3,h+d*.28,0),sub=99)
used=[]; n=0
for _ in range(12000):
    x,z=r.uniform(-190,150),r.uniform(-290,90); 
    if -86<x<44 and z>-138: continue
    e=max(x-42,-84-x,0);nn=max(-134-z,0);D=math.hypot(e,nn); y=float(hh(x,z))
    if y<2 or D>115 or r.random()<D/140 or any((x-a)**2+(z-b)**2<125 for a,b in used): continue
    used.append((x,z)); w=r.uniform(7,12); far_house(x,z,w,r.uniform(6,8),r.choice([6,6,9]),r.uniform(-.5,.5)+(pi/2 if e>nn else 0),r.choice(['#f3dfb8','#f0cfa0','#f7ecd4','#e8b894','#f2d58e'])); n+=1
    if r.random()<.8: X,Z=x+r.uniform(-9,9),z+r.uniform(-9,9);leaftree(g,X,float(hh(X,Z))-.5,Z,r.uniform(7,10),1.5,3,r,26,shape='cypress')
    if n>=190: break
print('far houses',n)
for _ in range(330):
    s=r.choice([-1,1]);x=(42+r.uniform(1,70)) if s>0 else -84-r.uniform(0,60);z=r.uniform(-190,50)
    if z<-134: x=r.uniform(-20,110)
    if any((x-a)**2+(z-b)**2<30 for a,b in used): continue
    leaftree(g,x,float(hh(x,z))-.4,z,r.uniform(5,8),r.uniform(2,2.9),[0,1,10,2],r,26)
# the stadium and the tall tower on their hills: the next places to go
def stadium(X,Z,y):
    with g.push(X,y,Z,.5,1):
        n=32;A=np.linspace(0,2*pi,n+1);el=lambda a,k,h:(46*k*cos(a),h,34*k*sin(a))
        for i in range(n):
            a,b=A[i],A[i+1]; g.quad('plain',el(b,1,-8),el(a,1,-8),el(a,1.04,11),el(b,1.04,11),'#e9eef0',sub=99);g.quad('plain',el(a,1.02,11),el(a,.62,0),el(b,.62,0),el(b,1.02,11),'#2f7a55' if i%4 else '#e9eef0',sub=99);g.quad('plain',el(a,1.08,17+4*abs(sin(a))),el(a,.74,14+4*abs(sin(a))),el(b,.74,14+4*abs(sin(b))),el(b,1.08,17+4*abs(sin(b))),'#f7fafb',sub=99);g.quad('plain',el(b,1.08,17+4*abs(sin(b))),el(b,.74,14+4*abs(sin(b))),el(a,.74,14+4*abs(sin(a))),el(a,1.08,17+4*abs(sin(a))),'#dfe7ea',sub=99)
            if i%2==0: g.bar('plain',el(a,1.06,0),el(a,1.10,27),.8,col='#f7fafb')
        g.quad('grass',(-28,.3,20),(28,.3,20),(28,.3,-20),(-28,.3,-20),'#d8ffb0',sub=99)
x,z=95,-235; stadium(x,z,float(hh(x,z))+2)
def pagoda(X,Z,y):
    with g.push(X,y,Z):
        for i in range(9):
            w=17-i*1.25;h=i*7.2; 
            for k in range(4):
                with g.push(0,h,0,k*pi/2): g.quad('plain',(-w/2,0,w/2),(w/2,0,w/2),(w/2,5.4,w/2),(-w/2,5.4,w/2),'#a8432c',sub=99);[g.quad('plain',(-w/2+w*(j+.25)/4,1.2,w/2+.05),(-w/2+w*(j+.75)/4,1.2,w/2+.05),(-w/2+w*(j+.75)/4,4,w/2+.05),(-w/2+w*(j+.25)/4,4,w/2+.05),'#ffdf9a',sub=99) for j in range(4)];e=w/2+3;g.quad('plain',(-e,4.6,e),(e,4.6,e),(w/2-.6,7.4,w/2-.6),(-w/2+.6,7.4,w/2-.6),'#3d4c58',sub=99);g.quad('plain',(e,4.55,e),(-e,4.55,e),(-w/2,5,w/2),(w/2,5,w/2),'#5a3326',sub=99)
        g.lathe('metal',0,9*7.2-.2,0,[(4.2,0),(2,2.2),(.7,3),(.5,9),(.001,14)],8,'#caa04a')
x,z=-190,-250; pagoda(x,z,float(hh(x,z))-3)

def terr(x,z):
    e=np.where((z<=G1[1])&(z>=G1[0]),x1_,np.where((z<=G2[1])&(z>=G2[0]),x2_,12.)); return (x>=e)&(z<=26)&(z>=-77)
x1_,x2_=[q for q in fl if q['k']=='rampx'][0]['x1'],[q for q in fl if q['k']=='rampx'][1]['x1']
SUNRECT=(-31.,39.,-131.,67.,20)
def top(x,z): return np.where(terr(x,z),YT,H(z))
