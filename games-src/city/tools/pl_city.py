# City Stadium: two rings of blue seats, a white roof, light bars and the towers of the city behind the open corner.
import stadlib; from stadlib import *
SUN=[-.45,.85,.25];SUNC=[0,0,0];SKY=[.05,.07,.17];HOR=[.08,.09,.18];AMB=[.10,.11,.15];GND=[.07,.12,.06];LIGHTS=lights
A0,B0,RC=20.4,30.2,9.
def path(off,n=None):   # around the pitch, against the clock seen from above, from the middle of the open corner
    a,b,rc=A0+off,B0+off,RC+off;P=[]
    S=[('l',(a,0),(a,-(b-rc))),('c',(a-rc,-(b-rc)),0,-pi/2),('l',(a-rc,-b),(-(a-rc),-b)),('c',(-(a-rc),-(b-rc)),-pi/2,-pi),('l',(-a,-(b-rc)),(-a,b-rc)),('c',(-(a-rc),b-rc),pi,pi/2),('l',(-(a-rc),b),(a-rc,b)),('c',(a-rc,b-rc),pi/2,0),('l',(a,b-rc),(a,0))]
    return S,a,b,rc
KL={'l':None}
def ringpts(off):   # the same number of points at every width, so that rows fit to each other
    S,a,b,rc=path(off);P=[]
    for s in S:
        if s[0]=='l':
            p,q=np.array(s[1],float),np.array(s[2],float);n=14 if abs(s[1][0]-s[2][0])<.01 and abs(s[1][1]*s[2][1])<.01 else (28 if abs(s[1][0]-s[2][0])<.01 else 16)
            for i in range(n): P.append(p+(q-p)*i/n)
        else:
            c=np.array(s[1],float)
            for i in range(12): t=s[2]+(s[3]-s[2])*i/12;P.append(c+rc*np.array([cos(t),sin(t)]))
    P.append(P[0]);return np.array(P)
N_=len(ringpts(0));BASE_=ringpts(0);ARCL=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(ringpts(6.),axis=0),axis=1))])
ang=np.arctan2(BASE_[:,1],BASE_[:,0]);GAP=lambda i:.60<np.arctan2(BASE_[i%(N_-1)][1]*.68,BASE_[i%(N_-1)][0])<1.02   # the open corner
def strip(mat,o0,y0,o1,y1,c,idx=None,vs=None,us=None,flip=0,lit=None):   # a ribbon between two widths
    p,q=ringpts(o0),ringpts(o1);idx=range(N_-1) if idx is None else idx;run=[];z=SIZE.get(mat,1);L=ARCL if us is None else ARCL*us;w=math.hypot(o1-o0,y1-y0)
    P=[];U=[];F=[]
    for i in idx:
        k=len(P)
        for j in(i,i+1): P+= [(p[j][0],y0,p[j][1]),(q[j][0],y1,q[j][1])];U+=[(L[j]/(z if us is None else 1),0),(L[j]/(z if us is None else 1),w/z if vs is None else vs)]
        F+=[(k,k+1,k+3),(k,k+3,k+2)]
    if not P: return
    P=np.array(P,float);F=np.array(F);t=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);ce=P[F[0]].mean(0);want=np.array([-ce[0],0,-ce[2]])/np.hypot(ce[0],ce[2])*(1 if y1>=y0 else -1)*abs(y1-y0)+np.array([0,abs(o1-o0)+1e-3,0])
    if flip: want=-want
    if (t[0]@want)<0: F=F[:,::-1]
    t=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);n=np.zeros_like(P)
    for a in range(3): np.add.at(n,F[:,a],t)
    n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;g.add(mat,P,n,U,F,c)
BL='#1f4fd0';AI=[i for i in range(N_-1) if int(ARCL[i]/9.4)!=int(ARCL[i+1]/9.4)]   # where the stairs go up
def rows(o0,y0,n,tr,ri,dens,gap,seed):
    rs=random.Random(seed);ok=[i for i in range(N_-1) if not(gap and GAP(i))]
    for k in range(n):
        o,y=o0+k*tr,y0+k*ri;strip('conc',o,y,o+tr,y,'#5a6a8a',ok);strip('conc',o,y-ri,o,y,'#46546e',ok);S=[i for i in ok if i not in AI]
        strip('seatw',o+tr*.50,y+.03,o+tr*.74,y+.50,BL,S,vs=1,us=1/2.2)
        a=ringpts(o+tr*.55)
        for i in S:
            p,q=a[i],a[i+1];l=np.linalg.norm(q-p);m=int(l/.55)
            for j in range(m):
                if rs.random()<dens: t=(j+.5)/m;d=p+(q-p)*t;seats.append([round(float(d[0]),2),round(y+.40,2),round(float(d[1]),2),round(math.atan2(-d[0],-d[1]),2)])
        for i in AI:
            if i in ok:
                p,q=a[i],a[i+1];m=(p+q)/2;v=(q-p)/np.linalg.norm(q-p)
                for s in(-.46,.46): bx('lamp',m[0]+v[0]*s,y+.02,m[1]+v[1]*s,.10,.05,.10,'#ffd9a0',sub=9)
strip('grass',-.9,-.01,.5,-.01,'#d8f0c0',flip=0);strip('conc',.45,0,.45,1.12,'#22366e');strip('plain',.40,1.12,.62,1.12,'#dfe6f2')
rows(.6,1.0,11,.80,.40,.50,0,3)
O1=.6+11*.80;Y1=1.0+11*.40
strip('conc',O1,Y1,O1+2.6,Y1,'#5a6a8a');strip('lwin',O1+2.6,Y1,O1+2.6,Y1+2.5,'#ffe2b8',vs=1,us=1/3.)
OU=O1-.2;YU=Y1+3.1;UP=[i for i in range(N_-1) if not GAP(i)]
strip('plain',OU+.10,YU-1.0,OU+.10,YU-.62,'#e8eef8',UP);strip('lamp',OU,YU-.62,OU,YU-.06,'#0a6a92',UP);strip('plain',OU+.02,YU-.06,OU+.02,YU+.34,'#e8eef8',UP);strip('plain',OU,YU+.34,OU+.3,YU+.34,'#e8eef8',UP);strip('conc',OU+2.8,YU-1.0,OU,YU-1.0,'#3a4866',UP,flip=1)
rows(OU+.3,YU+.05,13,.78,.54,.46,1,4)
O2=OU+.3+13*.78;Y2=YU+13*.54;strip('conc',O2,Y2,O2+1.6,Y2,'#5a6a8a',UP);strip('lwin',O2+1.6,Y2,O2+1.6,Y2+2.4,'#ffe2b8',UP,vs=1,us=1/3.)
strip('conc',O1+2.6,Y1+2.5,O1+2.6,Y1+3.4,'#22366e',[i for i in range(N_-1) if GAP(i)])
# the roof: white skin, ribs below, a rim with the lights
WHT='#f2f5fb';RF=[(O2+3.4,Y2-3),(O2+4.2,Y2+3.2),(O2+1.5,Y2+5.9),(O2-6,Y2+7.6),(5.2,Y2+7.2),(3.9,Y2+6.5)];GR=[i for i in range(N_-1) if not GAP(i)]
for (a,b),(c,d) in zip(RF,RF[1:]): strip('plain',a,b,c,d,WHT,GR,flip=0);
RU=[(O2+3.0,Y2+2.6),(O2+1.0,Y2+5.2),(O2-6,Y2+6.9),(5.2,Y2+6.6),(3.9,Y2+6.4)]
for (a,b),(c,d) in zip(RU,RU[1:]): strip('plain',a,b,c,d,'#c9d4ea',GR,flip=1)
strip('plain',3.9,Y2+6.4,3.9,Y2+7.0,WHT,GR);strip('lamp',3.86,Y2+6.62,3.86,Y2+6.74,'#2a5a7a',GR)
pr={o:ringpts(o) for o in(3.9,5.2,O2-6,O2+1.0,O2+1.2,(5.2+O2-6)/2)};bm=marks.setdefault('beam',[]);gl=marks.setdefault('glow',[]);acc=-3
for i in GR:
    if ARCL[i]-acc<8.6 or GAP(i-1) or GAP(i+1): continue
    acc=ARCL[i];q=lambda o,y:(pr[o][i][0],y,pr[o][i][1]);m=(5.2+O2-6)/2
    top=[q(3.9,Y2+6.5),q(m,Y2+6.75),q(O2-6,Y2+6.9),q(O2+1.0,Y2+5.2)];low=[q(5.2,Y2+5.2),q(m,Y2+4.3),q(O2-6,Y2+3.9),q(O2+1.2,Y2+1.2)]
    [g.bar('plain',a,b,.20,.24,'#ffffff') for a,b in list(zip(low,low[1:]))+[(top[0],low[0])]];[g.bar('plain',a,b,.11,.12,'#ffffff') for a,b in((low[0],top[1]),(top[1],low[1]),(low[1],top[2]),(top[2],low[2]),(low[2],top[3]))]
    g.bar('plain',low[3],q(O2+1.2,Y2),.24,.24,'#ffffff')
    e=ringpts(5.0);p,n2=e[i],e[i+1];v=(n2-p)/np.linalg.norm(n2-p);c=np.array([p[0],Y2+5.0,p[1]]);inn=np.array([-p[0],0,-p[1]])/np.hypot(*p)
    with g.push(c[0],c[1],c[2],math.atan2(inn[0],inn[2])):
        bx('metal',0,.0,-.05,4.2,.95,.25,'#8a94a8',sub=2)
        for a in range(7):
            for b in(0,1): bx('lamp',-1.74+a*.58,.10+b*.42,.09,.46,.34,.04,'#ffffff',sub=9)
    k=c+inn*1.2;lights.append((k[0],k[1]-.4,k[2],62,66,76,58));lights.append((k[0]-inn[0]*6,Y2+3.6,k[2]-inn[2]*6,1.5,1.6,2.0,15))
    gl.append([round(float(c[0]+inn[0]*.4),2),round(float(c[1]+.4),2),round(float(c[2]+inn[2]*.4),2),11,'#cfe2ff',.34]);t=c+inn*15;bm.append([round(float(x),2) for x in(c[0],c[1]+.4,c[2],t[0],2.,t[2])]+[1.9,6.5,.07])
# ---- the city
strip('slabs',O2+3.4,-.05,60,-.05,'#3a4258');rs=random.Random(8);used=[]
for i in range(420):
    a=rs.uniform(0,2*pi);D=rs.uniform(95,330);x,z=cos(a)*D,sin(a)*D*1.1;gap=.42<a<1.12;w=rs.uniform(11,20)
    if any(math.hypot(x-p,z-q)<w*1.25+4 for p,q in used): continue
    used.append((x,z));h=rs.uniform(34,96) if gap else rs.uniform(18,52);h*=1+(D<130)*-.25;c=rs.choice(['#ffffff','#dfe8ff','#ffe8d0']);d=w*rs.uniform(.7,1.)
    with g.push(x,-1,z,rs.uniform(0,pi/2)):
        for k,(p,q) in enumerate(((w,d),(d,w),(w,d),(d,w))):
            with g.push(0,0,0,k*pi/2): g.quad('nwing',(-p/2,0,q/2),(p/2,0,q/2),(p/2,h,q/2),(-p/2,h,q/2),c,uv=(k*.25,0,k*.25+round(p/2.6)/4,round(h/2.8)/4),sub=99)
        g.quad('plain',(-w/2,h,d/2),(w/2,h,d/2),(w/2,h,-d/2),(-w/2,h,-d/2),'#2a3248',sub=99)
        if h>60: bx('lamp',0,h,0,w*.82,.5,d*.82,'#ffb45a',sub=99);bx('plain',0,h+.5,0,w*.55,5,d*.55,'#2c3650',sub=99);bx('lamp',0,h+5.5,0,.5,3,.5,'#ff5040',sub=99)
marks.update(seats=seats,farat=80,cell=34)
SUNRECT=(-22.,22.,-32.,32.,2)
def top(x,z): return np.zeros_like(x)+30
