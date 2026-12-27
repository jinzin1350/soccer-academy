exec(open('/home/claude/world/tools/hp_base.py').read())
SUN=[.62,.60,-.12];SUNC=[1.5,1.28,.92];SKY=[.75,.90,1.25];HOR=[1.25,1.2,1.1];AMB=[.74,.72,.66];GND=[.40,.40,.34]
flat('slabs',-16,16,-4.4,30.6,c='#b8b0a8')
chain((-9.7,-4.2),(9.7,-4.2),3.5,ivy=2.6)
bx('conc',0,0,-4.45,19.6,.34,.5,'#e0dcd4',sub=1.)
for i in range(30): x=r.uniform(-9.2,9.2);abs(x)>.9 and bush(g,x,.62,-4.75+r.uniform(-.1,.15),.55,.34,.35,r.choice([(9,2),(7,7),(8,2),(6,2),(12,12),(9,9)]),12,r,(.3,.48))
def kinds(i): return [('brick','#e88a70','#c8dcff'),('brick','#f4d49a','#ffffff'),('brick','#d87a68','#ffe0b0'),('brick','#f0b890','#c8e0d0')][i%4]
# left: steps of stone under a painted wall, houses with ivy
def mural_(z0,z1,h=4.6):
    x=-12.9;n=1;g.quad('brick',(x,0,z1),(x,0,z0),(x,h,z0),(x,h,z1),'#ee8a50',sub=.6)
    with g.push(x+.02,0,(z0+z1)/2,pi/2):   # looks to the court (+x)
        L_=(z1-z0)/2
        for cx,cy,R_,c in((-L_*.62,1.2,2.0,'#3a7ab8'),(-L_*.25,3.2,1.1,'#fbe8c8'),(L_*.12,1.0,1.7,'#f06a28'),(L_*.5,2.2,1.5,YL),(L_*.82,.6,1.6,'#3a7ab8'),(L_*.62,3.6,.8,'#fbe8c8')):
            P=[(max(-L_,min(L_,cx+R_*cos(t))),max(0,min(h,cy+R_*sin(t)))) for t in np.linspace(0,2*pi,33)[:-1]];z=.004+.004*n;n+=1;g.add('brick',[(cx,cy,z)]+[(a,b,z) for a,b in P],[(0,0,1)]*33,[(cx/1.25,cy/1.25)]+[(a/1.25,b/1.25) for a,b in P],[(0,k+1,(k+1)%32+1) for k in range(32)],c,0)
    bx('stone',x-.1,h,(z0+z1)/2,.5,.16,z1-z0,STONE,sub=1.)
    for i in range(int((z1-z0)*2.2)): z=r.uniform(z0,z1);bush(g,x+.05,h-abs(r.gauss(0,.7)),z,.22,.45,.55,(2,12,1),10,r,(.3,.55))
mural_(0,24);mural_(-4.4,0);mural_(24,30.6)
for i in range(3):
    x=-10.45-i*.8;h=.42*(i+1)
    for z0,z1 in((-3.4,0),(0,24)): bx('conc',x,0,(z0+z1)/2,.82,h,z1-z0,'#e8e2d6',sub=.7)
    for z in np.arange(.7,23.6,.68): sit(x,h,z,pi/2,.45)
for i in range(3):
    with at_(-13.3-0,8*i+4,pi/2,7.98) if 0 else g.push(-13.4,0,8*i+8,pi/2): m,c,sh=kinds(i);house(g,7.96,8.,3,m,c,0,gh=3.4,seed=i+3,roof=1.2,base=.2,shut=sh,bal=1)
# right: houses with iron stairs, a cart
chain((9.9,0),(9.9,24),3.2,ivy=.9);chain((9.9,-4.2),(9.9,0),3.2,ivy=1.);chain((-9.9,24),(-9.9,29.4),3.2);chain((9.9,24),(9.9,29.4),3.2)
for i in range(3):
    with g.push(13.4,0,8*i,-pi/2):
        m,c,sh=kinds(i+1);house(g,7.96,8.,3,m,c,1,gh=3.4,seed=i+9,aw=['#2f8a7a','#e8a03a','#c8402c'][i],roof=1.2,base=.2,shut=sh,bal=1)
        if i!=1: g.push(0,0,.05);fesc(4.,1,3,3.1);g.pop()
    leaftree(g,11.4,0,8*i+4,8.2,3.3,[0,1,0],r,190,trunk='#7a5a3c')
for z in(2,14): leaftree(g,-12.1 if 0 else -13.1,3.,z,7.,3.2,[0,1,0],r,150,trunk='#7a5a3c')
def cart(x,z,ry):
    with g.push(x,0,z,ry):
        bx('plain',0,.55,0,1.7,.75,.85,YL,sub=.6);bx('metal',0,1.3,0,1.85,.06,.98,'#c8d0d8',sub=1.);g.lathe('plain',0,.90,.44,[(.001,-.0),(.24,.0)],4,OR) if 0 else 0
        for s in(-1,1): g.tube('metal',[(.35+.38*cos(t),.40+.38*sin(t),s*.5) for t in np.linspace(0,2*pi,19)],.035,6,'#20242c');[g.bar('metal',(.35,.40,s*.5),(.35+.36*cos(t),.40+.36*sin(t),s*.5),.02,.02,'#8a929c') for t in np.linspace(0,2*pi,9)[:-1]]
        bx('metal',-.65,0,0,.06,.55,.06,'#20242c');g.lathe('plain',0,1.3,0,[(.03,0),(.03,1.5)],7,'#f4f0e8');n=12
        for k in range(n): a0,a1=2*pi*k/n,2*pi*(k+1)/n;c=YL if k%2 else '#ffffff';A=(1.4*cos(a0),2.45,1.4*sin(a0));Bq=(1.4*cos(a1),2.45,1.4*sin(a1));T=(0,3.0,0);g.tri('plain',Bq,A,T,c);g.tri('plain',A,Bq,(0,2.97,0),c)
        for k in range(4): g.lathe('metal',-.6+k*.24,1.36,.1,[(.09,0),(.09,.2),(.001,.21)],10,'#b8c0c8')
        g.lathe('glass',.45,1.36,.1,[(.26,0),(.22,.24),(.001,.34)],14,'#ffffff')
cart(8.6,-2.6,-.7)
# behind the ring: trees, houses, tanks on the roofs
for i,(x,w) in enumerate(((-25,8),(-16.9,8),(-8.8,7),(-1.7,7),(5.4,8),(13.5,8),(21.6,8))):
    with g.push(x,0,-13.5-(i%2)*1.2,0): m,c,sh=kinds(i);house(g,w,8.,[3,2,3,2,2,3,2][i],m,c,1,gh=3.4,seed=i+31,aw=AWN[i%len(AWN)],roof=1.2,base=.2,shut=sh,bal=1);i in(0,5) and (g.push(0,0,.05),fesc(4.,1,3,3.1),g.pop())
flat('cobble',-30,30,-13.5,-4.7,-.02,'#c8b8ac',1.2)
for x,h in((-10.6,9.5),(-6.4,8),(-3.,7.2),(3.4,7.4),(7.,8.2),(11.4,9)): leaftree(g,x,0,-7.2-r.uniform(0,1.6),h,h*.40,[0,1,0],r,230,trunk='#7a5a3c')
tank(9.5,10.6,-18,1.2);tank(-13,13.4,-18,1.1)
for i,x in enumerate((-12.5,-4.3,3.9)):
    with g.push(x+8,0,33.5,pi): m,c,sh=kinds(i+2);house(g,8,8.,[2,3,2][i],m,c,1,gh=3.4,seed=i+51,aw=AWN[i%len(AWN)],roof=1.2,base=.2,shut=sh,bal=1)
chain((-9.9,29.4),(9.9,29.4),3.4,ivy=1.5);[leaftree(g,x,0,31.4,7.6,3.,[0,1],r,150) for x in(-9,-1,8)]
