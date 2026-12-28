# Kickademy Store: a hall of stone, brick and green steel under a glass roof. Every sport has its place, food on the right, a cafe by the door.
import sport; from sport import *
import colorsys
rnd=random.Random(8); r=random.Random(41)
K.H=staticmethod(lambda z:0*np.asarray(z,float));K.cx=staticmethod(lambda z:0*np.asarray(z,float))
marks.update(cell=34,mid=[0,10],farat=95,spawn=[0,0,58,pi],name='Kickademy Store',ads=[],signs=[],dep=[],pay=[],eat=[],sit=[])
SUN=[.40,.80,.46];SKY=[.70,.86,1.08];HOR=[1.0,.98,.94];AMB=[.62,.58,.52];GND=[.40,.40,.36]
DG='#1d4a34';DG2='#173c2a';LIME='#a8cf2a';WD='#e2a55c';BR='#ffc4ac';CS='#f6e6cc';WH='#f4f4f0'
bx=lambda mat,x,y,z,w,h,d,c='#ffffff',**k:g.box(mat,x,y,z,w,h,d,c,**k)
def fl4(x0,x1,z0,z1,y=0.,**k): floor('flat',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],y,**k)
def rug(mat,x0,x1,z0,z1,c='#ffffff',y=.014,dt=.8): ground(mat,lambda z:0*z+x0,lambda z:0*z+x1,z1,z0,c,dz=dt,dt=dt,y=0,lift=y)
UV=lambda x,y,w,h:(x/1024+.001,1-(y+h)/1024+.001,(x+w)/1024-.001,1-y/1024-.001)
PIC=dict(soccer=('st1',0,0,1024,512),swim=('st1',0,512,1024,512),hoops=('st2',0,0,1024,512),tennis=('st2',0,512,1024,512),outdoor=('st3',0,0,1024,600),kgear=('st3',0,600,340,424),kwear=('st3',340,600,344,424),kbelt=('st3',684,600,340,424),hockey=('st4',0,0,700,341),baseball=('st4',0,341,700,341),flag=('st4',0,682,700,342),hpads=('st4',700,0,324,341),bpads=('st4',700,341,324,341),boots=('st4',700,682,324,342),fridge=('st5',0,0,1024,410),dry=('st5',0,410,512,307),packs=('st5',512,410,512,307),eggs=('st5',0,717,256,307),bread=('st5',256,717,768,160),pastry=('st5',256,877,768,147),goggles=('st6',0,0,512,1024),pool=('st6',512,0,512,1024))
def pic(k,x,y,z,w,h,ry=0,d=.34,frame_=1,wood=.18):   # a shelf wall: the goods, and a real frame around them
    m,*q=PIC[k]
    with g.push(x,y,z,ry):
        g.quad(m,(-w/2,wood,0),(w/2,wood,0),(w/2,h,0),(-w/2,h,0),uv=UV(*q),sub=.9)
        if frame_:
            bx('wood',0,0,d/2,w+.1,wood,d,WD,skip='ub',sub=1);[bx('plain',s*(w/2+.07),0,d/2-.02,.14,h+.12,d+.08,DG,skip='ub',sub=1) for s in(-1,1)];[bx('plain',s*(w/2+.07),0,d+.025,.05,h+.12,.02,LIME,skip='ub',sub=2) for s in(-1,1)]
            bx('plain',0,h,d/2,w+.3,.14,d+.12,DG,skip='b',sub=1);bx('plain',0,h+.02,d+.07,w+.3,.05,.02,LIME,skip='b',sub=2)
# ================= the hall
X1,ZF,ZB,XC=31.,28.,-30.,12.;SY=8.4;RN=5.2;AY=7.3;RA=2.0
ground('sfloor',lambda z:0*z-X1,lambda z:0*z+X1,ZF+.4,ZB,'#fff4e6',dz=.9,dt=.9)
nave=lambda t:(XC*cos(t),SY+RN*sin(t));aisle=lambda s:lambda t:(s*(XC+.6+(X1-XC-.6)/2)-(X1-XC-.6)/2*-cos(t),AY+RA*sin(t))
def vault(f,n,ribs,big,z0=ZB,z1=ZF+.5,cw=.09):
    T=np.linspace(0,pi,n+1)
    for a,b in zip(T,T[1:]):
        p,q=f(a),f(b)
        for zz in np.arange(z0,z1-.1,(z1-z0)/4): e=zz+(z1-z0)/4;g.quad('glass',(p[0],p[1],zz),(q[0],q[1],zz),(q[0],q[1],e),(p[0],p[1],e),sub=99)
    for i in range(n+1): p=f(T[i]);g.bar('metal',(p[0],p[1],z0),(p[0],p[1],z1),cw,.12,DG)
    A=[f(t) for t in np.linspace(0,pi,2*n+1)]
    for z in ribs: g.tube('metal',[(p[0],p[1],z) for p in A],.055,5,DG)
    for z in big:
        for a,b in zip(A,A[1:]): g.bar('metal',(a[0],a[1]-.12,z),(b[0],b[1]-.12,z),.34,.36,DG)
BZ=[ZF,18.,8.,-2.,-12.,-22.];RB=[z for z in np.arange(ZB+2,ZF,2.) if min(abs(z-b) for b in BZ)>.5]
vault(nave,14,RB,BZ[1:]);[vault(aisle(s),9,RB[::2],BZ[1:],cw=.08) for s in(-1,1)]
for s in(-1,1): bx('stone',s*XC,SY-.35,-1,1.0,.5,58.6,CS,sub=1.4);bx('metal',s*XC,SY+.1,-1,.6,.22,58.6,DG,sub=2)
# stone columns and round arches between the hall and the sides
def lampw(x,y,z,ry):   # a green shade on the wall
    with g.push(x,y,z,ry): g.tube('metal',[(0,.35,0),(0,.62,.18),(0,.50,.42)],.03,5,DG);g.lathe('metal',0,.10,.42,[(.34,0),(.27,.14),(.10,.28),(.05,.40)],14,DG);g.lathe('lamp',0,.04,.42,[(.001,0),(.13,.02),(.17,.08)],10,'#ffe9b8')
def poster(x,y,z,ry,w=1.15,h=2.1,k='p'):
    with g.push(x,y,z,ry):
        for a,b,c,d in((0,-h/2-.05,w+.2,.1),(0,h/2-.05,w+.2,.1)): bx('metal',a,b,.05,c,d,.1,DG,sub=2)
        for s in(-1,1): bx('metal',s*(w/2+.05),-h/2,.05,.1,h,.1,DG,sub=2)
        g.quad('plain',(-w/2,-h/2,.03),(w/2,-h/2,.03),(w/2,h/2,.03),(-w/2,h/2,.03),WH,sub=1)
    marks['ads'].append([round(x+sin(ry)*.05,3),round(y,3),round(z+cos(ry)*.05,3),round(ry,4),w,h,k])
CZ=[18.,8.,-2.,-12.]
for s in(-1,1):
    for z in CZ:
        x=s*XC;bx('stone',x,0,z,1.35,.5,1.35,CS,skip='u',sub=.7);bx('stone',x,.5,z,1.05,3.5,1.05,CS,skip='ut',sub=.7);bx('stone',x,4.0,z,1.35,.28,1.35,CS,sub=1);B(x,z,.68,.68,0,-1,8)
        poster(x-s*.53,2.35,z,-s*pi/2);lampw(x-s*.53,3.62,z,-s*pi/2)
    Z=[ZF]+CZ+[-22.+.0];Z=[28.,18.,8.,-2.,-12.,-19.4]
    for a,b in zip(Z,Z[1:]):
        m=(a+b)/2;L_=a-b;R=(L_-1.05)/2;ry_=min(1.,3.0/R)
        with g.push(s*XC,0,m,pi/2):
            for q in(0,pi):
                with g.push(0,0,0,q): g.wall('brick',-L_/2,4.28,L_/2,SY-.3,.36,[(-R,4.28,R,7.6)],BR,sub=.9);g.spandrel('brick',0,4.28,R,7.61,.36,14,BR,ry=3.0/R);g.arch('stone',0,4.28,R-.02,R+.34,-.37,.42,n=16,col=CS,ry=3.0/R)
# outer walls: brick between stone pillars, arched windows up high
def sidewall(s):
    with g.push(s*X1,0,0,-s*pi/2):   # +z looks into the hall
        for i in range(6):
            a=-28.+i*9.67;b=a+9.67;m=(a+b)/2;w=2.2
            g.wall('brick',a,0,b,AY+.15,0,[(m-w,4.6,m+w,6.9)],BR,sub=.9);g.quad('view',(m-w,4.6,-.14),(m+w,4.6,-.14),(m+w,6.9,-.14),(m-w,6.9,-.14),uv=(0,.2,1,.8),sub=2);g.spandrel('brick',0+m,4.8,w,6.91,.0,12,BR,ry=2.0/w);g.arch('stone',m,4.8,w,w+.32,-.3,.08,n=14,col=CS,ry=2.0/w);bx('stone',m,4.45,.05,2*w+.7,.16,.3,CS,sub=2)
            for k in range(1,5): xx=m-w+k*2*w/5;g.bar('metal',(xx,4.6,-.08),(xx,6.9,-.08),.06,col=DG)
            g.bar('metal',(m-w,5.7,-.08),(m+w,5.7,-.08),.06,col=DG)
            bx('stone',a,0,.12,.9,AY,.3,CS,skip='ub',sub=.9)
        bx('stone',0,AY-.05,.08,58,.3,.4,CS,sub=1.4)
    B(s*(X1+.3),-1,.5,30)
sidewall(-1);sidewall(1)
# the back wall, its big fan window and the screen
def fan(cx_,cy,R,z,n=12,rings=(.36,.68)):
    for i in range(1,n): t=pi*i/n;g.bar('metal',(cx_+R*rings[0]*.5*cos(t),cy+R*rings[0]*.5*sin(t),z),(cx_+R*cos(t),cy+R*sin(t),z),.09,.10,DG)
    for q in(*rings,.99): g.tube('metal',[(cx_+R*q*cos(t),cy+R*q*sin(t),z) for t in np.linspace(0,pi,25)],.06,5,DG)
    g.bar('metal',(cx_-R,cy,z),(cx_+R,cy,z),.20,.22,DG)
def gable(z,f,mat,c,n=18,y0=SY):   # wall under the round roof
    T=np.linspace(0,pi,n+1)
    for a,b in zip(T,T[1:]):
        p,q=nave(a),nave(b);Q=[(q[0],y0-.4,z),(p[0],y0-.4,z),(p[0],p[1]+.1,z),(q[0],q[1]+.1,z)];g.quad(mat,*(Q if f>0 else [Q[1],Q[0],Q[3],Q[2]]),c,sub=1.2)
with g.push(0,0,ZB,0):
    g.wall('brick',-X1,0,X1,SY-.35,0,[],BR,sub=.9)
T=np.linspace(0,pi,21)
for a,b in zip(T,T[1:]):   # brick ring around the fan window
    R0=4.4;c0=8.45;p,q=nave(a),nave(b);u,v=(R0*cos(a),c0+R0*sin(a)*.98),(R0*cos(b),c0+R0*sin(b)*.98);g.quad('brick',(q[0],q[1]+.1,ZB),(v[0],v[1],ZB),(u[0],u[1],ZB),(p[0],p[1]+.1,ZB),BR,sub=1.2)
g.arch('stone',0,8.45,4.35,4.75,ZB-.2,ZB+.12,n=20,col=CS);fan(0,8.45,4.35,ZB-.05)
bx('stone',0,8.25,ZB+.1,10,.25,.5,CS,sub=2)
poster(0,9.45,-20.62,0,8.6,3.0,'big');bx('metal',0,7.78,-20.86,9.1,3.35,.4,DG2,sub=1.5);[g.bar('metal',(t*3.6,11.1,-20.8),(t*3.6,SY+RN*math.sqrt(1-.09),-20.8),.07,col=DG) for t in(-1,1)]
B(0,ZB-.2,X1,.5)
# ================= the sports on the left: soccer, swim, hoops, tennis
def sign(k,x,y,z,ry,w,rod=0):
    marks['signs'].append([k,round(x,3),round(y,3),round(z,3),round(ry,4),w]);h=w*(.242 if k!='cafe' else .332)
    with g.push(x,y,z,ry): bx('metal',0,-h/2+.03,-.07,w-.1,h-.06,.12,DG2,sub=2);[g.bar('metal',(s*w*.36,h/2,-.06),(s*w*.36,h/2+rod,-.06),.06,col=DG) for s in(-1,1)] if rod else 0
def dep(k,x,z,rad=3.2): marks['dep'].append([k,round(x,2),round(z,2),rad])
def partition(x0,x1,z,h=3.7):
    m=(x0+x1)/2;bx('plain',m,0,z,x1-x0,h,.22,DG,skip='u',sub=.8);bx('plain',m,h,z,x1-x0+.1,.10,.34,LIME,sub=1);B(m,z,(x1-x0)/2,.16,0,-1,h);bx('stone',x1,0,z,.5,h+.3,.5,CS,skip='u',sub=.9)
SZ=[28.,16.4,4.8,-6.8,-18.4];XW=-X1+.32
for z in SZ[1:]: partition(-X1,-22.,z)
for k,(a,b) in zip(('soccer','swim','hoops','tennis'),zip(SZ,SZ[1:])):
    m=(a+b)/2;pic(k,XW,0,m,8.8,4.3 if k!='tennis' else 4.1,pi/2);sign(k,-22.6,5.35,m,pi/2,4.4,1.5);dep(k,-24.4,m,4.2);B(-X1+.4,m,.5,4.6)
rug('grass',-29.9,-21.4,16.9,27.4,'#b8e070')
def court(k,x0,x1,z0,z1):
    if k=='soccer':
        line([(x0+.4,z0+.4),(x1-.4,z0+.4),(x1-.4,z1-.4),(x0+.4,z1-.4),(x0+.4,z0+.4)],.03,.10);line([(x0+.4,(z0+z1)/2),(x1-.4,(z0+z1)/2)],.03,.09);line(arc((x0+x1)/2,(z0+z1)/2,1.5,0,2*pi,30),.03,.09)
    if k=='hoops': line([(x0+.3,z0+.4),(x1-.3,z0+.4),(x1-.3,z1-.4),(x0+.3,z1-.4)],.03,.09);line(arc(x0+.3,(z0+z1)/2,4.,-pi/2,pi/2,30),.03,.09);line([(x0+.3,(z0+z1)/2-1.4),(x0+4.,(z0+z1)/2-1.4),(x0+4.,(z0+z1)/2+1.4),(x0+.3,(z0+z1)/2+1.4)],.03,.09)
    if k=='tennis': m=(z0+z1)/2;line([(x0+.4,z0+.5),(x1-.4,z0+.5),(x1-.4,z1-.5),(x0+.4,z1-.5),(x0+.4,z0+.5)],.03,.09);line([(x0+.4,z0+1.6),(x1-.4,z0+1.6)],.03,.08);line([(x0+.4,z1-1.6),(x1-.4,z1-1.6)],.03,.08);line([(x0+2.4,z0+1.6),(x0+2.4,z1-1.6)],.03,.08);line([(x1-2.4,z0+1.6),(x1-2.4,z1-1.6)],.03,.08);line([(x0+2.4,m),(x1-2.4,m)],.03,.08)
court('soccer',-29.9,-21.4,16.9,27.4)
def goalnet(x,z,ry,w=3.,h=1.9,d=1.1):
    with g.push(x,0,z,ry):
        for s in(-1,1): g.bar('metal',(s*w/2,0,0),(s*w/2,h,0),.09,col=WH);g.bar('metal',(s*w/2,h,0),(s*w/2,0,-d),.05,col=WH);g.bar('metal',(s*w/2,.03,0),(s*w/2,.03,-d),.05,col=WH)
        g.bar('metal',(-w/2-.04,h,0),(w/2+.04,h,0),.09,col=WH);g.bar('metal',(-w/2,.03,-d),(w/2,.03,-d),.05,col=WH)
        q=[(-w/2,h,0),(w/2,h,0),(w/2,0,-d),(-w/2,0,-d)];[g.quad('mesh',*p,col='#ffffff',sub=1,uv=(0,0,w/.42,2.2/.42)) for p in(q,q[::-1])]
goalnet(-25.7,17.55,0);B(-25.7,17.1,1.6,.65,0,-1,1.9)
# --- balls
def ico(n=2):
    p=(1+5**.5)/2;V=[(-1,p,0),(1,p,0),(-1,-p,0),(1,-p,0),(0,-1,p),(0,1,p),(0,-1,-p),(0,1,-p),(p,0,-1),(p,0,1),(-p,0,-1),(-p,0,1)];V=[np.array(v)/np.linalg.norm(v) for v in V];C0=np.array(V)
    F=[(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),(3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)]
    T_=[tuple(V[i] for i in f) for f in F]
    nm=lambda v:v/np.linalg.norm(v)
    for _ in range(n):
        N_=[]
        for a,b,c in T_: ab,bc,ca=nm(a+b),nm(b+c),nm(c+a);N_+=[(a,ab,ca),(ab,b,bc),(ca,bc,c),(ab,bc,ca)]
        T_=N_
    return np.array(T_),C0
ICO,PEN=ico(2);ICO1,_=ico(1);PCOL=np.where(((ICO.mean(1)/np.linalg.norm(ICO.mean(1),axis=1)[:,None])@PEN.T).max(1)>.90,0,1)
def ball(x,y,z,R,kind='s'):
    if isinstance(kind,str) and kind=='s': P=ICO.reshape(-1,3);c=np.repeat(np.where(PCOL[:,None]==1,lin(hexc('#ffffff'))[None],lin(hexc('#1c1e22'))[None]),3,0)
    else: P=ICO1.reshape(-1,3);c=kind
    g.add('plain',P*R+[x,y,z],P,np.zeros((len(P),2)),np.arange(len(P)).reshape(-1,3),c,Q=P*R*1.02+[x,y,z])
def rack(x,z,ry,kinds,R=.17,w=1.7):   # an open rack of balls, two sides
    with g.push(x,0,z,ry):
        for s in(-1,1): bx('plain',s*(w/2+.05),0,0,.10,1.75,.62,DG,sub=1);bx('plain',s*(w/2+.05),1.75,0,.14,.07,.68,LIME,sub=2)
        for j,y in enumerate((.18,.72,1.26)):
            bx('wood',0,y-.05,0,w,.05,.56,WD,sub=1);n=4
            for i in range(n): ball(-w/2+w*(i+.5)/n,y+R,0,R,kinds[j%len(kinds)])
    B(x,z,w/2+.1,.34,ry,-1,1.9)
rack(-20.4,25.4,pi/2,['s']);rack(-20.4,1.8,pi/2,['#e8742a']);rack(-20.4,-8.6,pi/2,['#d8f03a'],.13)
# --- clothes: a rail, shirts side by side
SC=['#2f62d8','#e0352c','#f4f4f4','#f6c81e','#3fae4a','#ff7a1c','#7a3fd0','#18b0c0','#ff6aa8']
def shirt(x,y,z,c,s=1.,trim='#ffffff'):   # hangs in the plane x=const, seen from the front along x
    P=[(-.21,-.72),(.21,-.72),(.22,-.02),(.12,.04),(-.12,.04),(-.22,-.02)];Q_=lambda a,k:(x+k*.022,y+a[1]*s,z+a[0]*s)
    for k in(1,-1):
        for q in((0,1,2,5),(5,2,3,4)): p=[Q_(P[i],k) for i in q];g.quad('plain',*(p[::-1] if k>0 else p),c,sub=9)
        for t in(-1,1): p=[Q_(a,k) for a in((t*.20,-.03),(t*.40,-.26),(t*.31,-.34),(t*.20,-.20))];p=p if t*k<0 else p[::-1];g.quad('plain',*p,c,sub=9);p=[Q_(a,k*1.3) for a in((t*.375,-.23),(t*.40,-.26),(t*.31,-.34),(t*.285,-.31))];g.quad('plain',*(p if t*k<0 else p[::-1]),trim,sub=9)
    g.quad('plain',(x-.022,y-.02,z+.22*s),(x+.022,y-.02,z+.22*s),(x+.022,y-.72*s,z+.21*s),(x-.022,y-.72*s,z+.21*s),c,sub=9);g.quad('plain',(x+.022,y-.02,z-.22*s),(x-.022,y-.02,z-.22*s),(x-.022,y-.72*s,z-.21*s),(x+.022,y-.72*s,z-.21*s),c,sub=9)
    g.tube('wood',[(x,y-.0,z-.2*s),(x,y+.08,z),(x,y,z+.2*s)],.014,4,'#c08a4a')
def rail_(x,z,ry,cs,w=2.6,n=15):
    with g.push(x,0,z,ry):
        for s in(-1,1): bx('plain',s*w/2,0,0,.10,1.62,.60,DG,sub=1);bx('plain',s*w/2,1.60,0,.14,.07,.66,LIME,sub=2)
        g.bar('metal',(-w/2,1.46,0),(w/2,1.46,0),.04,col='#d8b060');bx('wood',0,.10,0,w,.12,.62,WD,sub=1)
        for i in range(n): shirt(-w/2+.18+(w-.36)*i/(n-1),1.34,0,cs[i*len(cs)//n],1.12)
    B(x,z,w/2+.1,.36,ry,-1,1.7)
for i,(z,c) in enumerate(((13.4,SC[0:4]),(3.4,SC[3:7]),(-6.6,[SC[1],SC[2],SC[7]]))):rail_(-7.6,z,pi/2,c);
rail_(-7.6,-14.6,pi/2,[SC[4],SC[8],SC[0]])
def dummy(x,z,ry,c,sh):   # a bust with a shirt
    with g.push(x,0,z,ry): g.lathe('metal',0,0,0,[(.30,0),(.30,.05),(.06,.09),(.05,.85)],16,DG);[shirt(0,1.55,0,c,1.35)];g.lathe('plain',0,1.52,0,[(.07,0),(.06,.12),(.001,.13)],10,WH);g.lathe('plain',0,.72,0,[(.001,0),(.13,.02),(.20,.35),(.24,.70),(.17,.84),(.07,.88)],14,c)
    C((x,z,.3,-1,1.8))
# --- swim: blue floor with waves, water behind glass
rug('plain',-29.9,-21.4,5.2,16.,'#1b74c8')
for k in range(4):
    zs=np.linspace(5.4,15.8,60);line([(-28.6+k*1.9+.42*sin(q*1.5+k),q) for q in zs],.03,.16,'#7fd0f4')
pic('pool',-27.6,0,16.4-.13,1.75,3.4,pi,d=.12);pic('pool',-25.6,0,16.4-.13,1.75,3.4,pi,d=.12);pic('goggles',-29.4,0,16.4-.13,1.6,3.2,pi,d=.24);pic('goggles',-28.8,0,4.8+.13,1.7,3.4,0,d=.24);pic('pool',-26.6,0,4.8+.13,1.75,3.4,0,d=.12);pic('pool',-24.6,0,4.8+.13,1.75,3.4,0,d=.12)
def ring(x,y,z,R,c,ry=0,rx=0):
    A=np.linspace(0,2*pi,19)
    for i in range(18): g.tube('plain',[(x+R*cos(a),y,z+R*sin(a)) for a in np.linspace(A[i],A[i+1],2)],R*.34,8,c if i//3%2 else WH)
for i,(x,z,c) in enumerate(((-22.6,13.9,'#2f9ae0'),(-22.6,13.9,'#ff7a1c'),(-22.7,13.8,'#f6c81e'))): ring(x,.16+i*.28,z,.46,c)
C((-22.6,13.9,.6,-1,1))
# --- soccer sides, hoops, tennis
pic('boots',-28.7,0,16.4+.13,2.3,3.2,0) if 0 else None;pic('boots',-X1+4.4 if 0 else -29.0,0,16.4+.13,2.4,3.2,0,d=.24)
rug('plain',-29.9,-21.4,-6.4,4.4,'#e8772e');court('hoops',-29.9,-21.4,-6.4,4.4);pic('boots',-28.2,0,-6.8+.13,2.6,3.3,0,d=.24);pic('packs',-24.8,0,-6.8+.13,0,0,0) if 0 else None
def hoop(x,z,ry,h=2.5):
    with g.push(x,0,z,ry):
        g.lathe('metal',0,0,-.5,[(.42,0),(.42,.08),(.09,.14),(.08,h-.1)],14,DG2);g.bar('metal',(0,h-.2,-.5),(0,h+.1,-.08),.08,col=DG2);bx('plain',0,h-.12,-.05,1.35,.92,.05,WH,sub=1);[bx('plain',a,b,-.015,c,d,.02,'#e0352c',sub=2) for a,b,c,d in((0,h-.12,1.35,.05),(0,h+.76,1.35,.05),(-.65,h-.1,.05,.88),(.65,h-.1,.05,.88),(0,h+.05,.5,.04),(0,h+.38,.5,.04),(-.24,h+.05,.04,.36),(.24,h+.05,.04,.36))]
        g.tube('plain',[(.24*cos(a),h,.28+.24*sin(a)) for a in np.linspace(0,2*pi,20)],.018,5,'#ff6a1c')
        for i in range(10): a=2*pi*i/10;b=a+.45;g.tube('plain',[(.23*cos(a),h,.28+.23*sin(a)),(.15*cos(b),h-.38,.28+.15*sin(b))],.008,3,WH);g.tube('plain',[(.23*cos(a),h,.28+.23*sin(a)),(.15*cos(a-.45),h-.38,.28+.15*sin(a-.45))],.008,3,WH)
    C((x-.5*sin(ry),z-.5*cos(ry),.42,-1,2))
hoop(-25.2,4.0,pi);dummy(-21.0,-4.6,pi/2,'#e0352c',0);dummy(-21.0,18.2,pi/2,'#2f62d8',0);dummy(-21.0,-16.6,pi/2,'#f4f4f4',0)
rug('plain',-29.9,-21.4,-18.,-7.2,'#2f66b8');court('tennis',-29.9,-21.4,-18.,-7.2)
def tnet(x0,x1,z):
    for s in(x0,x1): g.lathe('plain',s,0,z,[(.07,0),(.07,1.),(.09,1.02),(.05,1.12),(.001,1.13)],10,DG)
    for q in(0,1): a,b=((x0,x1),(x1,x0))[q];g.quad('mesh',(a,.08,z),(b,.08,z),(b,.92,z),(a,.92,z),'#1c2a24',sub=1,uv=(0,0,abs(x1-x0)/.42,2));g.quad('plain',(a,.88,z+(.01 if q==0 else -.01)),(b,.88,z+(.01 if q==0 else -.01)),(b,.98,z+(.01 if q==0 else -.01)),(a,.98,z+(.01 if q==0 else -.01)),WH,sub=2)
    B((x0+x1)/2,z,abs(x1-x0)/2,.06,0,-1,1.)
tnet(-28.6,-22.6,-12.6);pic('swim',-26.2,0,-18.4+.13,0,0) if 0 else None
# ================= the sports at the back
XB=[-31.,-18.8,-6.3,6.3,18.8,31.]
for x in XB[1:-1]:
    bx('stone',x,0,-25.2,.7,4.4,9.2,CS,skip='u',sub=.9) if 0 else (bx('plain',x,0,-25.6,.24,3.7,8.4,DG,skip='u',sub=.8),bx('plain',x,3.7,-25.6,.36,.10,8.5,LIME,sub=1),bx('stone',x,0,-21.2,.75,5.0,.75,CS,skip='u',sub=.9),bx('stone',x,5.0,-21.2,1.,.2,1.,CS,sub=2));B(x,-25.5,.2,4.6,0,-1,3.8);poster(x,2.55,-20.80,0,.62,1.9,'s');lampw(x,3.95,-20.8,0)
for a,b in zip(XB,XB[1:]):   # low stone arches over the places
    m=(a+b)/2;R=(b-a)/2-.38;g.arch('stone',m,4.6,R-.0,R+.36,-21.45,-20.95,n=20,col=CS,ry=.30);g.wall('brick',a+.3,4.6,b-.3,7.4,-21.05,[(m-R,4.6,m+R,6.9)],BR,sub=1);g.spandrel('brick',m,4.6,R+.02,6.91,-21.05,18,BR,ry=.33)
    with g.push(0,0,0): g.quad('brick',(b-.3,6.9,-21.4),(a+.3,6.9,-21.4),(a+.3,7.4,-21.4),(b-.3,7.4,-21.4),BR,sub=2);bx('stone',m,7.4,-21.2,b-a,.2,.8,CS,sub=2)
FLO=dict(hockey=('ice','#eaf4ff'),baseball=('sand','#e8b070'),flag=('grass','#8ac850'),karate=('plain','#c8303a'),outdoor=('hwood','#d89a58'))
ZP=ZB+.24
for k,a,b in zip(('hockey','baseball','flag','karate','outdoor'),XB,XB[1:]):
    m=(a+b)/2;mt,c=FLO[k];rug(mt,a+.4,b-.4,ZB+.6,-21.4,c);sign(k,m,5.0,-20.78,0,4.2);dep(k,m,-24.6,3.9)
pic('hockey',-26.4,0,ZP,7.6,3.7);pic('hpads',-20.9,0,ZP,3.1,3.3);pic('baseball',-14.1,0,ZP,7.6,3.7);pic('bpads',-8.6,0,ZP,3.1,3.3);pic('flag',-1.6,0,ZP,7.6,3.7);pic('boots',3.9,0,ZP,3.1,3.3)
pic('kgear',8.4,0,ZP,2.9,3.6);pic('kwear',12.5,0,ZP,3.9,4.2);pic('kbelt',16.6,0,ZP,2.9,3.6);pic('outdoor',24.9,0,ZP,9.2,4.6)
for m in(-14.1,-1.6,12.5,24.9,-26.4): B(m if m!=-26.4 else -25.,ZB+.4,5.9,.5,0,-1,4)
line(arc(-25.,-25.4,1.6,0,2*pi,30),.03,.09,'#e0352c');line([(-30.4,-25.4),(-19.4,-25.4)],.03,.14,'#2f62d8');line([(-12.5,-22.),(-12.5-3.4,-25.4),(-12.5,-28.8),(-12.5+3.4,-25.4),(-12.5,-22.)],.03,.10)
for i in range(6): line([(-5.4+i*2.16,-21.8),(-5.4+i*2.16,-29.2)],.03,.08)
for i in range(1,6): line([(6.8,-21.4-i*1.38),(18.4,-21.4-i*1.38)],.028,.03,'#8c1c26')
for x in(9.5,12.5,15.5): line([(x,-21.5),(x,-29.3)],.028,.03,'#8c1c26')
for x in(9.2,12.5,15.8): g.tube('metal',[(x,5.1,-26.),(x,8.2,-26.)],.012,3,DG2);g.lathe('lamp',x,4.35,-26.,[(.001,0),(.22,.05),(.34,.20),(.38,.38),(.34,.56),(.22,.70),(.001,.75)],14,'#fff0cc')
goalnet(-29.6,-25.4,pi/2,2.,1.3,.7);B(-30,-25.4,.5,1.1,0,-1,1.3)
def crate_table(x,z,ry,w=2.4,d=1.2,h=.72):
    with g.push(x,0,z,ry): bx('plain',0,0,0,w+.06,.12,d+.06,DG,sub=1);bx('wood',0,.12,0,w,h-.12,d,WD,skip='ut',sub=.7);[bx('wood',a,.12,0,.08,h-.12,d+.05,'#c88a44',skip='ut',sub=2) for a in(-w/2+.02,0,w/2-.02)];bx('plain',0,h,0,w+.12,.07,d+.12,LIME,sub=1);bx('plain',0,h+.07,0,w,.02,d,DG,sub=1)
    B(x,z,w/2+.08,d/2+.08,ry,-1,h+.5)
crate_table(-12.6,-23.4,0) if 0 else None;rack(-1.6,-23.6,0,['#8a4a24'],.16);rack(-25,-22.8,0,['#e8f0f8','#1c1e22','#2f62d8'],.14) if 0 else None
def pposter(x,y,z,ry,w,h,k='p'): poster(x,y,z,ry,w,h,k)
for x in XB[1:-1]:
    for t in(-1,1): pposter(x+t*.125,1.95,-24.4,t*pi/2,1.35,2.45)
for z in SZ[2:4]: pposter(-23.4,1.95,z-.115,pi,1.35,2.45)
for z,cs in((21.,SC[3:6]),(-1.,SC[5:9]),(-11.6,SC[1:4])): rail_(-15.6,z,0,cs,2.4,13)
dummy(-17.6,20.4,.4,'#2f62d8',0);dummy(-17.9,-1.6,.4,'#ff7a1c',0);dummy(-13.6,9.6,.8,'#3fae4a',0)
rack(-15.7,8.,0,['#e8742a','s','#2f9ae0'],.16);rack(18.0,9.2,0,['s','#f6c81e','#e0352c'],.16) if 0 else None
def tower(x,z,cs):   # a pile of boxes with balls on top
    for i,(w,c) in enumerate(((1.5,WD),(1.1,'#d89a58'),(.7,WD))): bx('wood',x,.52*i,z,w,.50,w,c,sub=.7);bx('plain',x,.52*i+.46,z,w+.06,.06,w+.06,LIME,sub=1);n=4;[ball(x+(w/2-.16)*a,.52*(i+1)+.13,z+(w/2-.16)*b,.14,cs[(i+(a>0)+(b>0))%len(cs)]) for a in(-1,1) for b in(-1,1)] if i<2 else ball(x,1.74,z,.18,cs[0])
    B(x,z,.8,.8,0,-1,2)
tower(-3.4 if 0 else -8.2,8.4,['s','#e8742a','#d8f03a']);tower(7.9,-1.6,['#ffb070','#e02a2a','#6cc030']);tower(-8.2,-10.6,['#e8742a','s','#2f9ae0'])
# ================= fruit and food on the right
FR=dict(apple=('#e02a2a',.085),orange=('#ff9a1c',.085),lime=('#6cc030',.08),pear=('#c8d838',.085),tomato=('#e8402a',.08),plum=('#7a3fb0',.07),peach=('#ffb070',.085),melon=('#3f9a40',.17),grape=('#5a3a90',.05),berry=('#e0304a',.05),blue=('#3a4a9a',.045))
def tray(k,x0,x1,z0,z1,y,tilt,rr):
    c,R=FR[k];h,l,s=colorsys.rgb_to_hls(*hexc(c));nx=max(1,int((x1-x0)/(2*R)));nz=max(1,int((z1-z0)/(1.8*R)))
    for j in range(nz):
        for i in range(nx-(j%2)): x=x0+(x1-x0)*(i+.5+(j%2)*.5)/nx;z=z0+(z1-z0)*(j+.5)/nz;yy=y+(z1-z)*tilt+R*.8+rr.uniform(-.01,.03);q=colorsys.hls_to_rgb(h+rr.uniform(-.012,.012),min(1,l*rr.uniform(.88,1.12)),s);ball(x,yy,z,R*rr.uniform(.93,1.06),np.array(q))
def banana(x,y,z,ry,rr):
    with g.push(x,y,z,ry):
        for i in range(5): a=-.5+i*.25;P=[(sin(a)*.05+cos(t)*.16*sin(a)*1.2,.02+.13*sin(t),.17*cos(t)) for t in np.linspace(.25,2.7,7)];g.tube('plain',P,[.012,.026,.032,.034,.032,.026,.010],6,'#ffd62a')
def stand(x,z,ry,ks,w=2.6,d=1.5):   # boxes of fruit on two sides
    rr=random.Random(int(x*7+z*13)+5);crate_table(x,z,ry,w,d,.62)
    with g.push(x,0,z,ry):
        for s in(0,1):
            with g.push(0,0,0,s*pi):
                for i in range(2):
                    x0,x1=-w/2+i*w/2+.05,-w/2+(i+1)*w/2-.05;k=ks[(s*2+i)%len(ks)];g.quad('plain',(x0,.72,d/2-.04),(x1,.72,d/2-.04),(x1,1.06,.05),(x0,1.06,.05),DG,sub=9)
                    if k=='banana': [banana(rr.uniform(x0+.2,x1-.2),.76+(d/2-zz)*.48,zz,rr.uniform(-.5,.5)+pi/2,rr) for zz in(.6,.45,.30,.17) for _ in range(3)]
                    else: tray(k,x0+.04,x1-.04,.07,d/2-.10,.72,.48,rr)
                bx('plain',0,.69,d/2,w+.12,.12,.06,LIME,sub=2)
            bx('plain',[-1,1][s]*(w/2),.69,0,.06,.36,d+.04,DG,sub=2)
        bx('plain',0,.69,0,.05,.40,d,DG,sub=2);bx('plain',0,.72,0,w,.40,.07,DG,sub=2)
stand(15.8,-19.4 if 0 else 15.4,0,['tomato','lime','apple','pear'],2.4,1.4) if 0 else None;stand(7.6,13.4,pi/2,['apple','orange','banana','lime']);stand(7.6,3.4,pi/2,['pear','tomato','berry','blue']);stand(7.6,-6.6,pi/2,['banana','peach','plum','apple']);stand(7.6,-14.6,pi/2,['orange','lime','melon','grape'])
XE=X1-.32
for z in(-14.4,-6.2): pic('fridge',XE,0,z,7.6,3.0,-pi/2,d=.5);bx('plain',XE-.25,3.14,z,.5,.6,7.9,DG,sub=1)
pic('bread',XE,1.55,1.8,7.4,1.55,-pi/2,d=.5,wood=.05);B(X1-.4,-5,.55,13,0,-1,4)
with g.push(XE-.25,0,1.8,-pi/2): bx('wood',0,0,.35,7.6,.62,1.0,WD,skip='ub',sub=.8);bx('plain',0,.62,.35,7.7,.08,1.06,LIME,sub=1);g.quad(PIC['pastry'][0],(-3.75,.70,.72),(3.75,.70,.72),(3.75,1.62,.55),(-3.75,1.62,.55),uv=UV(*PIC['pastry'][1:]),sub=.9);bx('plain',0,1.60,.3,7.6,.06,.7,DG,sub=1)
B(X1-1.0,1.8,.7,3.9,0,-1,1.6)
def gond(x,z,ks,w=7.,h=2.15):
    for s,k in((0,ks[0]),(pi,ks[1])):
        with g.push(x,0,z,s):
            m,*q=PIC[k];n=2 if k!='eggs' else 4
            for i in range(n): a=-w/2+w*i/n;b=a+w/n;g.quad(m,(a,.16,.36),(b,.16,.36),(b,h,.36),(a,h,.36),uv=UV(*q),sub=.9)
            bx('wood',0,0,.42,w,.16,.16,WD,skip='ub',sub=1);bx('plain',0,h,.21,w+.2,.12,.50,DG,skip='b',sub=1);bx('plain',0,h+.03,.47,w+.2,.05,.02,LIME,sub=2);[bx('wood',0,.16+(h-.16)*f,.42,w,.04,.12,WD,skip='b',sub=1) for f in(.34,.67)]
    for t in(-1,1): bx('plain',x+t*(w/2+.06),0,z,.14,h+.1,.98,DG,sub=1);bx('plain',x+t*(w/2+.14),0,z,.03,h+.1,.12,LIME,sub=2)
    B(x,z,w/2+.15,.5,0,-1,h)
gond(20.2,-15.2,('dry','packs'));gond(20.2,-11.2,('packs','eggs'));gond(20.2,-7.2,('dry','packs'));gond(20.2,-3.2,('eggs','dry'));gond(20.2,.8,('packs','dry'))
sign('food',14.2,5.35,-6.8,-pi/2,4.6,1.5);dep('food',24.9,-6.,5.5);dep('fruit',7.6,3.4,2.4);dep('fruit',7.6,13.4,2.4);dep('fruit',7.6,-6.6,2.4);dep('fruit',7.6,-14.6,2.4);dep('bread',28.2,1.8,3.)
# ================= checkouts and the cafe
def checkout(x,z):
    with g.push(x,0,z,0):
        bx('plain',0,0,0,1.0,.14,3.5,DG,sub=1);bx('wood',.04,.14,0,.92,.66,3.4,WD,skip='ut',sub=.8);bx('plain',0,.80,0,1.08,.08,3.6,LIME,sub=1);bx('plain',0,.88,0,.98,.04,3.5,'#262a2e',sub=1);bx('plain',.1,.92,-1.05,.5,.26,.5,DG2,sub=2);g.tube('metal',[(.1,1.1,-1.),(.1,1.34,-1.)],.03,5,'#3a4046');g.push(.1,1.32,-1.,pi/2+.3);bx('plain',0,0,0,.52,.36,.05,'#1c2024',sub=2);g.quad('lamp',(-.22,.04,.03),(.22,.04,.03),(.22,.32,.03),(-.22,.32,.03),'#8fd8f8',sub=9);g.pop()
        g.tube('metal',[(-.3,.92,-1.6),(-.3,2.1,-1.6)],.035,6,DG);bx('lamp',-.3,2.1,-1.6,.34,.34,.12,'#b8f03a',sub=9)
        for b_ in((.12,.92,.9),(.05,.92,1.35)): bx('plain',b_[0],b_[1],b_[2],.30,.36,.20,'#c89a5c',sub=2);g.tube('plain',[(b_[0]-.08,1.28,b_[2]),(b_[0]-.06,1.42,b_[2]),(b_[0]+.06,1.42,b_[2]),(b_[0]+.08,1.28,b_[2])],.012,4,'#a87a40')
    B(x,z,.55,1.8,0,-1,1.5)
for x in(5.3,8.7,15.0): checkout(x,20.6);marks['pay'].append([x,20.6])
def cart(x,z,ry,c=LIME):
    with g.push(x,0,z,ry):
        W_,D_=.26,.42;T_=lambda s,y,q:(s*(W_+(y-.45)*.10),y,q*(D_+(y-.45)*.12))
        for y in(.45,.60,.75,.90): P=[T_(-1,y,-1),T_(1,y,-1),T_(1,y,1),T_(-1,y,1),T_(-1,y,-1)];[g.bar('plain',P[i],P[i+1],.024 if y<.9 else .04,col=c) for i in range(4)]
        for i in range(4):
            q=-1+2*i/3;[g.bar('plain',T_(s,.45,q),T_(s,.90,q),.020,col=c) for s in(-1,1)]
            if i<3: qx=-1+i;[g.bar('plain',(qx*W_,.45,t*D_),(qx*(W_+.045),.90,t*(D_+.054)),.020,col=c) for t in(-1,1)]
        g.quad('plain',(-W_,.45,D_),(W_,.45,D_),(W_,.45,-D_),(-W_,.45,-D_),c,sub=9)
        for s in(-1,1): g.bar('plain',(s*.27,.16,.40),(s*.27,.16,-.42),.035,col=c);g.bar('plain',(s*.27,.16,-.42),(s*.29,.98,-.58),.035,col=c);[g.lathe('plain',s*.27,.0,q,[(.001,0),(.07,.02),(.07,.12),(.001,.14)],8,'#1c1e22') for q in(-.38,.38)]
        g.bar('plain',(-.31,.99,-.6),(.31,.99,-.6),.055,col=DG)
for i in range(4): cart(-5.4-0*i,22.6+i*.42,0);cart(-6.6,22.6+i*.42,0) if i<3 else 0
B(-6.,23.2,1.1,1.3,0,-1,1.1);cart(3.4,9.4,.5);C((3.4,9.4,.45,-1,1.1))
rug('hwood',17.4,30.6,11.4,27.4,'#e2b078')
with g.push(27.9,0,19.4,-pi/2):   # the long counter
    bx('plain',0,0,0,7.2,.12,1.1,DG,sub=1);bx('wood',0,.12,0,7.1,.84,1.0,WD,skip='ut',sub=.7);[bx('wood',-3.4+i*.28,.12,.51,.06,.84,.04,'#c88a44',skip='ub',sub=2) for i in range(25)];bx('stone',0,.96,0,7.3,.08,1.2,CS,sub=1)
    m,*q=PIC['pastry'];g.quad(m,(-3.3,1.04,.36),(1.1,1.04,.36),(1.1,1.72,.24),(-3.3,1.72,.24),uv=UV(*q),sub=.8);bx('plain',-1.1,1.70,.0,4.5,.05,.55,DG,sub=1);bx('plain',-3.32,1.04,.05,.05,.68,.6,DG,sub=2);bx('plain',1.12,1.04,.05,.05,.68,.6,DG,sub=2)
    for i in range(5): xx=1.6+i*.36;g.lathe('plain',xx,1.04,.15,[(.05,0),(.075,.24),(.07,.24),(.001,.22)],10,['#ff7aa8','#f6c81e','#6cc030','#ff9a1c','#8a4ad0'][i]);g.bar('plain',(xx,1.2,.15),(xx+.05,1.44,.18),.014,col='#e0352c')
    pic('bread',0,1.9,-2.35,6.6,1.5,0,d=.35,wood=.05);bx('wood',0,0,-2.3,7.4,1.9,.10,WD,skip='ub',sub=.9);bx('plain',0,1.0,-2.0,7.2,.08,.7,DG,sub=1)
    bx('plain',0,3.55,.2,7.8,1.05,1.5,DG,sub=1);bx('plain',0,3.5,.2,7.9,.08,1.6,LIME,sub=1);bx('plain',0,4.58,.2,7.9,.08,1.6,LIME,sub=1);[g.lathe('lamp',xx,3.42,.4,[(.001,0),(.12,.02),(.14,.06)],10,'#fff0cc') for xx in(-2.7,-.9,.9,2.7)];[bx('metal',xx,1.0,-.4,.09,2.5,.09,DG,sub=2) for xx in(-3.5,3.5)]
    for xx in np.linspace(-3.6,3.6,9): bush(g,xx,4.75,.5,.5,.28,.35,[0,1,10],10,r)
B(28.4,19.4,1.3,3.8,0,-1,1.6);sign('cafe',27.9-.98,4.08,19.4,-pi/2,3.0);marks['eat'].append([26.2,19.4,2.6])
def table(x,z):
    g.lathe('metal',x,0,z,[(.42,0),(.42,.04),(.07,.08),(.06,.70)],18,DG2);g.lathe('wood',x,.70,z,[(.001,0),(.62,0),(.65,.03),(.62,.06),(.001,.06)],26,WD);g.lathe('plain',x,.76,z,[(.07,0),(.10,.13),(.09,.13),(.001,.10)],10,WH);bush(g,x,1.0,z,.15,.12,.15,[0,10],9,r,(.16,.26));C((x,z,.62,-1,.9))
def chair(x,z,ry):
    with g.push(x,0,z,ry):
        [g.bar('wood',(a,0,b),(a*.8,.42,b*.8),.045,col='#d89a58') for a in(-.22,.22) for b in(-.22,.22)];g.lathe('plain',0,.40,0,[(.001,0),(.27,0),(.31,.05),(.30,.10),(.001,.12)],16,'#4a8a3a');A=np.linspace(pi*1.05,pi*1.95,9)
        for a,b in zip(A,A[1:]): p=lambda t,R,y:(R*cos(t),y,R*sin(t));g.quad('plain',p(b,.28,.45),p(a,.28,.45),p(a,.32,.92),p(b,.32,.92),'#5a9a44',sub=9);g.quad('plain',p(a,.34,.45),p(b,.34,.45),p(b,.38,.92),p(a,.38,.92),'#3f7a34',sub=9);g.quad('plain',p(b,.32,.92),p(a,.32,.92),p(a,.38,.92),p(b,.38,.92),'#6aac50',sub=9)
    C((x,z,.33,-1,.9))
def sofa(x,z,ry,w=3.):
    with g.push(x,0,z,ry): bx('plain',0,0,0,w,.08,.8,DG,sub=1);bx('wood',0,.08,0,w-.04,.26,.76,WD,skip='ut',sub=1);bx('plain',0,.34,.06,w,.16,.72,'#5a9a44',sub=.6);bx('plain',0,.46,-.32,w,.66,.18,'#4a8a3a',sub=.6);[bx('plain',-w/2+w*(i+.5)/9,.50,-.22,.04,.58,.03,'#3a7430',sub=2) for i in range(9)]
    B(x,z,w/2,.42,ry,-1,1.1);marks['sit'].append([round(x+sin(ry)*.30,2),.30,round(z+cos(ry)*.30,2),round(ry,3)])
for x,z,q in((20.6,14.6,.3),(20.6,19.4,.9),(20.8,24.2,.1)): table(x,z);[chair(x+1.02*cos(q+a),z+1.02*sin(q+a),-(q+a)-pi/2+pi if 0 else np.arctan2(-cos(q+a),-sin(q+a))) for a in(0,2.1,4.2)]
sofa(18.0,16.9,pi/2);sofa(18.0,22.,pi/2);sofa(24.4,26.6,pi);sofa(24.6,12.3,0)
for z in(-17.4,): sofa(-14.6,z,0,2.4);sofa(14.6,z,0,2.4)
for z in(13.,3.): sofa(-13.9 if 0 else -14.0,z,-pi/2,2.6)
def big_pot(x,z,s=1.,fl_=1):
    g.lathe('stone',x,0,z,[(.42*s,0),(.52*s,.75*s),(.60*s,.78*s),(.60*s,.92*s),(.52*s,.92*s),(.48*s,.80*s),(.001,.80*s)],18,CS);bush(g,x,1.9*s,z,.55*s,.70*s,.55*s,[0,1,10],46,r,(.36*s,.56*s))
    if fl_: bush(g,x,1.12*s,z,.62*s,.26*s,.62*s,[4,4,7],26,r,(.30*s,.44*s))
    C((x,z,.58*s,-1,2))
for s in(-1,1): big_pot(s*4.6,26.6);big_pot(s*5.6,-19.2);big_pot(s*29.6,-19.6 if s>0 else 27.,.9)
big_pot(29.6,9.8,.9);big_pot(16.2,10.3,.9)
# lamps that hang from the roof
for z in(23.,13.,3.,-7.,-17.):
    for x in(-6.4,6.4): yy=6.2;yt=SY+RN*math.sqrt(1-(x/XC)**2);g.tube('metal',[(x,yy+.5,z),(x,yt,z)],.022,4,DG);g.lathe('metal',x,yy,z,[(.52,0),(.44,.16),(.16,.36),(.09,.55)],18,DG);g.lathe('lamp',x,yy-.05,z,[(.001,0),(.22,.02),(.28,.10)],12,'#ffeec4')
for k,(x,y,z,w) in dict(soccer=(-5.,7.7,14.,3.),swim=(0,7.7,14.,3.),hoops=(5.,7.7,14.,3.),hockey=(-3.6,7.,4.,2.7),karate=(0,7.,4.,2.7),food=(3.6,7.,4.,2.7)).items(): sign(k,x,y,z,0,w,SY+RN*math.sqrt(1-(x/XC)**2)-y-w*.121)
for s in(-1,1):   # empty banners between the columns
    z=8.;x=s*8.6
# ================= the front
ZW=29.
def fz(m,x0,y0,x1,y1,holes=(),c='#ffffff',z=0.,**k): g.wall(m,x0,y0,x1,y1,z,holes,c,**k)
top=lambda x:12.1+2.7*(1-(x/12.8)**2)
with g.push(0,0,ZW,0):
    R=6.9;cy=4.1
    for q in(0,1):   # outside and inside
        with g.push(0,0,-q*.7,q*pi):
            g.wall('stone',-12.8,0,12.8,11.2,0,[(-R,0,R,cy+R+.01)],CS,sub=.9);g.spandrel('stone',0,cy,R,cy+R+.02,.0,22,CS)
            n=20
            for i in range(n): a=-12.8+25.6*i/n;b=a+25.6/n;g.quad('stone',(a,11.2,0),(b,11.2,0),(b,top(b),0),(a,top(a),0),CS,sub=1)
    g.arch('stone',0,cy,R-.05,R+.55,-.75,.22,n=26,col=CS,key=2.);[bx('stone',s*(R+.25),0,-.26,.62,cy,.98,CS,sub=.8) for s in(-1,1)]
    n=20
    for i in range(n): a=-13.1+26.2*i/n;b=a+26.2/n;ta,tb=12.1+2.7*(1-(a/13.1)**2),12.1+2.7*(1-(b/13.1)**2);g.quad('stone',(a,ta,.35),(b,tb,.35),(b,tb+.4,.35),(a,ta+.4,.35),CS,sub=2);g.quad('stone',(a,ta+.4,.35),(b,tb+.4,.35),(b,tb+.4,-1.),(a,ta+.4,-1.),CS,sub=2);g.quad('stone',(b,ta if 0 else tb,.35),(a,ta,.35),(a,ta,0),(b,tb,0),CS,sub=2)
    for i in range(18):   # the green board for the name
        a=-10.6+21.2*i/18;b=a+21.2/18;y=lambda x:11.55+0*x;t=lambda x:11.75+2.55*(1-(x/12.8)**2)-.1;g.quad('plain',(a,11.42,.18),(b,11.42,.18),(b,t(b),.18),(a,t(a),.18),DG,sub=1);g.quad('plain',(a,t(a),.18),(b,t(b),.18),(b,t(b)+.08,.20),(a,t(a)+.08,.20),LIME,sub=2)
    bx('plain',0,11.34,.1,21.3,.08,.22,LIME,sub=2)
    for s in(-1,1): bx('stone',s*12.2,0,.15,1.9,13.4,1.5,CS,skip='u',sub=.9);bx('stone',s*12.2,13.4,.15,2.4,.35,2.,CS,sub=1);bx('stone',s*12.2,13.75,.15,2.05,.55,1.7,CS,sub=1);bx('stone',s*12.2,0,.15,2.2,.9,1.8,CS,skip='u',sub=1);bx('stone',s*12.2,8.2,.15,2.15,.28,1.75,CS,sub=2)
    fan(0,cy,R-.1,-.3,14,(.34,.66));[g.quad('glass',(0,cy,-.32),(R*cos(a),cy+R*sin(a),-.32),(R*cos(b),cy+R*sin(b),-.32),(0,cy,-.32),sub=99) for a,b in zip(np.linspace(0,pi,13),np.linspace(0,pi,13)[1:])]
    for x in(-6.8,-5.,-3.1,3.1,5.,6.8): bx('metal',x,0,-.3,.14,cy,.16,DG,sub=2)
    bx('metal',0,3.25,-.3,13.7,.16,.2,DG,sub=2);bx('metal',0,cy-.12,-.3,13.8,.26,.26,DG,sub=2)
    for s in(-1,1): g.quad('glass',*[(s*3.1,0,-.3),(s*6.8,0,-.3),(s*6.8,cy,-.3),(s*3.1,cy,-.3)][::s],sub=99);bx('metal',s*4.95,.0,-.3,3.7,.22,.12,DG,sub=2)
    g.quad('glass',(-3.1,3.3,-.3),(3.1,3.3,-.3),(3.1,cy,-.3),(-3.1,cy,-.3),sub=99)
    for s in(-1,1):   # the doors stand open
        with g.push(s*3.05,0,-.25,-s*1.25): [bx('metal',-s*a,0,0,.09,3.2,.09,DG,sub=2) for a in(.05,1.45)];[bx('metal',-s*.75,y,0,1.45,.12,.09,DG,sub=2) for y in(0,3.08)];g.quad('glass',*[(-s*1.45,.1,0),(0,.1,0),(0,3.1,0),(-s*1.45,3.1,0)][::s],sub=99);g.bar('plain',(-s*1.2,1.,.10),(-s*1.2,1.7,.10),.05,col=LIME)
        B(s*3.1,ZW-.7+0,.1,.6,0,-1,4);B(s*5.05,ZW-.3,1.95,.4,0,-1,20)
    # the wings
    for s in(-1,1):
        a,b=(13.1,32.4) if s>0 else (-32.4,-13.1);m=(a+b)/2
        LO=[(m-8.4,.55,m-1.0,3.2),(m+1.0,.55,m+8.4,3.2)];UP=[(m-8.6,5.4,m-5.4,8.0),(m+5.4,5.4,m+8.6,8.0)]
        g.wall('stone',a,0,b,4.25,0,LO,CS,sub=.9);bx('stone',m,4.25,.12,b-a,.35,.5,CS,sub=1);g.wall('brick',a,4.6,b,9.0,0,UP,BR,sub=.9);bx('stone',m,9.0,.12,b-a+.4,.5,.75,CS,sub=1);bx('stone',m,9.5,-.1,b-a+.2,.35,.6,CS,sub=1);bx('stone',m,0,.10,b-a,.5,.36,CS,skip='ub',sub=1)
        for q,(k1,k2) in zip(LO,((('soccer','boots'),('swim','goggles')) if s<0 else (('bread','fridge'),('dry','packs')))):
            for z_ in(-.22,): m1,*u=PIC[k1];w=q[2]-q[0];g.quad(m1,(q[0],q[1],-.9),(q[2],q[1],-.9),(q[2],q[3],-.9),(q[0],q[3],-.9),uv=UV(*u),sub=1.2);g.quad('glass',(q[0],q[1],-.12),(q[2],q[1],-.12),(q[2],q[3],-.12),(q[0],q[3],-.12),sub=99)
            for xx in np.linspace(q[0],q[2],5): bx('metal',xx,q[1],-.1,.11,q[3]-q[1],.12,DG,sub=2)
            for yy in(q[1],2.6,q[3]-.1): bx('metal',(q[0]+q[2])/2,yy,-.1,q[2]-q[0],.10,.12,DG,sub=2)
            bx('wood',(q[0]+q[2])/2,.4,-.5,q[2]-q[0],.14,.8,WD,sub=1);g.quad('plain',(q[0],q[3],0),(q[2],q[3],0),(q[2],q[3],-.9),(q[0],q[3],-.9),WH,sub=2) if 0 else None
            awning(g,q[0]-.2,q[2]-q[0]+.4,4.1,.1,'#1f6a3a',1.35,.75,'#2c8a4c')
        for q in UP:
            c=(q[0]+q[2])/2;w=q[2]-q[0];g.quad('lwin',(q[0],q[1],-.2),(q[2],q[1],-.2),(q[2],q[3],-.2),(q[0],q[3],-.2),uv=(0,0,1.5,1),sub=1.2);g.spandrel('brick',c,q[3]-w/2,w/2,q[3]+.01,0,12,BR);g.arch('stone',c,q[3]-w/2,w/2-.02,w/2+.34,-.2,.14,n=14,col=CS,key=1.4);[bx('stone',c+t*(w/2+.16),q[1],.0,.34,w*.33,.3,CS,sub=2) for t in(-1,1)];bx('stone',c,q[1]-.2,.1,w+.9,.2,.4,CS,sub=2)
        for x in(a+.2,b-.2): bx('stone',x,0,.1,1.1,9.4,.6,CS,skip='ub',sub=1)
        with g.push(m,0,-1.,pi):
            hw=(b-a)/2-.9;g.wall('brick',-hw,0,hw,7.4,0,[],BR,sub=.9);bx('stone',0,7.3,.1,2*hw,.3,.5,CS,sub=1.4);bx('stone',0,0,.08,2*hw,.4,.2,CS,skip='ub',sub=1.2)
            pass
        for t,kk in((-1,'swim' if s<0 else 'outdoor'),(1,'hoops' if s<0 else 'packs')): pass
        for t in(-1,1): marks['ads'].append([m+t*4.2,3.3,ZW-1.08,round(pi,4),3.0,3.3,'w']);bx('metal',m+t*4.2,1.55,-1.03,3.2,3.5,.08,DG,skip='f',sub=1.4)
        for t in(-1,1): poster(m+t*2.4,6.75,ZW-ZW+.06,0,3.,3.3,'w');marks['ads'][-1][2]=ZW+.11;lampw(m+t*2.4,8.5,.05,0)
        B(m,ZW-.5,(b-a)/2+.3,.62,0,-1,20)
    marks['signs'].append(['store',0,12.62,ZW+.24,0,13.4])
for s in(-1,1): bx('brick',s*(X1+.45),0,-1,.5,9.4,59.6,BR,sub=2.2);bx('stone',s*(X1+.45),9.2,-1,.9,.4,60,CS,sub=3)
bx('brick',0,0,ZB-.5,2*X1,8.6,.5,BR,skip='f',sub=3)
# ================= the place in front
ground('slabs',lambda z:0*z-35,lambda z:0*z+35,66,ZF+.4,'#f2dcc0',dz=.8,dt=.8)
fl4(-X1-1,X1+1,ZB-1,ZF+1.5);fl4(-34,34,ZF,66)
FX,FZ=13.5,46.
g.lathe('stone',FX,0,FZ,[(4.4,0),(4.4,.50),(4.5,.52),(4.5,.66),(4.0,.66),(3.95,.30)],44,CS);g.lathe('stone',FX,0,FZ,[(1.0,0),(.8,.4),(.42,.6),(.36,1.2),(1.5,1.45),(1.7,1.62),(1.6,1.66),(.3,1.5),(.26,2.0),(.7,2.15),(.66,2.2),(.001,2.2)],28,CS);marks['fountain']=[FX,2.2,FZ];marks['pool']=[FX,.46,FZ,4.0];C((FX,FZ,4.55,-1,1.2))
g.lathe('plain',FX,.28,FZ,[(4.05,0),(.001,.01)][::-1],36,'#2f8fa8')
def bed2(x,z,R,seed):
    rr=random.Random(seed);g.lathe('stone',x,0,z,[(R,0),(R,.46),(R-.32,.46),(R-.32,.34),(.001,.34)],28,CS)
    for i in range(int(R*R*2.2)): a=rr.random()*2*pi;q=(R-.7)*math.sqrt(rr.random());bush(g,x+q*cos(a),.62,z+q*sin(a),.42,.30,.42,rr.choice([[4],[4],[7],[4,7]]),12,rr,(.34,.5))
    bush(g,x,.8,z,R*.5,.7,R*.5,[0,1,10],30,rr);C((x,z,R+.05,-1,.6))
bed2(-14.,46.,2.6,1);bed2(-14.,58.,2.2,2);bed2(14,58.5,2.2,3)
leaftree(g,-14,0,46.,7.6,2.8,[0,1,10],r,150);leaftree(g,-14,0,58.,7.,2.6,[0,1,2],r,130);leaftree(g,14,0,58.5,7.,2.6,[0,1,10],r,130)
for i in range(6): cart(9.2+0*i,31.6+0*i+ (i*.42),0) if 0 else cart(-9.4-i*.44,31.7,-pi/2)
bx('metal',-10.4,0,31.15,3.6,1.0,.06,'#a8b0b8',sub=2);B(-10.6,31.6,1.9,.6,0,-1,1.1)
for i in range(5): x=-20.+i*1.0;g.tube('steel',[(x,0,37.4),(x,.8,37.4),(x,1.05,37.65),(x,1.05,37.95),(x,.8,38.2),(x,0,38.2)],.04,7,'#d0d6dc')
B(-18,37.8,2.2,.4,0,-1,1.)
for s in(-1,1): big_pot(s*8.4,30.6,1.15);big_pot(s*20.,30.5);big_pot(s*32.,31.)
for x,z in((-6.5,36),(6.5,36),(-6.5,48),(6.5,48),(-6.5,60),(6.5,60)): C(lantern(g,x,0,z,1.05))
for x,z,q in((-21,43.,pi/2),(-21,50.,pi/2),(21,52.,-pi/2),(21,40.,-pi/2)): bench(g,x,0,z,q);B(x,z,.4,.9);marks['sit'].append([x+sin(q)*.22,.24,z+cos(q)*.22,q])
# the green signs that say what is inside, and houses on both sides
for it in row(lambda z:0*z+35.4,64,29.5,1,[7.6,8.4,6.8],[2,3,2],1,[1,0,1]): put(it,8.6,5)
for it in row(lambda z:0*z-35.4,64,29.5,-1,[7.2,8.6,7.0],[3,2,3],4,[0,1,1]): put(it,8.6,9)
gate(0,65.6,0,70,pi,2);marks['gates']=[]
r2=random.Random(77)
for _ in range(90):
    a=r2.random()*2*pi;q=r2.uniform(64,96);x,z=q*cos(a),q*sin(a)+6
    if abs(x)<47 and -38<z<78: continue
    leaftree(g,x,-1.,z,r2.uniform(7,11),r2.uniform(2.6,3.6),r2.choice([[0,1,10],[0,1],[10,2]]),r2,26)
def big(R0,hg,c,k):
    A=np.linspace(0,2*pi,220);hs=hg*(.55+.25*np.sin(A*3+k)+.2*np.sin(A*8+k*2)+.1*np.sin(A*19+k));n=len(A);P=[(cos(a)*rr,y,sin(a)*rr) for rr,f in((R0,0),(R0*1.12,1.)) for a,y in zip(A,(-6+0*hs) if f==0 else hs)];F=[f for i in range(n-1) for f in((i,n+i+1,n+i),(i,i+1,n+i+1))];P=np.array(P);t=np.cross(P[F[0][1]]-P[F[0][0]],P[F[0][2]]-P[F[0][0]]);F=[(a,c_,b) for a,b,c_ in F] if t@-P[F[0][0]]<0 else F;g.add('plain',P,[(0,1,0)]*len(P),[(0,0)]*len(P),F,c)
big(170,20,'#7fae5c',1);big(330,52,'#7fa890',2.4);big(560,105,'#93b0c8',4.)
g.quad('forest',(-170,-1.2,170),(170,-1.2,170),(170,-1.2,-170),(-170,-1.2,-170),sub=20)
for it in range(26):
    a=r2.random()*2*pi;q=r2.uniform(105,150);x,z=q*cos(a),q*sin(a);w,d,h=r2.uniform(8,13),r2.uniform(7,9),r2.choice([6,9,9,12])
    with g.push(x,-1.2,z,r2.uniform(-.5,.5)+a):
        for k,(p,s) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('wing',(-p/2,0,s/2),(p/2,0,s/2),(p/2,h,s/2),(-p/2,h,s/2),r2.choice(['#f3dfb8','#f0cfa0','#f7ecd4','#e8b894']),uv=(0,0,round(p/3)/4,round(h/3)/4),sub=99)
        for t in(1,-1): q_=[(-w/2-.5,h,t*(d/2+.5)),(w/2+.5,h,t*(d/2+.5)),(w/2-2,h+2.6,0),(-w/2+2,h+2.6,0)];g.quad('roof',*(q_ if t>0 else [q_[1],q_[0],q_[3],q_[2]]),sub=99);q_=[(t*(w/2+.5),h,t*(d/2+.5)),(t*(w/2+.5),h,-t*(d/2+.5)),(t*(w/2-2),h+2.6,0)];g.tri('roof',*q_)
SUNRECT=(-36.,36.,-31.,67.,14)
def top_(x,z): return np.zeros_like(x)
top=top_
