exec(open('/home/claude/world/tools/hp_base.py').read())
SUN=[0,1,.1];SUNC=[0,0,0];SKY=[.05,.06,.12];HOR=[.06,.07,.14];AMB=[.30,.30,.42];GND=[.10,.08,.06];BL='#2a5ae8';bm=marks.setdefault('beam',[])
X1=11.;Z0,Z1=-5.6,30.4
flat('hwood',-9.9,9.9,-4.6,29.4,c='#e2b078');[flat('plain',a,b,c,d,-.02,'#1c2c58',1.2) for a,b,c,d in((-X1-1,-9.9,Z0-1,Z1+1),(9.9,X1+1,Z0-1,Z1+1),(-9.9,9.9,Z0-1,-4.6),(-9.9,9.9,29.4,Z1+1))]
# a ring of seats round the hall: a box with cut corners, in three storeys
def ring(off):
    a,z0,z1,c=X1+off,Z0-off,Z1+off,3.4+off*.55;return [(-a,0.),(-a,z0+c),(-a+c,z0),(a-c,z0),(a,z0+c),(a,0.),(a,12.),(a,24.),(a,z1-c),(a-c,z1),(-a+c,z1),(-a,z1-c),(-a,24.),(-a,12.),(-a,0.)]
def band(mat,o0,y0,o1,y1,c,uv=None,sub=1.):
    P,Q=ring(o0),ring(o1)
    for (a,b,d,e) in zip(P,P[1:],Q,Q[1:]):
        if abs(a[0]-b[0])+abs(a[1]-b[1])<.01: continue
        q=[(b[0],y0,b[1]),(a[0],y0,a[1]),(d[0],y1,d[1]),(e[0],y1,e[1])];n=np.cross(np.array(q[1])-q[0],np.array(q[2])-q[0]);ce=np.array([0,0,12.])-np.array(q[0]);ok=n@np.array([ce[0],8*(o1!=o0),ce[2]])>0;q=q if ok else [q[1],q[0],q[3],q[2]];l=math.hypot(b[0]-a[0],b[1]-a[1]);g.quad(mat,*q,c,sub=sub,**(dict(uv=(0,0,round(l/uv[0]),uv[1])) if uv else {}))
def tier(o0,y0,n,tr,ri,col,p):
    for i in range(n):
        a=o0+i*tr;y=y0+i*ri;band('seat' if 0 else 'plain',a,y,a,y+ri,col,sub=1.2);band('plain',a,y+ri,a+tr,y+ri,'#34508c',sub=1.2)
        R_=ring(a+tr*.5)
        for u,v in zip(R_,R_[1:]):
            l=math.hypot(v[0]-u[0],v[1]-u[1]);k=int(l/.66)
            if k<1: continue
            ry=math.atan2(-(u[0]+v[0])/2,12-(u[1]+v[1])/2) if abs(u[0]-v[0])>.01 and abs(u[1]-v[1])>.01 else (0. if u[1]<0 and abs(u[1]-v[1])<.01 else pi if abs(u[1]-v[1])<.01 else (pi/2 if u[0]<0 else -pi/2))
            for j in range(k):
                t=(j+.5)/k;x,z=u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t
                if int((x*1.0+z*1.3+200)/.66)%15==0: g.lathe('lamp',x,y+ri+.02,z,[(.05,0),(.05,.05)],5,'#e89040') if i%2==0 else 0;continue
                r.random()<p and seats.append([round(x,2),round(y+ri+.02,2),round(z,2),round(ry,2)])
band('plain',0,0,0,.95,'#16244c',sub=.9);band('lamp',-.02,.30,-.02,.72,'#1e50d8',sub=3.)
tier(.1,.75,7,.86,.42,'#2c4a94',.80);O=6.2;Y=3.9
band('plain',O,Y,O,Y+1.4,'#131f44',sub=1.);band('lamp',O-.05,Y+.35,O-.05,Y+1.0,'#1e50d8',sub=3.);tier(O+.1,Y+1.2,6,.86,.52,'#2c4a94',.62);O2=O+5.4;Y2=Y+4.5
band('plain',O2,Y2,O2,Y2+1.5,'#131f44',sub=1.);band('lamp',O2-.05,Y2+.4,O2-.05,Y2+1.1,'#1e50d8',sub=3.);tier(O2+.1,Y2+1.3,4,.86,.6,'#24407e',.45);band('plain',O2+3.6,Y2+3.6,O2+3.6,18,'#0c1430',sub=3.)
# the roof: trusses, rows of lamps with their light in the air
g.quad('plain',(-31,18,Z0-20),(31,18,Z0-20),(31,18,Z1+20),(-31,18,Z1+20),'#0c1226',sub=5);TR='#6a4a3a'
for z in(-8,0,8,16,24,32):
    for y in(14.6,16.4): g.bar('steel',(-28,y,z),(28,y,z),.24,.24,TR)
    for i in range(14): x=-28+i*4;g.bar('steel',(x,14.6 if i%2 else 16.4,z),(x+4,16.4 if i%2 else 14.6,z),.13,.13,TR)
for x in(-20,-10,10,20): g.bar('steel',(x,14.6,-16),(x,14.6,40),.22,.22,TR)
for s in(-1,1):
    for z in(-3.,4,12,20,27.):
        x=s*13.;bx('metal',x,12.9,z,.5,.3,3.0,'#20242e',sub=2)
        for i in range(5):
            for j in(0,1): g.lathe('lamp',x-s*(.1+.3*j),12.62,z-1.2+i*.6,[(.001,0),(.17,.03),(.2,.2)],10,'#fff4e0')
        LL(x-s*2,11.6,z,16.,30,(1.,.95,.88));bm.append([x,12.6,z,s*3.5,0.,z+(z-12)*-.12,.3,2.6,.10])
for z in(6,18): LL(0,11,z,14.,26,(1.,.93,.84))
# the box of screens over the middle
with g.push(0,8.6,12.4):
    for k in range(4):
        with g.push(0,0,0,k*pi/2): 
            w=3.0;g.quad('plain',(-w,0,2.9),(w,0,2.9),(w+.5,2.7,3.4),(-w-.5,2.7,3.4),'#1c3ea8',sub=1.);[g.bar('lamp',(-a,y,b+.03),(a,y,b+.03),.10,.10,'#e88028') for a,y,b in((w,0,2.9),(w+.5,2.7,3.4))];p=[(w,0,2.9),(2.9,0,2.9) if 0 else (w,0,2.9)]
            # a star and a ball on it
            P=[(0,1.35,3.17)]+[(( .95 if i%2==0 else .42)*sin(i*pi/5)-1.7,1.35+(.95 if i%2==0 else .42)*cos(i*pi/5),3.13+.18*((.95 if i%2==0 else .42)*cos(i*pi/5)+0)/1.0+.06) for i in range(10)];P[0]=(-1.7,1.35,3.19);g.add('lamp',P,[(0,0,1)]*11,[(0,0)]*11,[(0,(i+1)%10+1,i+1) for i in range(10)],'#e8a030',0)
            P=[(1.7,1.35,3.19)]+[(1.7+.9*cos(t),1.35+.9*sin(t),3.19+.16*sin(t)) for t in np.linspace(0,2*pi,25)[:-1]];g.add('lamp',P,[(0,0,1)]*25,[(0,0)]*25,[(0,i+1,(i+1)%24+1) for i in range(24)],'#d8601c',0)
    g.quad('plain',(-3,0,-2.9),(3,0,-2.9),(3,0,2.9),(-3,0,2.9),'#141c38',sub=1.);[g.lathe('lamp',x,-.03,z,[(.001,0),(.14,.01),(.14,.03)],8,'#ffc070') for x in(-2,0,2) for z in(-2,0,2)];[g.bar('metal',(x,2.7,z),(x,8,z),.08,.08,'#20242e') for x in(-2,2) for z in(-2,2)]
