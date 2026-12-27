exec(open('/home/claude/world/tools/hp_base.py').read())
SUN=[-.72,.56,-.30];SUNC=[1.5,1.18,.78];SKY=[.62,.72,.95];HOR=[1.0,.95,.85];AMB=[.95,.80,.64];GND=[.55,.48,.36]
BOX=[(-12.7,12.7,-1,9.4,-5.8,29.8,(.34,.29,.23))]
X1,Z0,Z1,HE,RH=12.6,-5.6,29.6,6.4,9.6;CR='#f8dcb4';NB='#3c5c9c';DK2='#2a2f38'
flat('hwood',-X1,X1,Z0,Z1,c='#e2b078')
# the wall with the high windows: real holes, the sun comes in
def grid(x,y0,y1,z0,z1,nz,ny):
    for i in range(nz+1): bx('plain',x,y0,z0+(z1-z0)*i/nz,.10,y1-y0,.07 if i%nz else .16,DK2,sub=1.)
    for j in range(ny+1): bx('plain',x,y0+(y1-y0)*j/ny-.035,(z0+z1)/2,.10,.07 if j%ny else .14,z1-z0,DK2,sub=1.)
def longwall(s,holes):
    with g.push(s*X1,0,12,-s*pi/2):   # +z looks into the hall; local x = s*(z-12)
        a,b=Z0-12,Z1-12
        H=[(min(s*h[0],s*h[1]),h[2],max(s*h[0],s*h[1]),h[3]) for h in holes];xa,xb=min(s*a,s*b),max(s*a,s*b)
        lo=[h for h in H if h[1]<1.9]
        g.wall('brick',xa,0,xb,1.9,0,[(h[0],h[1],h[2],1.9) for h in lo],NB,sub=.7);g.wall('plaster',xa,1.9,xb,HE+.12,0,[(h[0],max(h[1],1.9),h[2],h[3]) for h in H],CR,sub=.7)
        for h in H: 
            for q in(((h[0],h[1],-.4),(h[0],h[1],0),(h[0],h[3],0),(h[0],h[3],-.4)),((h[2],h[1],0),(h[2],h[1],-.4),(h[2],h[3],-.4),(h[2],h[3],0)),((h[0],h[3],0),(h[2],h[3],0),(h[2],h[3],-.4),(h[0],h[3],-.4)),((h[0],h[1],-.4),(h[2],h[1],-.4),(h[2],h[1],0),(h[0],h[1],0))): g.quad('plaster',*q,CR,sub=.8)
W1=[(-15.6,-13.2,1.5,5.9)]+[(-12+6*k+.8,-12+6*k+5.2,1.5,5.9) for k in range(4)]+[(12.8,16.4,1.5,5.9)]
longwall(-1,W1);[grid(-X1-.2,h[2],h[3],h[0]+12,h[1]+12,max(2,round((h[1]-h[0])/1.1)),4) for h in W1]
W2=[(-12+6*k+1,-12+6*k+5,4.5,5.9) for k in range(4)];longwall(1,W2);[grid(X1+.2,h[2],h[3],h[0]+12,h[1]+12,4,1) for h in W2]
# the ends with their gables
for z,s in((Z0,1),(Z1,-1)):
    with g.push(0,0,z,0 if s>0 else pi):
        g.quad('brick',(-X1,0,0),(X1,0,0),(X1,1.9,0),(-X1,1.9,0),NB,sub=.7);g.quad('plaster',(-X1,1.9,0),(X1,1.9,0),(X1,HE+.1,0),(-X1,HE+.1,0),CR,sub=.7);n=16
        for i in range(n): a=-X1+2*X1*i/n;b=a+2*X1/n;f=lambda q:HE+.14+(RH-HE)*(1-abs(q)/X1);g.quad('plaster',(a,HE,0),(b,HE,0),(b,f(b),0),(a,f(a),0),CR,sub=.9)
        for i in range(8): a=-4.8+i*1.2;bx('plain',a+.6,.12,.09,1.17,2.0,.16,'#3a5ca8',sub=.5)
        bx('plain',0,.08,.05,9.8,2.1,.06,'#28468a',sub=1.)
        [rope((q0,3.9,.12),(q1,3.9,.12),9,flagt((OR,YL,NAVY)),.55) for q0,q1 in((-11.6,-5.),(5.,11.6))]
    # racks with balls
    for s2 in((-1,1) if s>0 else (1,)):
        with g.push(s2*7.9,0,z+s*.55,0 if s>0 else pi):
            for a in(-.8,.8): bx('metal',a,.08,0,.06,1.5,.06,'#9aa4b0',sub=2);bx('metal',a,.08,.0,.05,.05,.5,'#9aa4b0',sub=2)
            for y in(.28,.78,1.28): bx('metal',0,y-.03,0,1.7,.04,.36,'#9aa4b0',sub=2);[g.lathe('plain',-.6+i*.40,y,0,[(.001,0),(.10,.03),(.15,.10),(.155,.155),(.15,.21),(.10,.28),(.001,.31)],12,'#e8702a') for i in range(4)]
# wooden seats on both sides
for s in(-1,1):
    for i in range(3):
        x=s*(10.25+i*.72);h=.42*(i+1)
        for k in range(4): zz=3+6*k;bx('wood',x,h-.07,zz,.42,.07,5.7,'#f0b468',sub=.7);[bx('metal',x,0,zz+q,.07,h-.07,.07,'#8a94a0',sub=2) for q in(-2.4,0,2.4)]
        for z in np.arange(.6,23.8,.66): sit(x,h,z,-s*pi/2,.42)
# the climbing wall
g.quad('wood',(X1-.06,1.35,-4.9),(X1-.06,1.35,9.) if 0 else (X1-.06,1.35,-4.9),(X1-.06,4.2,-4.9),(X1-.06,4.2,-4.9),'#f4c890') if 0 else 0
with g.push(X1-.08,0,2.,-pi/2):   # local x=z-2 
    for i in range(6):
        a=-6.6+i*1.5;g.quad('wood',(a,1.35,0),(a+1.48,1.35,0),(a+1.48,4.25,0),(a,4.25,0),'#f8d09a',sub=.6)
    for q,c in((((-6.6,1.35),(-5.2,2.6),(-6.6,3.4)),YL),(((-1.2,1.35),(2.4,1.35),(2.4,3.2)),OR),(((-2.8,4.25),(-.4,4.25),(-2.8,2.9)),NAVY)): p=[(a,b,.012) for a,b in q];t=np.cross(np.array(p[1])-p[0],np.array(p[2])-p[0]);g.tri('plain',*(p if t[2]>0 else p[::-1]),c)
    for k in range(38): a,b=r.uniform(-6.3,2.1),r.uniform(1.6,4.05);g.lathe('plain',a,b-.08,.05,[(.001,0),(.09,.03),(.11,.08),(.08,.14),(.001,.17)],8,r.choice(['#e0503c','#2f5fa8',YL,OR]))
# the roof: boards, beams, lamps
for s in(-1,1): 
    q=[(s*X1,HE,Z0),(0,RH,Z0),(0,RH,Z1),(s*X1,HE,Z1)];g.quad('wood',*(q if s<0 else q[::-1]),'#f0b478',sub=1.);p=[(a,b+.1,c) for a,b,c in q];g.quad('roof',*(p[::-1] if s<0 else p),sub=3)
BE='#d08848'
for z in(-4.4,3,9,15,21,27.4):
    g.bar('wood',(-X1,HE-.05,z),(X1,HE-.05,z),.30,.42,BE);[g.bar('wood',(s*X1,HE+.05,z),(0,RH-.25,z),.28,.34,BE) for s in(-1,1)];g.bar('wood',(0,HE,z),(0,RH-.2,z),.24,.24,BE)
    for s in(-1,1): g.bar('wood',(0,HE+.1,z),(s*X1*.5,(HE+RH)/2-.2,z),.20,.20,BE);g.bar('wood',(s*X1,HE-1.5,z),(s*(X1-1.5),HE-.1,z),.22,.26,BE);bx('plain',s*4,HE-.32,z,.36,.52,.40,DK2,sub=2)
for z in(0.,6,12,18,24.):
    for x in(-7,0,7):
        yy=5.55;g.tube('metal',[(x,yy+.35,z),(x,HE+(RH-HE)*(1-abs(x)/X1),z)],.03,6,DK2);g.lathe('metal',x,yy,z,[(.36,0),(.30,.16),(.10,.26),(.07,.42),(.001,.44)],16,DK2);g.lathe('lamp',x,yy-.06,z,[(.001,0),(.17,.02),(.22,.09)],12,'#ffe8c0');LL(x,yy-.3,z,2.6,10,(1.,.88,.68))
for z in range(-6,34,3): leaftree(g,-19.5-r.uniform(0,3),-1.2,z+r.uniform(-1,1),r.uniform(5,6.4),2.4,[0,1,10],r,80);leaftree(g,-27,-1,z,9,3.4,[0,1,2],r,70) if z%2 else 0
for z in range(-4,32,5): leaftree(g,20,-1.,z,9,3.4,[0,1,2],r,80)
flat('grass',-60,-X1-.3,-40,70,-1.,'#a8c870',4);flat('grass',X1+.3,60,-40,70,-1.,'#a8c870',4)
