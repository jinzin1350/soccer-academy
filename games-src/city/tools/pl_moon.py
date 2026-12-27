# The Moon: grey dust, craters, a dome of glass with a stand in it, a rocket that waits, stones and the black sky.
import stadlib; from stadlib import *
SUN=[-.50,.52,-.62];SUNC=[1.25,1.22,1.18];SKY=[.020,.022,.035];HOR=[.03,.03,.04];AMB=[.13,.13,.15];GND=[.20,.20,.22];LIGHTS=lights
q=random.Random(5);CR=[(q.uniform(-1,1)*230,q.uniform(-1,1)*230,q.uniform(5,17)) for _ in range(150)];CR=[c for c in CR if math.hypot(c[0],c[1])>62 or (abs(c[0])>34+c[2] or abs(c[1])>42+c[2])];CR+=[(30,-3,3.2),(28.5,33,3.6),(-30,-6,4.5),(-27,25,3.),(-6,41,4.2),(12,-40,3.6),(43,6,6.),(-14,-46,6)]
MO=np.array([.60,.79,1.22])*.34
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);e=ss(21.5,30,np.maximum(np.abs(x),np.abs(z)-9.6));y=e*(.35*vnoise(x/6,z/6,3)+.9*vnoise(x/21,z/21,4))+ss(70,300,np.hypot(x,z))*(10+16*vnoise(x/70,z/70,6))
    for a,b,R in CR: d=np.hypot(x-a,z-b)/R;y=y+np.where(d<1.9,(np.where(d<1,(d*d-1)*.22*R+.09*R,.09*R*np.exp(-(d-1)*3.2))),0)*(e if R<5 else 1)
    return y
def terr(xs,zs,hole):
    X,Z=np.meshgrid(xs,zs);Y=hh(X,Z)-.012;n,m=X.shape;e=.4;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);P=np.stack([X,Y,Z],-1).reshape(-1,3);k=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([k,k+m,k+m+1],1),np.stack([k,k+m+1,k+1],1)]);ce=P[F].mean(1);F=F[~hole(ce)];g.add('sand',P,N,P[:,[0,2]]*[1,-1]/SIZE['sand'],F,MO*(.92+.16*vnoise(P[:,0]/9,P[:,2]/9,7))[:,None],2)
xs=np.unique(np.concatenate([np.linspace(-60,-TX,40),np.linspace(-TX,TX,20),np.linspace(TX,60,40)]));zs=np.unique(np.concatenate([np.linspace(-70,-TZ,40),np.linspace(-TZ,TZ,44),np.linspace(TZ,70,40)]));terr(xs,zs,lambda c:(np.abs(c[:,0])<TX)&(np.abs(c[:,2])<TZ))
meshland(hh,-330,330,-330,330,6.,lambda x,z:(np.abs(x)<57)&(np.abs(z)<67),lambda P,N:MO*np.ones((len(P),1)),far=(900,1200,'#6a7890'),mat='sand')
def rock(x,z,s,seed):
    y=float(hh(x,z))-.18*s;q=random.Random(seed);n,m=11,7;ph=[q.uniform(0,6.28) for _ in range(6)];V=[]
    for j in range(m+1):
        for i in range(n+1): a=2*pi*(i%n)/n;e=-.5+(j/m)*(pi/2+.5);d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);k=1+.20*math.sin(3*a+ph[0])*cos(e)+.14*math.sin(5*a+ph[1]+e*3)+.12*math.sin(e*5+ph[2]);V.append(d*k*np.array([1.2,.8,1.])*s)
    V=np.array(V);w=n+1;F=[f for j in range(m) for i in range(n) for f in((j*w+i,(j+1)*w+i,(j+1)*w+i+1),(j*w+i,(j+1)*w+i+1,j*w+i+1))]
    with g.push(x,y,z,q.uniform(0,6.28)):
        for f in F:
            p=V[list(f)];nq=np.cross(p[1]-p[0],p[2]-p[0]);l=np.linalg.norm(nq)
            if l<1e-6: continue
            nq/=l;p,nq=(p,nq) if nq@p.mean(0)>0 else (p[::-1],-nq);ax=np.argmax(np.abs(nq));U=p[:,[2,1]] if ax==0 else (p[:,[0,2]] if ax==1 else p[:,[0,1]]);g.add('rough' if 0 else 'conc',p,nq*.6+p/np.linalg.norm(p,axis=1,keepdims=True)*.4,U/3+[q.random(),q.random()],[(0,1,2)],'#a8a9b4')
for x,z,s in((25.6,-19,1.3),(27.4,-17.6,.7),(25,9.6,.9),(27,27.5,1.7),(23.8,30.6,.8),(-25.6,12,1.2),(-27,-22,1.8),(-24.6,-24.6,.8),(6.5,35.6,1.1),(-13,36,1.5),(-15.4,34.6,.7),(17,-36.4,1.4),(-4,-36,1.),(-20,-37.5,1.7),(38,-3,2.2),(41,31,2.8),(-39,5,2.4)): rock(x,z,s,int(x*9+z))
for i in range(210):
    s=q.random();x,z=(q.choice([-1,1])*q.uniform(21.6,46),q.uniform(-52,52)) if s<.6 else (q.uniform(-24,24),q.choice([-1,1])*q.uniform(31.4,56));k=q.uniform(.06,.32);g.lathe('conc',x,float(hh(x,z))-.05,z,[(k,0),(k*.9,k*.5),(k*.4,k*.95),(.001,k)],6,'#a4a5b0')
# the dome with a stand in it
def dome(x,z,ry,R=12.5):
    W=frame(x,z,ry);y0=1.0
    with g.push(x,0,z,ry):
        g.lathe('conc',0,-1.,0,[(R+.5,0),(R+.5,y0+.7),(R+.1,y0+1.),(R-.6,y0+1.)],40,'#8a8c98');g.lathe('lamp',0,y0-.25,0,[(R+.52,0),(R+.52,.10)],40,'#c07830')
        cols=['#c8202c','#ffb020','#2456d8']
        for i in range(8):
            y=.7+i*.55;zc=5.6-i*1.05;L=2*math.sqrt(max(1,(R-1.4)**2-zc**2-0))*(.92 if i<6 else .8)
            if L<4: continue
            g.quad('conc',(-L/2,y,zc),(L/2,y,zc),(L/2,y,zc-1.05),(-L/2,y,zc-1.05),'#7a7c88',sub=1.4);g.quad('conc',(-L/2,y-.55,zc),(L/2,y-.55,zc),(L/2,y,zc),(-L/2,y,zc),'#686a78',sub=1.4)
            for s in(-1,1):
                a,b=(.5,L/2-.2);p,q_=(a,b) if s>0 else (-b,-a);k=round((q_-p)/.58);g.quad('seatw',(p,y+.04,zc-.46),(q_,y+.04,zc-.46),(q_,y+.52,zc-.68),(p,y+.52,zc-.68),cols[(2-i//3)%3],uv=(0,0,k/4,1),sub=1.2)
                for j in range(k): r.random()<.66 and seat(W,p+(j+.5)*(q_-p)/k,y+.42,zc-.48,ry)
        # ribs in triangles
        pt=lambda i,j:(lambda a,e:np.array([(R-.2)*cos(a)*cos(e),y0+(R-.2)*sin(e)*.92,(R-.2)*sin(a)*cos(e)]))(2*pi*(i+.5*(j%2))/18,pi/2*j/6)
        for j in range(6):
            for i in range(18):
                a,b,c,d=pt(i,j),pt(i+1,j),pt(i+(j%2),j+1),pt(i+(j%2)+1 if 0 else i-1+(j%2),j+1);g.bar('metal',a,b,.13,.13,'#cfd6e0');g.bar('metal',a,c,.11,.11,'#cfd6e0');g.bar('metal',a,d,.11,.11,'#cfd6e0')
                n0=a/np.linalg.norm(a);g.add('glass',[a,b,c],[a-[0,y0,0],b-[0,y0,0],c-[0,y0,0]],[(0,0)]*3,[(0,2,1)],'#ffffff') if (i%18)>=0 else None
        for i in range(5): a=-pi/2+(i-2)*.7;g.tube('lamp',[((R-1.)*cos(a)*cos(e),y0+(R-1.)*sin(e)*.92,(R-1.)*sin(a)*cos(e)) for e in np.linspace(.35,1.3,9)],.05,5,'#c07830')
        for a in(-5,0,5): lights.append((*W(a,7.,1.),5.5,3.9,2.4,14))
        lights.append((*W(0,1.5,R+2.5),2.4,1.7,1.,10))
dome(37.5,-15.5,-pi/2-.1);dome(-5,51,pi,13.)
# the rocket on its place
def rocket(x,z):
    y=float(hh(x,z));WH='#f0f2f6'
    with g.push(x,y,z,-pi/2):
        bx('conc',0,-1.5,0,12,3.6,12,'#8a8c98',sub=1.6);bx('plain',0,2.1,0,12.1,.12,12.1,'#e8a818',sub=3)
        for a,b in(((-6,6),(6,6)),((6,6),(6,-6)),((-6,-6),(-6,6))):
            A,B_=np.array([a[0],2.2,a[1]],float),np.array([b[0],2.2,b[1]],float);[g.bar('plain',A+[0,h,0],B_+[0,h,0],.07,.07,'#f2b020') for h in(.55,1.05)];[bx('plain',*(A+(B_-A)*i/6),.08,1.1,.08,'#f2b020',sub=9) for i in range(7)]
        for i in range(12): bx('metal',-3.4+i*.36 if 0 else 6.2+i*.34,2.0-i*.18,3.2,.32,.06,1.6,'#c8ccd4',sub=9)
        [g.bar('plain',(6.,2.1,3.2+s*.85),(10.3,-.15,3.2+s*.85),.10,.24,'#f2b020') for s in(-1,1)]
        g.lathe('plain',0,3.4,0,[(1.5,0),(1.9,.8),(2.0,2),(2.0,13),(1.86,15.4),(1.5,17.6),(.9,19.5),(.35,20.6),(.001,21)],28,WH);[g.lathe('plain',0,h,0,[(2.03,0),(2.03,.16)],28,'#8a94a4') for h in(6.6,11.8,15.6)];g.lathe('metal',0,2.3,0,[(1.3,0),(.8,1.2)],18,'#5a606c')
        for k in range(4):
            a=k*pi/2+pi/4
            with g.push(cos(a)*3.0,0,sin(a)*3.0): g.lathe('plain',0,3.0,0,[(.65,0),(.8,.4),(.8,5.2),(.5,6.8),(.001,7.8)],16,WH);g.lathe('metal',0,2.3,0,[(.6,0),(.4,.8)],12,'#5a606c')
        g.quad('plain',(-.5,14.6,1.93),(.5,14.6,1.93),(.5,15.5,1.83),(-.5,15.5,1.83),'#1c2430') if 0 else None
        for s in(-1,1):
            for t in(-1,1): g.bar('metal',(-4.2+s*.9,2.2,-3.4+t*.9),(-4.2+s*.9,20,-3.4+t*.9),.16,.16,'#5a6270')
        for i in range(9):
            h=2.4+i*2.;c=[(-5.1,-4.3),(-3.3,-4.3),(-3.3,-2.5),(-5.1,-2.5)]
            for (a,b),(c_,d) in zip(c,c[1:]+c[:1]): g.bar('metal',(a,h,b),(c_,h,d),.10,.10,'#5a6270');g.bar('metal',(a,h,b),(c_,h+2,d),.08,.08,'#5a6270')
            i%3==1 and g.bar('metal',(-3.3,h,-2.6),(-1.5,h,-1.2),.3,.3,'#8a94a4')
        for s in(-4.6,4.6): g.lathe('plain',s,2.2,3.8 if s>0 else 4.2,[(.9,0),(.9,1.8),(.6,2.3),(.001,2.5)],14,'#d8dce4')
        g.lathe('lamp',-4.2,20.2,-3.4,[(.001,0),(.2,.2),(.001,.45)],8,'#ff4030')
    for a,b in((4,5),(-5,5)): lights.append((x-7,y+3.,z+a,3.,2.6,2.2,14))
rocket(43,17.5)
# a car for the dust, and small lamps along the pitch
def rover(x,z,ry):
    with g.push(x,float(hh(x,z)),z,ry):
        bx('metal',0,.62,0,1.7,.25,3.,'#c8ccd4',sub=1.);bx('plain',0,.87,.9,1.5,.5,.7,'#f0f2f6',sub=1.);[bx('plain',s*.4,.87,-.2,.55,.18,.6,'#e8a818',sub=1.) for s in(-1,1)];[bx('plain',s*.4,1.05,-.5,.55,.6,.12,'#e8a818',sub=1.) for s in(-1,1)]
        for s in(-1,1):
            for t in(-1.1,1.1): 
                with g.push(s*1.05,.42,t,0,1,ax=((0,1,0),(-1,0,0),(0,0,1))): g.lathe('metal',0,-.16,0,[(.001,0),(.42,0),(.42,.32),(.001,.32)],16,'#4a505c',sm=0)
        g.lathe('metal',.6,.9,-1.2,[(.04,0),(.03,1.5)],6,'#c8ccd4');g.push(.6,2.5,-1.2,0,1,ax=((1,0,0),(0,.8,.6),(0,-.6,.8)));g.lathe('plain',0,0,0,[(.001,0),(.3,.05),(.55,.2)],16,'#f0f2f6');g.pop()
rover(24.8,-2.6,.4);rover(-10,35,1.9)
for z in np.arange(-27,28,9.): [ (g.lathe('metal',s*21.6,-.1,z,[(.12,0),(.10,.6),(.001,.61)],8,'#aab0bc'),g.lathe('lamp',s*21.6,.5,z,[(.10,0),(.10,.2),(.001,.22)],8,'#9ad8ff'),lights.append((s*21.4,.9,z,.6,.9,1.2,5))) for s in(-1,1)]
marks.update(seats=seats,farat=95)
SUNRECT=(-31.,31.,-36.,38.,13)
def top(x,z): return np.zeros_like(x)
