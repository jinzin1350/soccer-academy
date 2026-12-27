exec(open('/home/claude/world/tools/hp_base.py').read())
SUN=[-.36,.30,-.88];SUNC=[1.7,.92,.46];SKY=[.42,.34,.62];HOR=[1.25,.72,.50];AMB=[.58,.44,.46];GND=[.30,.20,.24]
CC='#d8c4b8'
flat('slabs',-13.2,13.2,-5.2,30.6,c='#c0aca4');g.quad('conc',(-13.2,-2.5,-5.2),(-13.2,0,-5.2),(13.2,0,-5.2),(13.2,-2.5,-5.2),CC,sub=2) if 0 else bx('conc',0,-2.6,-5.3,26.6,2.6,.3,CC,sub=1.4);[bx('conc',s*13.3,-2.6,12.6,.3,2.6,36,CC,sub=1.6) for s in(-1,1)]
def rail_(a,b): chain(a,b,1.25,'#6a6e78',gap=2.6)
rail_((-13,-5.1),(13,-5.1));[rail_((s*13.1,z0),(s*13.1,z0+12)) for s in(-1,1) for z0 in(0,12)];[rail_((s*13.1,-5.1),(s*13.1,0)) for s in(-1,1)]
def bed(x,z,w,d,tr=1,a0=0):
    bx('conc',x,0,z,w,.95,d,CC,sub=.6);bx('grass',x,.93,z,w-.2,.05,d-.2,'#8a7a50',sub=1.)
    for i in range(int(w*d*3.2)): bush(g,x+r.uniform(-.42,.42)*w,1.2,z+r.uniform(-.42,.42)*d,.5,.36,.5,r.choice([(4,4),(14,4),(2,12),(12,12),(7,2)]),14,r,(.32,.55))
    for i in range(int(w*d*1.2)): g.card(x+r.uniform(-.4,.4)*w,1.45,z+r.uniform(-.4,.4)*d,1.1,1.2,r.uniform(0,3),.2,13,'#b0d070',nrm=(0,1,0))
    if tr: palm(x,z,r.uniform(5.8,6.8),.9,.9,a0)
bed(-11.4,-3.6,2.8,2.4,1,.5);bed(11.4,-3.6,2.8,2.4,1,2.6)
for s in(-1,1):
    for z in(6,18): bed(s*12.1,z,1.7,3.6,1,pi if s<0 else 0)
    for z in(2,10,14,22): bench(g,s*11.6,0,z,-s*pi/2);[sit(s*11.6,.47,z+q,-s*pi/2,.7) for q in(-.55,0,.55)]
    for z in(-2.4,3,9,15,21): g.lathe('metal',s*10.1,0,z,[(.10,0),(.06,.12),(.05,3.9),(.001,3.95)],8,'#3a3a44')
    for a,b in((-2.4,3),(3,9),(9,15),(15,21),(21,27)): bulbs((s*10.1,3.85,a),(s*10.1,3.85,b),10,.7)
    g.lathe('metal',s*10.1,0,27,[(.10,0),(.06,.12),(.05,3.9),(.001,3.95)],8,'#3a3a44')
# the long bridge over the bay, hills on the other side
RB='#7a6a9a';BZ_=-150
for x in(-36,62):
    for s in(-4,4): bx('plain',x+s*.0,-3,BZ_+s,3.4,46,1.8,RB,sub=6);
    for y in(12,24,34,42): bx('plain',x,y,BZ_,2.6,1.6,9,RB,sub=6)
bx('plain',13,10,BZ_,330,1.5,9,RB,sub=8)
cb=lambda x:12+31*((x-13)/49)**2 if -36<=x<=62 else 43-31*min(1,(abs(x-13)-49)/60)
for s in(-4,4):
    P=[(x,cb(x),BZ_+s) for x in np.linspace(-96,122,60)];g.tube('plain',P,.35,5,RB)
    for x in np.arange(-94,121,4.6): g.bar('plain',(x,11,BZ_+s),(x,cb(x),BZ_+s),.16,.16,RB)
for x in np.arange(-140,170,7.): g.lathe('lamp',x,12.,BZ_+4.6,[(.45,0),(.45,.7),(.001,.9)],6,'#ffc870')
rh=random.Random(5)
for row,(R_,hmax,c) in enumerate(((235,20,'#5a4668'),(200,12,'#4a3a58'))):
    n=70;A=np.linspace(-1.75,1.75,n);hs=[2+hmax*(.5+.5*sin(a*3.1+row*2)*cos(a*1.7+1))*(.8+.2*sin(a*13)) for a in A];P=[];F=[]
    for a,h in zip(A,hs): P+= [(R_*sin(a),-3,-R_*cos(a)),(R_*.99*sin(a),h,-R_*cos(a)*.99-0)]
    for i in range(n-1): k=2*i;F+=[(k,k+1,k+3),(k,k+3,k+2)]
    P=np.array(P);t=np.cross(P[F[0][1]]-P[F[0][0]],P[F[0][2]]-P[F[0][0]]);F=F if t@(-P[0])>0 else [f[::-1] for f in F];N_=-P*[1,0,1];N_/=np.linalg.norm(N_,axis=1,keepdims=True);g.add('plain',P,N_,[(0,0)]*len(P),F,c,0)
    for a,h in zip(A,hs):
        for k in range(3): b=a+rh.uniform(-.02,.02);g.lathe('lamp',R_*.985*sin(b),rh.uniform(0,h*.6),-R_*.985*cos(b),[(.3,0),(.3,.6)],4,'#ffb860')
# behind: a low house and palms
with g.push(-12,0,31,0): pass
for i in range(3):
    with g.push(-12+8*i+8,0,33.6,pi): house(g,8,7.,1,'plaster',['#f4c8a0','#f8e0c0','#e8a890'][i],1,gh=3.4,seed=i+3,aw=['#2f8a86','#e0503c','#f0a83a'][i],roof=1.6,base=.2,shut='#7ab0b8',bal=1)
[palm(x,31.6,6.4,.8,0.,a) for x,a in((-10,0),(0,2),(10,3))]
marks['water']=-1.6;marks['farat']=70
