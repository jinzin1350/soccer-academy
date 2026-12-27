# The training centre: a house of wood and glass with a garden on its roof, a tall hedge, big trees, balls and cones.
import stadlib; from stadlib import *
SUN=[-.40,.62,-.66];SUNC=[1.20,1.02,.78];SKY=[.55,.70,1.0];HOR=[.98,.98,.96];AMB=[.46,.46,.42];GND=[.34,.38,.26];LIGHTS=lights
lawn(-64,52,-80,80,'#d8e4bc')
def house(x,z,ry,L=30.,D=9.):
    W=frame(x,z,ry);FH=3.5;DK='#2e4038'
    with g.push(x,0,z,ry):
        bx('conc',0,-.2,-D/2+.4,L+1.6,.42,D+2.4,'#e8e4dc',sub=1.4)
        for f in range(2):
            y=.22+f*(FH+.35);zf=0 if f==0 else .55
            g.quad('hwood',(-L/2,y+.02,zf-.1),(L/2,y+.02,zf-.1),(L/2,y+.02,-D+.4),(-L/2,y+.02,-D+.4),'#e8b880',sub=1.4);g.quad('plain',(-L/2,y+FH-.02,-D+.4),(L/2,y+FH-.02,-D+.4),(L/2,y+FH-.02,zf-.1),(-L/2,y+FH-.02,zf-.1),'#f0e6d4',sub=1.4)
            g.quad('lap',(-L/2,y,-D+.45),(L/2,y,-D+.45),(L/2,y+FH,-D+.45),(-L/2,y+FH,-D+.45),'#d8a068',sub=1.2)
            for i in range(5): a=-L/2+3+i*6;bx('lamp',a,y+FH-.10,-2.4,3.2,.05,.3,'#ffdca8',sub=9);lights.append((*W(a,y+FH-.5,-2.2),2.2,1.6,1.,7.5))
            for i in range(9): a=-L/2+2+i*(L-4)/8;k=(i+f)%4;(bx('wood',a,y,-4.2,1.9,.72,.9,'#d8a468',sub=1.),[bx('plain',a+s*.6,y,-3.3,.45,.45,.45,['#e8502e','#2f7fd0','#ffc23a'][k%3],sub=1.) for s in(-1,1)]) if k<3 else (g.lathe('clay',a,y,-3.6,[(.28,0),(.36,.5),(.001,.48)],12,'#f0e8dc'),bush(g,a,y+1.1,-3.6,.5,.6,.5,[2,3],16,r,(.4,.7)))
            # glass with dark frames, wood between
            for i in range(6):
                a=-L/2+1.2+i*(L-2.4)/6;b=a+(L-2.4)/6-.5
                g.quad('glass',(a,y+.05,zf-.05),(b,y+.05,zf-.05),(b,y+FH-.35,zf-.05),(a,y+FH-.35,zf-.05),'#ffffff',sub=9);n=3
                [bx('metal',a+(b-a)*j/n,y,zf-.05,.10,FH-.3,.14,DK,sub=9) for j in range(n+1)];[bx('metal',(a+b)/2,yy,zf-.05,b-a,.10,.14,DK,sub=9) for yy in(y+.0,y+FH-.4)]
                if f==1 or i%2==0: P=[(b+.25,y,zf+.05),(b+.25,y+FH*.6,zf+.05),(b-.1,y+FH-.55,zf+.05),(b-.8,y+FH-.2,zf+.05)];[g.bar('wood',p,q,.24,.3,'#c8985c') for p,q in zip(P,P[1:])]
                bx('lap',b+.25,y,zf-.02,.52,FH,.3,'#c89a68',sub=1.)
            for s in(-1,1): bx('lap',s*(L/2-.35),y,-D/2+.2+zf/2,.7,FH,D-.4+zf,'#c89a68',sub=1.)
            if f==0:
                bx('lap',0,y+FH,.15,L+.5,.36,D+1.6 if 0 else 2.7,'#c89a68',sub=1.);bx('plain',0,y+FH-.02,1.52,L+.5,.40,.06,'#f0e6d4',sub=1.4)
                g.quad('glass',(-L/2-.1,y+FH+.36,1.42),(L/2+.1,y+FH+.36,1.42),(L/2+.1,y+FH+1.35,1.42),(-L/2-.1,y+FH+1.35,1.42),'#ffffff',sub=9);bx('metal',0,y+FH+1.35,1.42,L+.3,.07,.10,'#c8d0d4',sub=2);[bx('metal',a,y+FH+.36,1.42,.06,1.,.06,'#c8d0d4',sub=9) for a in np.linspace(-L/2,L/2,14)]
                for i in range(12):
                    a=-L/2+1.6+i*2.45;r.random()<.8 and seat(W,a,y+FH+.95,1.0,ry)
        # the roof bends up like a wave, with grass and flowers on it
        yt=.22+2*(FH+.35);wv=lambda a:yt+.15+.9*np.exp(-((a-L*.36)/5.)**2);n=30;A=np.linspace(-L/2-1.6,L/2+1.6,n+1);Zs=[2.3,-D-1.]
        for a,b in zip(A,A[1:]):
            g.quad('sedum',(a,wv(a)+.45,Zs[0]),(b,wv(b)+.45,Zs[0]),(b,wv(b)+.45,Zs[1]),(a,wv(a)+.45,Zs[1]),'#ffffff',sub=1.4);g.quad('hwood',(b,wv(b)-.05,Zs[0]),(a,wv(a)-.05,Zs[0]),(a,wv(a)-.05,Zs[1]),(b,wv(b)-.05,Zs[1]),'#c89a68',sub=1.4);g.quad('lap',(a,wv(a)-.05,Zs[0]),(b,wv(b)-.05,Zs[0]),(b,wv(b)+.55,Zs[0]),(a,wv(a)+.55,Zs[0]),'#d8ae7c',uv=(a/2.4,0,b/2.4,.25),sub=1.);g.quad('lap',(b,wv(b)-.05,Zs[1]),(a,wv(a)-.05,Zs[1]),(a,wv(a)+.55,Zs[1]),(b,wv(b)+.55,Zs[1]),'#d8ae7c',sub=2)
        for i in range(150): a=r.uniform(-L/2-1.2,L/2+1.2);zq=r.uniform(-D-.6,2.);h=r.uniform(.45,.8);[g.card(a,wv(a)+.45+h*.4,zq,h*1.2,h,q,0,12,'#f0ffc0',nrm=(0,1,0)) for q in(0,1.2)] if r.random()<.75 else bush(g,a,wv(a)+.6,zq,.4,.25,.4,r.choice([[7],[9],[8]]),7,r,(.3,.5))
        for s in(-1,1): bx('lap',s*(L/2-.35),yt-.3,-D/2,.7,.7,D,'#c89a68',sub=1.2)
        g.quad('lap',(L/2,.2,-D+.4),(-L/2,.2,-D+.4),(-L/2,yt+.4,-D+.4),(L/2,yt+.4,-D+.4),'#d8a068',sub=2)
house(27.2,-9.5,-pi/2)
hx=30.5
for z0,z1 in((-34,-26.5),(7.5,34)): hedge([(hx,z0),(hx,z1)],2.8,p=.0,ti=(2,3,2),n=30);bx('forest',hx,-.1,(z0+z1)/2,1.1,2.2,abs(z1-z0),'#6a9a50',sub=1.2)
for p in(((30.5,35.5),(-29,35.5)),((-29.5,35),(-29.5,-35)),((-29,-36),(30,-36))): hedge(p,2.6,p=.10,ti=(2,3,2),n=26);a,b=np.array(p[0]),np.array(p[1]);m=(a+b)/2;d=np.abs(b-a);bx('forest',m[0],-.1,m[1],max(1.1,d[0]),2.,max(1.1,d[1]),'#6a9a50',sub=1.4)
for i in range(16): bush(g,29.2+r.uniform(-.3,.3),.5,8.5+i*1.65,.85,.6,.85,r.choice([[7,7],[14],[8],[7,2]]),26,r,(.4,.7))
# a rack with balls, cones, small goals, dolls for free kicks
def ballg(x,y,z,R=.115): g.lathe('plain',x,y,z,[(R*sin(t),R-R*cos(t)) for t in np.linspace(.001,pi-.001,9)],12,'#ffffff');[g.lathe('plain',x+cos(a)*R*.93*cos(e),y+R+sin(e)*R*.93-.02,z+sin(a)*R*.93*cos(e),[(.001,0),(.035,.012),(.035,.028),(.001,.04)],5,'#20242c') for a,e in((3.1,.2),(2.2,-.5),(4.1,-.4),(3.,1.1))]
with g.push(24.6,0,10.4,-pi/2):
    for yy in(.25,.72,1.19):
        for zq in(-.17,.17): g.tube('metal',[(-1.3,yy,zq),(1.3,yy,zq)],.025,6,'#3a4148')
        [ballg(-1.05+i*.42,yy+.02,0,.17) for i in range(6)]
    [g.tube('metal',[(s*1.32,0,q),(s*1.32,1.75,q)],.03,6,'#3a4148') for s in(-1,1) for q in(-.2,.2)]
for i in range(9): c=['#e8402a','#ffc61a','#2f7fd0'][i//3];g.lathe('plain',24.4,0,14.2+i*.95,[(.24,0),(.24,.04),(.16,.05),(.035,.52),(.001,.53)],14,c)
def mini(x,z,ry,w=2.4,h=1.5,d=.9):
    with g.push(x,0,z,ry):
        T=lambda *p:g.tube('plain',p,.045,8,'#ffffff');T((-w/2,0,0),(-w/2,h,0));T((w/2,0,0),(w/2,h,0));T((-w/2,h,0),(w/2,h,0));[T((s*w/2,h,0),(s*w/2,0,-d)) for s in(-1,1)];T((-w/2,.04,-d),(w/2,.04,-d));[T((s*w/2,.04,0),(s*w/2,.04,-d)) for s in(-1,1)]
        k=SIZE['mesh'];g.quad('mesh',(-w/2,0,-d),(w/2,0,-d),(w/2,h,0),(-w/2,h,0),'#ffffff',uv=(0,0,w/k,1.75/k),sub=9)
mini(26.4,24.4,-pi/2);mini(26.4,27.4,-pi/2);mini(-25,-10,pi/2);mini(-25,-6.6,pi/2)
for i in range(4):
    x,z=-24.6,6+i*.8;g.lathe('metal',x,0,z,[(.22,0),(.22,.04),(.03,.06),(.03,.35)],10,'#3a4148');g.lathe('plain',x,.35,z,[(.10,0),(.20,.25),(.22,.75),(.12,.98),(.05,1.02),(.13,1.14),(.12,1.32),(.001,1.4)],12,'#ffc61a')
bench(g,24.2,0,30.2,-pi/2);bench(g,-24.4,0,16,pi/2);bench(g,-24.4,0,19,pi/2);bench(g,-6,0,33.6,pi);bench(g,6,0,33.6,pi)
for i,x in enumerate((-9,-3,3,9)): (seats.append([x*0+(-6.4+i*.6 if i<2 else 5.4+i*.4),.45,33.5,round(pi,2)]))
for x,z,h,q,n in((37,-31,14,6,300),(38.5,10,12.5,5.4,240),(36.5,27,14.5,6.2,320),(44,-12,13,5.4,130),(24,43,14,6,300),(4,42,12.5,5.4,250),(-13,44,14.5,6.2,300),(-30,42,13,5.6,220),(-37,22,14,6,250),(-38,2,13,5.6,240),(-36.5,-18,14.5,6.2,270),(-30,-41,13.5,5.8,250),(-12,-40.5,15,6.4,330),(6,-41.5,14,6,300),(22,-40,15.5,6.4,320),(46,-40,13,5.6,150),(48,36,13,5.6,150),(-50,-30,13,5.6,130),(-50,34,13,5.6,130),(12,58,13,5.6,150)): oak(x,z,h,q,n)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);R=np.hypot(x,z);return ss(66,200,R)*(5+7*vnoise(x/70,z/70,4))+ss(200,360,R)*(16+22*vnoise(x/110,z/110,8))-.05
meshland(hh,-330,380,-330,330,8.,lambda x,z:(x>-58)&(x<46)&(np.abs(z)<74),lambda P,N:lin(hexc('#ffffff'))*np.array([1.5,1.75,.9]),far=(170,460,'#cfe0ea'))
rs=random.Random(9);k=0
while k<420:
    x,z=rs.uniform(-230,300),rs.uniform(-250,250);R=math.hypot(x,z)
    if R<74 or (abs(x)<66 and abs(z)<84): continue
    k+=1;y=float(hh(x,z));h=rs.uniform(9,15);w=h*.92;t=rs.choice([0,1,2,2,3]);d=(-x/R,.2,-z/R)
    for q in(0,1): g.card(x+rs.uniform(-1,1),y+h*(.40+.18*q),z+rs.uniform(-1,1),w,w*.9,math.atan2(d[0],d[2])+rs.uniform(-.4,.4),0,t,'#f0ffd0',nrm=(0,1,0))
for i in range(16):
    x,z=rs.uniform(300,360),rs.uniform(-10,130);w,h=rs.uniform(9,14),rs.uniform(24,64)
    with g.push(x,0,z,.2):
        for j in range(4):
            with g.push(0,0,0,j*pi/2): g.quad('wing',(-w/2,0,w/2),(w/2,0,w/2),(w/2,h,w/2),(-w/2,h,w/2),'#c8e0f4',uv=(0,0,1,round(h/4)/4),sub=99)
        g.quad('plain',(-w/2,h,w/2),(w/2,h,w/2),(w/2,h,-w/2),(-w/2,h,-w/2),'#d8e4ee',sub=99)
marks.update(seats=seats,farat=92)
SUNRECT=(-31.,31.,-36.,38.,13)
def top(x,z): return np.zeros_like(x)
