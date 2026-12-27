exec(open('/home/claude/world/tools/hp_base.py').read())
SUN=[-.45,.85,.25];SUNC=[0,0,0];SKY=[.06,.09,.26];HOR=[.20,.22,.48];AMB=[.20,.20,.30];GND=[.07,.07,.10]
IRN,IR2='#8a88a0','#c0a898';CYA,PNK=(.12,.85,1.),(1.,.16,.75)
flat('conc',-14,14,-5.4,30.6,c='#5a5a68')
chain((-7.6,-4.6),(7.6,-4.6),3.6,'#7a7a84')
def tubel(x,y0,y1,z,hx,c,p=4.6,R=11): g.lathe('lamp',x,y0,z,[(.07,0),(.07,y1-y0)],10,hx);[bx('metal',x,y,z,.2,.10,.2,'#20222c',sub=9) for y in(y0-.08,y1)];[LL(x-math.copysign(.35,x),y0+(y1-y0)*t,z+.1,p,R,c) for t in(.25,.75)]
# the iron way over the heads: two tall piers, an arch between them
def pier(x,z,h=6.2,w=1.):
    bx('conc',x,0,z,w*1.5,1.1,w*1.5,'#b0a498',sub=.7);bx('steel',x,1.1,z,w*.8,h-1.1,w*.8,IRN,sub=.7)
    for sx in(-1,1):
        for sz in(-1,1): bx('steel',x+sx*w*.42,1.1,z+sz*w*.42,.14,h-1.1,.14,IR2,sub=.9)
    for y in np.arange(1.4,h,.7): [bx('plain',x+sx*w*.32,y,z+w*.42,.07,.07,.05,'#9a8a80',sub=9) for sx in(-1,0,1)]
    bx('steel',x,h-.35,z,w*1.25,.35,w*1.25,IR2,sub=.9)
for x in(-8.9,8.9): pier(x,-5.4,6.4,1.1);pier(x,-9.4,6.4,1.1)
for zz in(-4.95,-9.8):
    n=20;A=np.linspace(0,pi,n+1)
    for a,b in zip(A,A[1:]):
        p=(8.2*cos(a),2.9+3.2*sin(a),zz);q=(8.2*cos(b),2.9+3.2*sin(b),zz);g.bar('steel',p,q,.34,.40,IR2);m=(8.2*cos((a+b)/2),2.9+3.2*sin((a+b)/2)+.15);m[1]<6.0 and g.bar('steel',(m[0],m[1],zz),(m[0],6.3,zz),.10,.12,IRN)
    bx('steel',0,6.2,zz,40,.75,.36,IR2,sub=.9);bx('steel',0,6.9,zz,40,.12,.6,IRN,sub=1.2)
bx('steel',0,6.55,-7.4,40,.3,4.6,IRN,sub=1.4)
for x in np.arange(-19,19.1,1.9): bx('plain',x,6.28,-4.72,.10,.6,.10,'#a89888',sub=9)
for y in(7.5,7.95): g.tube('metal',[(-20,y,-5.0),(20,y,-5.0)],.035,6,IRN)
for x in np.arange(-20,20.1,1.6): g.bar('metal',(x,6.95,-5.0),(x,7.98,-5.0),.05,.05,IRN)
bx('steel',0,7.1,-6.24,26,2.4,.08,'#d8dce4',sub=1.);[(g.quad('lamp',(x-.85,8.15,-6.18),(x+.85,8.15,-6.18),(x+.85,8.95,-6.18),(x-.85,8.95,-6.18),'#d8a040',sub=1.),bx('plain',x+1.25,7.3,-6.17,.5,1.9,.04,'#707a88',sub=2)) for x in np.arange(-11.4,11.6,2.5)];bx('steel',0,7.05,-7.5,26,2.7,2.5,'#c8ccd4',sub=1.6);[LL(x,7.4,-3.6,2.4,8,(1.,.72,.42)) for x in(-10,-5,0,5,10)]
for x in(-5.2,5.2): g.lathe('lamp',x,5.0,-5.0,[(.001,0),(.13,.05),(.15,.2),(.06,.34)],10,'#ffb050');LL(x,4.8,-4.2,4.5,11,(1.,.62,.28))
# brick walls to both sides, with tubes of light on iron posts
def side(s,z0,z1,k):
    x=s*12.2;q=[(x,0,z0),(x,0,z1),(x,4.4,z1),(x,4.4,z0)];g.quad('brick',*(q if s>0 else q[::-1]) if 0 else (q if s<0 else q[::-1]),'#d87a60',sub=.55) if 0 else g.quad('brick',*((q[1],q[0],q[3],q[2]) if s<0 else q),'#e08468',sub=.5);bx('stone',x+s*.1,4.4,(z0+z1)/2,.7,.22,z1-z0,'#c8b8a8',sub=.8)
def post_(s,z,c,hx): bx('steel',s*11.6,0,z,.55,5.6,.55,IRN,sub=.7);bx('conc',s*11.6,0,z,1.,.7,1.,'#a89c90',sub=.7);tubel(s*11.22,1.5,4.6,z,hx,c)
for s in(-1,1): side(s,-5.4,0,0);side(s,0,12,1);side(s,12,24,2);side(s,24,30.6,3)
for z in(-2.6,12.): post_(-1,z,CYA,'#30c8e8');post_(1,z,PNK,'#e82a98')
for z in(4.,20.):
    post_(1,z,CYA,'#30c8e8') if z>10 else 0;post_(-1,z,PNK,'#e82a98') if z>10 else 0
for s in(-1,1):
    for z in(1.4,8.,16.,22.6 if s<0 else 23.):
        with g.push(s*12.1,0,z,-s*pi/2): bx('plain',0,1.9,.05,2.0,1.1,.12,'#3a3034',sub=1.);g.quad('lamp',(-.9,2.0,.12),(.9,2.0,.12),(.9,2.9,.12),(-.9,2.9,.12),'#e8b060',sub=1.)
        LL(s*11.6,2.4,z,1.1,6,(1.,.74,.40))
    for z in(-.6,.1): drum(s*11.4,z,['#4a6a80','#d8902c'][z>0])
    for z in(10.,17.6): drum(s*11.5,z,'#d8902c');drum(s*11.5,z+.7,'#5a6878')
    P=[(s*11.95,0.,6.4),(s*11.95,2.8,6.4),(s*11.95,3.1,6.7),(s*11.95,3.1,9.4),(s*11.95,3.4,9.7),(s*11.95,5.,9.7)];g.tube('metal',P,.13,9,'#8a8a94')
    for z in np.arange(3,22,.75): 
        for i in range(2): pass
    for i in range(2):
        for z0 in(2.6,12.9): bx('wood',s*(10.6+i*.7),.38*(i+1)-.07,z0+3,.5,.08,5.6,'#a87850',sub=.8);[bx('steel',s*(10.6+i*.7),0,z0+3+q,.08,.38*(i+1)-.07,.4,IRN,sub=2) for q in(-2.5,0,2.5)];[sit(s*(10.6+i*.7),.38*(i+1),z,-s*pi/2,.62) for z in np.arange(z0+.5,z0+5.7,.66)]
    bulbs((s*11.3,5.3,0),(s*11.3,5.3,12),16,.9,1.2);bulbs((s*11.3,5.3,12),(s*11.3,5.3,24),16,.9,1.2)
for a,b in((0,0),(12,12)): bulbs((-11.3,5.4,a),(11.3,5.4,b+6),26,1.3,1.4);bulbs((11.3,5.4,a+6),(-11.3,5.4,b+12),26,1.3,1.4)
# the town behind the water
OR_=OR;rl=random.Random(8)
for i,(x,w,f,z) in enumerate(((-34,12,4,-34),(-21,11,3,-30),(-9.5,8,2,-38),(1.,8,3,-42),(10.,10,3,-32),(21,12,4,-30),(34,11,5,-36))): loft((x,z),(x+w,z),9.,f,0.,0.,i,fh=3.4,sides=(1,1,1))
tank(13.5,11.4,-37,1.3);[g.lathe('brick',x,0,-41,[(1.1,0),(.8,17),(.95,17.1),(.95,17.8)],14,'#c07860',uvs=5) for x in(-15.5,-12.6)]
for i in range(26):
    x=rl.uniform(-95,95);h=rl.uniform(16,46);w=rl.uniform(7,13);z=-90-rl.uniform(0,40)
    with g.push(x,-2,z): g.quad('nwing',(-w/2,0,0),(w/2,0,0),(w/2,h,0),(-w/2,h,0),'#a8b8ff',uv=(0,0,w/14,h/28),sub=9);bx('plain',0,0,-4,w,h+.5,7.9,'#141c40',sub=9)
for x in np.arange(-30,31,6.): g.lathe('metal',x,-.8,-24,[(.08,0),(.05,3.4)],6,'#2a2c38');g.lathe('lamp',x,2.6,-24,[(.2,0),(.2,.34),(.001,.4)],8,'#ffb050');LL(x,2.4,-24,2.,9,(1.,.62,.28))
bx('conc',0,-2.4,-26,90,1.7,4,'#6a6878',sub=3);side(1,30.4,30.6,0)
for i in range(3): loft((-12.+8*(i+1),30.8),(-12.+8*i,30.8),8.,[2,3,2][i],0.,0.,i,fh=3.4,sides=(0,0,0))
marks['water']=-1.4;marks['farat']=70
