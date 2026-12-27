# The cage on the roof: a painted court high above the street, a water tower, brick neighbours with lights on, lamps on a string and a red sky.
import stadlib; from stadlib import *
SUN=[.88,.34,.36];SUNC=[1.15,.62,.36];SKY=[.34,.24,.52];HOR=[.95,.50,.44];AMB=[.24,.18,.22];GND=[.16,.14,.18];LIGHTS=lights
_s=open('/home/claude/world/tools/hoop.py').read().split('\n')
def grab(a,b):
    i=[k for k,l in enumerate(_s) if l.startswith(a)][0];j=[k for k,l in enumerate(_s) if l.startswith(b)][0];return '\n'.join(_s[i:j])
BR=['#f2b09a','#eaa48c','#f6bba4','#e79a84'];DK='#23272d';OR='#ee6a1c';CO='#efe6d6'
exec(grab('def fr(a','def hoopm('));exec(grab('def tank(','def pier(').split('# ====')[0])
CX,CZ=9.,15.;X0,X1,Z0,Z1=-12.4,18.,-19.4,20.;DEEP=17.
# the roof and the house below it
for a,b,c,d in((X0,-CX,Z0,Z1),(CX,X1,Z0,Z1),(-CX,CX,Z0,-CZ),(-CX,CX,CZ,Z1)): g.quad('slabs',(a,-.012,d),(b,-.012,d),(b,-.012,c),(a,-.012,c),'#b09a90',sub=.8);g.p[-1]['k']=2
def edge(x0,z0,x1,z1):
    l=math.hypot(x1-x0,z1-z0);m=((x0+x1)/2,(z0+z1)/2);ry=math.atan2(-(z1-z0),x1-x0)
    with g.push(m[0],0,m[1],ry):
        g.box('brick',0,-.1,0,l,.95,.42,BR[0],sub=1.);g.box('stone',0,.85,0,l+.2,.14,.60,CO,sub=1.2)
        for i in range(int(l/5.2)+1): t=-l/2+min(l,i*5.2+.1);g.box('brick',t,-.1,0,.62,1.2,.62,BR[1],sub=1.);g.box('stone',t,1.1,0,.80,.16,.80,CO,sub=9)
edge(X0,Z0,X1,Z0);edge(X1,Z0,X1,Z1);edge(X1,Z1,X0,Z1);edge(X0,Z1,X0,Z0)
for a,b in(((X0,Z1),(X1,Z1)),((X1,Z1),(X1,Z0)),((X1,Z0),(X0,Z0)),((X0,Z0),(X0,Z1))): 
    a,b=np.array(a),np.array(b);l=np.linalg.norm(b-a);g.quad('brick',(a[0],-DEEP,a[1]),(b[0],-DEEP,b[1]),(b[0],-.1,b[1]),(a[0],-.1,a[1]),BR[2],uv=(0,0,l/1.25,DEEP/1.25),sub=4)
# lamps on a string along the fence
def string(a,b,n,y=3.55,sag=.55,p=1.):
    a,b=np.array(a,float),np.array(b,float);P=[np.array([a[0]+(b[0]-a[0])*t,y-4*sag*t*(1-t),a[1]+(b[1]-a[1])*t]) for t in np.linspace(0,1,n+1)]
    for u,v in zip(P,P[1:]): g.bar('metal',u,v,.025,.025,'#1c1a20')
    for i,q in enumerate(P[1:-1]): g.lathe('lamp',q[0],q[1]-.17,q[2],[(.001,0),(.055,.03),(.065,.09),(.025,.15)],7,'#ffc060');i%3==1 and lights.append((q[0],q[1]-.2,q[2],2.6,1.6,.75,6.5))
for z in np.arange(-14,13.9,4): string((8.18,z),(8.18,z+4),9)
for x in np.arange(-8,7.9,4): string((x,14.2),(x+4,14.2),9);string((x,-14.2),(x+4,-14.2),9)
for a,b in(((8.2,-10),(17.6,-8)),((8.2,6),(17.6,8)),((2,14.2),(4,19.6)),((-6,14.2),(-5,19.6))): string(a,b,14,y=3.7,sag=.7)
# kids on wooden steps, benches, boxes
for i in range(3):
    x=11.2+i*.85;h=.42*(i+1);bx('wood',x,h-.08,-1.,.80,.08,11.,'#d8a468',sub=1.);bx('wood',x+.38,0,-1.,.06,h,11.,'#a8764a',sub=1.4)
    for z in np.arange(-6.2,4.4,.62): r.random()<.62 and seats.append([round(x,2),round(h,2),round(z,2),-1.57])
for x in(-5.2,-1.8,1.8,5.2): bench(g,x,0,16.6,pi);[r.random()<.8 and seats.append([x+q,.45,16.5,3.14]) for q in(-.5,.5)]
for x in(-5.,5.): bench(g,x,0,-16.6,0);[seats.append([x+q,.45,-16.5,0.]) for q in(-.5,.5)]
bench(g,12.6,0,8.4,-pi/2);[seats.append([12.5,.45,8.4+q,-1.57]) for q in(-.5,.5)]
planter(12.,-9.4,2.6,1.1,ti=((14,14),(14,7),(2,3)));planter(12.,6.2,1.1,2.4,ti=((14,14),(4,14),(2,)));planter(-9.4+.2,17.4,2.2,1.1,ti=((7,7),(2,3)));planter(8.8,17.2,2.4,1.1,ti=((14,14),(7,2)));planter(16.6,-1.,1.1,8.,ti=((14,14),(2,3),(7,14),(2,),(4,14)));planter(0,18.9,7.,.9,ti=((14,14),(2,3),(14,7)));planter(-11.6,0,.9,9.,ti=((2,3),(14,14),(7,2)))
for x,z,h in((16.3,3.8,4.2),(16.2,-6.6,3.8),(-7.4,18.7,3.8)): g.lathe('clay',x,0,z,[(.42,0),(.55,.7),(.60,.75),(.001,.72)],14,'#c8886a');leaftree(g,x,.6,z,h,h*.34,[0,1,2],r,150)
# the small house with the stairs, chimneys, pipes, boxes of air
def shed(x,z,w,d,h,ry):
    with g.push(x,0,z,ry):
        for k,(a,b) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('brick',(-a/2,0,b/2),(a/2,0,b/2),(a/2,h,b/2),(-a/2,h,b/2),BR[1],uv=(0,0,a/1.25,h/1.25),sub=1.)
        bx('stone',0,h,0,w+.4,.22,d+.4,CO,sub=1.2);bx('plain',0,0,d/2+.04,1.15,2.2,.10,'#1f5a6c',sub=1.);bx('stone',0,2.2,d/2+.06,1.5,.2,.2,CO,sub=9);walllamp(0,2.75,d/2)
    q=frame(x,z,ry)(0,2.4,d/2+.9);lights.append((*q,4.,2.7,1.3,8))
shed(15.6,14.6,4.0,3.6,2.9,-pi/2)
def chim(x,y,z,n=3,s=1.,c=1):
    w=.62*n*s;bx('brick',x,y,z,w+.3,2.2*s,.95*s,BR[c],sub=1.);bx('stone',x,y+2.2*s,z,w+.55,.18,1.2*s,CO,sub=9);[g.lathe('clay',x-w/2+.31*s+i*.62*s,y+2.38*s,z,[(.17*s,0),(.20*s,.1),(.15*s,.62*s),(.19*s,.72*s),(.10*s,.72*s)],10,'#c86a48') for i in range(n)]
chim(15.8,0,-17.6,3);chim(-9.6,0,-17.8,2)
for x,z in((16.2,9.6),(13.8,17.8)): bx('metal',x,.12,z,1.5,1.05,1.1,'#aab0b4',sub=1.);g.lathe('metal',x,1.17,z,[(.42,0),(.42,.06),(.001,.07)],16,'#3a4048')
tank(14.6,0,-13.6,1.55)
for x,z,c in((13.2,10.6,'#d8a468'),(13.9,10.9,'#c89458')): bx('wood',x,0,z,.72,.55,.62,c,sub=1.)
bx('wood',13.5,.55,10.7,.66,.5,.58,'#d8a468',sub=1.)
for s in(-1,1):   # tall lamps over the corners of the cage
    for z in(-14.7,14.7):
        x=s*8.8;g.lathe('metal',x,0,z,[(.14,0),(.09,7.6),(.001,7.6)],10,'#2a2f3a')
        with g.push(x,7.6,z,math.atan2(-x,-z)):
            g.push(0,0,0,0,1,ax=((1,0,0),(0,.86,.5),(0,-.5,.86)));bx('metal',0,-.1,0,1.5,.8,.18,'#3a4250',sub=9);[bx('lamp',-.36+a*.72,.02,.10,.60,.55,.03,'#fff0d0',sub=9) for a in(0,1)];g.pop()
        lights.append((x*.9,7.4,z*.93,22,19,14,24));marks.setdefault('glow',[]).append([round(x*.985,2),7.9,round(z*.985,2),5.,'#ffe6c0',.5])
# the houses around
def lf(a,b,D,fl_,top,ci,**k): return loft(a,b,D,fl_,base=top-(fl_*3.4+1.2),ci=ci,far=0,**k)
lf((27.,-34.),(27.,-14.),14,5,3.4,1);lf((29.,-10.),(29.,9.),15,5,1.0,2);lf((26.5,13.),(26.5,33.),14,6,5.2,0)
lf((18.,30.),(-2.,30.),14,5,1.6,1);lf((-6.,31.),(-24.,31.),14,5,4.4,3);lf((-24.,-31.),(-4.,-31.),14,5,2.2,2) if 0 else None
chim(30.,3.0,-24,3,1.2);chim(35,3.0,-18,2,1.2);chim(33.,.6,2.,4,1.1);chim(31.,4.8,20.,3,1.2);chim(36,4.8,28,2,1.2);chim(8,1.2,36,3,1.2);chim(-14,4.,37,3,1.2);chim(38,.6,-6,2,1.);tank(36.,4.8,23.,1.3);tank(-18,4.,38,1.3)
for i in range(16): bush(g,28.1+r.uniform(-.2,.5),3.6 if i<8 else 1.2,(-33+i*2.3) if i<8 else(-9+(i-8)*2.2),1.1,.55,.9,r.choice([[2,3],[14,14],[7,2]]),14,r,(.5,.9))
for i in range(12): bush(g,-1+i*1.6,1.9,31+r.uniform(-.2,.5),.9,.5,.9,r.choice([[2,3],[14,14],[2,7]]),13,r,(.5,.9))
# streets and roofs down there, the lake, the hills, the towers
g.quad('plain',(-460,-DEEP,460),(460,-DEEP,460),(460,-DEEP,-460),(-460,-DEEP,-460),'#4a3a50',sub=99)
rs=random.Random(21);used=[(2,0),(34,-24),(36,0),(33,23),(8,37),(-15,38)];n=0
for i in range(2600):
    a=rs.uniform(0,2*pi);D=rs.uniform(42,170);x,z=cos(a)*D,sin(a)*D;w=rs.uniform(9,16);d=rs.uniform(9,14)
    if any(math.hypot(x-p,z-q)<13.2+D*.012 for p,q in used): continue
    used.append((x,z));n+=1;h=rs.uniform(9,17.5)+rs.random()*max(0,(D-60)*.06);ry=rs.choice([0,pi/2])+rs.uniform(-.06,.06);c=rs.choice(['#ffb89c','#f0a088','#ffd0b0','#e8a8a0'])
    with g.push(x,-DEEP,z,ry):
        for k,(p,q) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('nwing',(-p/2,0,q/2),(p/2,0,q/2),(p/2,h,q/2),(-p/2,h,q/2),c,uv=(k*.25,0,k*.25+max(1,round(p/2.6))/4,max(1,round(h/2.9))/4),sub=99)
        g.quad('plain',(-w/2,h-.2,d/2),(w/2,h-.2,d/2),(w/2,h-.2,-d/2),(-w/2,h-.2,-d/2),'#6a4c50',sub=99);bx('plain',0,h-.5,0,w+.5,.55,d+.5,'#7a4a40',sub=99)
        if D<110: bx('brick',rs.uniform(-.3,.3)*w,h,rs.uniform(-.3,.3)*d,1.7,2.,.9,BR[1],sub=99)
    if n>230: break
for i in range(70):
    a=rs.uniform(-.9,1.75);D=rs.uniform(190,330);x,z=cos(a)*D,sin(a)*D;w=rs.uniform(13,20);h=rs.uniform(40,120)*(1-.3*abs(a-.35));c=rs.choice(['#cfe0ff','#ffd8c0','#e0d0ff'])
    if any(math.hypot(x-p,z-q)<w*1.4 for p,q in used): continue
    used.append((x,z))
    with g.push(x,-DEEP,z,rs.uniform(0,pi/2)):
        for t,(w2,y0,y1) in enumerate(((w,0,h*.8),(w*.72,h*.8,h))):
            for k in range(4):
                with g.push(0,0,0,k*pi/2): g.quad('nwing',(-w2/2,y0,w2/2),(w2/2,y0,w2/2),(w2/2,y1,w2/2),(-w2/2,y1,w2/2),c,uv=(k*.25,0,k*.25+round(w2/2.4)/4,round((y1-y0)/2.8)/4),sub=99)
            g.quad('plain',(-w2/2,y1,w2/2),(w2/2,y1,w2/2),(w2/2,y1,-w2/2),(-w2/2,y1,-w2/2),'#4a4058',sub=99)
        rs.random()<.4 and bx('lamp',0,h,0,.5,6,.5,'#ff6048',sub=99)
def hh(x,z):
    R=np.hypot(x,z);return -DEEP-1+ss(330,560,R)*(18+34*vnoise(np.asarray(x,float)/150,np.asarray(z,float)/150,3))
meshland(hh,-620,620,-620,620,24.,lambda x,z:np.hypot(x,z)<300,lambda P,N:lin(hexc('#8a6a90'))*np.ones((len(P),1))*1.6,far=(260,640,'#9a6a8c'))
marks.update(seats=seats,farat=48,cell=30)
SUNRECT=(-13.,19.,-20.,21.,8)
def top(x,z): return np.zeros_like(x)
