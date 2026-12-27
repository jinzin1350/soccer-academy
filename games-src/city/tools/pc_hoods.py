# The neighbourhoods of Pitch Crew: houses, trees, lamps and landmarks, on exactly the spots the game knows (crew_layout.json, written from crew/src/hoods.js).
import builtins,json; ID=getattr(builtins,'HOOD','ken')
_t=open('/home/claude/world/tools/kr_streets.py').read().split('\n');_ix=lambda p,s=0:[i for i,l in enumerate(_t) if i>=s and l.startswith(p)][0]
exec(compile('\n'.join(_t[:_ix('# ---- 0 Kens')]),'kr','exec'))
for a,b in(('def rlan','[wire('),('def pagate','pagate('),("WH='#fbfaf6'",'z=0'),('def arcg','arcg('),('def urn_','[urn_'),('def barrel','for s,z in'),('def hutb','for z,w,c')): i=_ix(a);exec(compile('\n'.join(_t[i:_ix(b,i+1)]),'kr','exec'))
SUN=[-.55,.62,.56];SUNC=[1.24,1.02,.74];SKY=[.52,.66,1.0];HOR=[1.0,.96,.90];AMB=[.52,.50,.48];GND=[.44,.41,.37];LIGHTS=lights
J=json.load(open('/home/claude/world/tools/crew_layout.json'));FX=0.;Y0=0.;OX=0.;P=J['P'];rq=random.Random(11)
H=next((h for h in J['H'] if h['id']==ID),None)
def LL(x,y,z,p=1.6,R=8,c=(1.,.62,.28)): lights.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,R))
class at:   # a frame with its front to ry
    def __init__(s,x,z,ry,w=0): s.a=(x,z,ry,w)
    def __enter__(s): x,z,ry,w=s.a;g.push(x,0,z,ry);g.push(-w/2,0,0)
    def __exit__(s,*_): g.pop();g.pop()
def backside(x,z,ry,w,h,mat,c,seed,D=8.):   # the other street sees this side: flat windows, a shop, an awning
    q=random.Random(seed)
    with at(x-sin(ry)*D,z-cos(ry)*D,ry+pi,w):
        g.quad(mat,(0,-.2,.02),(w,-.2,.02),(w,h,.02),(0,h,.02),c,sub=1.6);n=max(2,round(w/2.7));f=max(1,int((h-3.3)//3.0))
        for j in range(f):
            for i in range(n): a=(i+.5)*w/n;y=4.1+j*3.;g.quad('window',(a-.55,y,.06),(a+.55,y,.06),(a+.55,y+1.6,.06),(a-.55,y+1.6,.06),uv=(0,0,1,1),sub=9);bx('stone',a,y-.16,.10,1.5,.14,.2,STONE,sub=9);q.random()<.4 and bush(g,a,y+.15,.24,.5,.22,.18,q.choice([(6,),(14,),(8,7)]),8,r,(.32,.48))
        for i in range(max(1,round(w/4))): 
            k=max(1,round(w/4));a=(i+.5)*w/k;u=(q.randrange(5))/5+.012;v=.02+.5*q.randrange(2);g.quad('inside',(a-1.5,.55,.05),(a+1.5,.55,.05),(a+1.5,2.6,.05),(a-1.5,2.6,.05),uv=(u,v,u+.176,v+.46),sub=1.2);[bx('plain',a+s,.3,.08,.12,2.5,.14,'#2a4a44',sub=9) for s in(-1.55,0,1.55)];bx('plain',a,.0,.08,3.2,.5,.12,'#2a4a44',sub=2)
        bx('stone',w/2,3.0,.08,w,.18,.22,STONE,sub=2);awning(g,.4,w-.8,3.05,.06,q.choice(AWN),out=1.1,drop=.45);bx('stone',w/2,h-.2,.08,w+.1,.24,.26,STONE,sub=2)
def glass(x,z,ry,w,h,c,seed,D=8.):
    with g.push(x-sin(ry)*D/2,0,z-cos(ry)*D/2,ry):
        for k,(a,b) in enumerate(((w,D),(D,w),(w,D),(D,w))):
            with g.push(0,0,0,k*pi/2): 
                g.quad('wing',(-a/2,4.2,b/2),(a/2,4.2,b/2),(a/2,h,b/2),(-a/2,h,b/2),c,uv=(0,0,max(1,round(a/6)),max(1,round(h/6))/2),sub=4);g.quad('lwin',(-a/2,.1,b/2-.5),(a/2,.1,b/2-.5),(a/2,4.0,b/2-.5),(-a/2,4.0,b/2-.5),'#fff0d8',uv=(0,0,max(1,round(a/3)),1),sub=1.4);n=max(2,round(a/3));[bx('plain',-a/2+a*i/n,0,b/2-.25,.34,4.2,.34,'#e8ecf0',sub=1.4) for i in range(n+1)]
                bx('plain',0,4.0,b/2+.25,a+.9,.38,1.3,'#eef2f6',sub=1.4);bx('plain',0,h-.05,b/2-.1,a+.2,.5,.5,'#dfe8f0',sub=4)
        g.quad('plain',(-w/2,h,D/2),(w/2,h,D/2),(w/2,h,-D/2),(-w/2,h,-D/2),'#c0ccd8',sub=4);bx('plain',0,h,0,w*.5,2.2,D*.5,'#b0bcc8',sub=4)
KINDS={'ken':[('lap','#58b0a4','#ffffff'),('lap','#d85848','#ffe8d0'),('lap','#f4c860','#ffffff'),('brick','#f0b098','#c8dcff'),('lap','#5a88b8','#ffffff'),('lap','#88b070','#fff0d0')],
 'chi':[('brick','#d88a74','#ffd0b0'),('plaster','#d8584a','#ffe0a0'),('brick','#e09880','#c8e8d0')],
 'ita':[('plaster','#f4c050','#6aa088'),('plaster','#e8784c','#7ab098'),('plaster','#f8d890','#6aa088'),('plaster','#e06a44','#a8d0b8')],
 'har':[('lap','#6aa8c8','#ffffff'),('lap','#f4ece0','#8ab8e0'),('lap','#d86850','#ffffff'),('lap','#f0d080','#ffffff')],
 'bea':[('lap','#70c0c8','#ffffff'),('lap','#f4a878','#ffffff'),('lap','#f8f0e0','#8ab8e0'),('lap','#f0d070','#ffffff')],
 'blu':[('fstone' if 'fstone' in LAY else 'stone','#e8dcc8','#a8c8a0'),('lap','#f0e8d8','#8ab0a0')],
 'tow':[('stone','#e8dcc8','#c8d8e8'),('plaster','#f0dcb8','#a8c0d8'),('brick','#f0b8a0','#ffffff')],
 'six':[('brick','#e8a890','#ffffff'),('brick','#d89080','#c8dcff'),('plaster','#f0d8a8','#a8c8b0'),('brick','#f0b8a0','#ffe8c8')]}
AWS={'ken':['#2f8a86','#b3262c','#e8a93a','#2f5f9a'],'chi':['#8a1f1c','#1f5a4a','#b3262c'],'ita':['#b3262c','#2f7a55'],'har':['#2f5f9a','#b3262c'],'bea':['#f0b020','#3a90c8','#e0503c'],'blu':['#2f7a55','#e8a93a'],'tow':['#2f5f9a','#b3262c','#e8a93a'],'six':AWN}
SIX=[(19.3,-36,-pi/2,12.4,10),(19.3,-7.4,-pi/2,10.6,12.6),(19.3,4.4,-pi/2,12.8,9.4),(13.2,-41,0,12.6,11.4),(.8,-41,0,12.2,13.6),(-11.7,-41,0,12.8,10.4),(-31.6,-34,pi/2,13,12.5),(-31.6,-21,pi/2,12.8,15.6),(-31.6,-8,pi/2,13,10.6),(-31.6,5,pi/2,13,13.2)]
BL_=[dict(x=a,z=b,ry=c,w=d,h=e,n=i) for i,(a,b,c,d,e) in enumerate(SIX)] if ID=='six' else [b for b in J['B'] if b['hood']==ID]
for i,b in enumerate(BL_):
    x,z,ry,w,h=b['x'],b['z'],b['ry'],b['w'],b['h'];sd=i*3+len(ID)*5+ord(ID[0])
    if ID=='nor' or ID=='tow' and i%3==2: glass(x,z,ry,w,h,['#a8d8f0','#c0e0f0','#90c8e8'][i%3],sd);continue
    if ID=='gre':
        with g.push(x,0,z,ry+pi/2):
            with g.push(0,0,-w/2): cyc(1,0.,w,[4.6,6.8,5.2,6.4][i%4],sd,dome=i%3==1)
        with g.push(x-sin(ry)*8,0,z-cos(ry)*8,ry-pi/2):
            with g.push(0,0,-w/2): cyc(1,0.,w,[5.0,4.4,6.2,4.8][i%4],sd+50)
        continue
    if ID=='dis':
        with at(x,z,ry,w): loft((0.,0.),(w,0.),8.,2 if i%3 else 3,0.,0.,i,fh=3.4,sides=(1,1,1))
        continue
    m,c,sh=KINDS[ID][i%len(KINDS[ID])];f=max(1,min(3,round((h-3.4)/3.05)))
    if ID in('bea','har','blu'): f=1
    with at(x,z,ry,w): Hh=house(g,w,8.,f,m,c,1,gh=3.4,seed=sd,aw=AWS[ID][i%len(AWS[ID])],roof=2.0 if ID in('ken','bea','har','blu') else 1.6,base=.2,shut=sh,bal=1)
    backside(x,z,ry,w,3.4+f*3.,m,c,sd)
# trees
FALL=(11,15,9)
for x,z,s,_ in (J['T'].get(ID,[]) if ID!='six' else [[-16.6,-26.5,1,0],[-16.6,-15,1.1,0],[-16.6,-4,1,0],[14.6,-3,1,0],[14.8,4,1.1,0],[9,-36.2,1,0],[-6.5,-36.4,1,0],[-20,-20,1.3,0],[-20,-1,1.3,0]]):
    fall=ID in('hig','six') or ID=='tow';hq=6.6*s if ID!='hig' else 7.4*s;ti=[rq.choice(FALL)]*2+[11] if fall else (0,1,2)
    leaftree(g,x,0,z,hq,hq*.36,list(ti),r,170 if ID!='hig' else 190,trunk='#5a4030')
    if ID!='hig': g.lathe('stone',x,0,z,[(.62,0),(.66,.55),(.72,.58),(.72,.68),(.56,.68),(.56,.60),(.001,.60)],16,'#e0d4c4');bush(g,x,.75,z,.5,.16,.5,(14,7) if not fall else (15,9),12,r,(.3,.45))
if ID=='six':   # the great maple on its round bench
    leaftree(g,0,.4,-21.5,10.5,4.3,[15,11,15,9],r,420,trunk='#5a4030');g.lathe('wood',0,.38,-21.5,[(1.3,0),(1.8,0),(1.8,.10),(1.3,.10)],28,'#c08a54',uvs=4);g.lathe('stone',0,0,-21.5,[(1.6,0),(1.6,.40),(1.25,.40),(1.25,.50),(.001,.50)],28,'#e0d4c4')
    for x,z in((8.2,-10.8),(-8.2,-10.8),(13.2,-31.8),(-13.4,-30.6)): lantern(g,x,0,z,1.25);LL(x,4.2,z)
for x,z,i in J['L']:
    if i==ID: lantern(g,x,0,z,1.2);LL(x,4.,z)
B0=H
if H:
    p,m=H['p'],H['m'];x0,x1,z0,z1=H['x0'],H['x1'],H['z0'],H['z1'];cz=H['cz'];px=p[0]
    x,z=H['stop'];bench(g,x-.6,0,z-5,pi/2)
    def hang(a,b,n,fn,sag=1.): rope(a,b,n,fn,sag);[g.lathe('metal',q[0],0,q[2],[(.09,0),(.06,q[1]),(.001,q[1]+.05)],8,'#2a2e34') for q in(a,)]
    def tub_(x,z,t): g.lathe('metal',x,0,z,[(.30,0),(.40,.60),(.42,.62),(.001,.57)],14,'#aab4b8');bush(g,x,.92,z,.55,.38,.55,t,26,r,(.34,.54))
if ID=='ken':
    fc=['#d8301c','#f08a1c','#f4c020','#7ab030','#a03070']
    for i,(x,z,a,b,h) in enumerate(P['stalls']):
        ry=0 if a>=b else pi/2;w=max(a,b)*2
        with g.push(x,0,z,ry):
            bx('wood',0,0,0,w,.78,1.1,'#b8824c',sub=1.);[g.lathe('wood',s*(w/2-.06),0,d,[(.05,0),(.05,2.35),(.001,2.36)],7,'#d8a468') for s in(-1,1) for d in(-.62,.62)]
            for s in(0,pi):
                with g.push(0,0,0,s): awning(g,-w/2,w,2.75,.0,AWS['ken'][i%4],out=1.0,drop=.42)
            for k in range(int(w/.62)):
                c=fc[(k+i)%5];xx=-w/2+.35+k*.62;[g.lathe('plain',xx-.18+u*.18,.80+(.05 if v==1 else 0),-.32+v*.30,[(.001,0),(.08,.04),(.105,.11),(.07,.19),(.001,.21)],7,c) for u in range(3) for v in range(3)]
    for i in range(5): X,Z=x1-1.6,cz-12+i*1.1;bx('wood',X,0,Z,.8,.42,.55,'#c89058',sub=1.);[g.lathe('plain',X-.25+(k%3)*.25,.44,Z-.14+(k//3)*.28,[(.001,0),(.10,.06),(.11,.12),(.001,.22)],7,fc[i]) for k in range(6)]
    for x,z in((x0+5,z0+5),): bx('plain',x,.32,z,3.8,.72,1.7,'#7a5ac8',sub=1.);bx('plain',x-.1,1.0,z,2.,.62,1.5,'#7a5ac8',sub=1.);[bush(g,x-1+k*.5,1.75,z,.5,.35,.6,(2,14,7),12,r,(.4,.6)) for k in range(5)];[g.lathe('plain',x+a,.0,z+s*.85,[(.001,0),(.34,0),(.34,.62),(.001,.62)],12,'#1a1a20') if 0 else bx('plain',x+a,0,z+s*.82,.62,.62,.18,'#1c1c22',sub=9) for a in(-1.2,1.2) for s in(-1,1)]
    hang((px+7.5,5.2,z0+6),(x1-1,6.5,z0+8),26,flagt(('#e8483f','#ffc23a','#2aa198','#7b4dff')));hang((px+7.5,5.2,z1-8),(x1-1,6.5,z1-9),26,flagt(('#e8483f','#ffc23a','#2aa198')))
    [tub_(x,z,t) for x,z,t in((x1-1.,cz+6,(14,14,2)),(x1-1.,cz+9,(8,8,2)),(x1-1.,cz-4,(14,7,2)),(m[0]-9,z0+1.2,(14,2)),(m[0]+4,z0+1.2,(8,2)))]
if ID=='chi':
    with g.push(px+14,0,z1-1.5,0,(.62,.74,.62)): pagate(0.)
    wx=x1-.3;bx('plain',wx,0,cz,.3,5.0,17.,'#6a1814',sub=1.);bx('plain',wx-.1,5.0,cz,.6,.34,17.6,'#f0b434',sub=1.);[bx('plain',wx-.12,0,cz-8+i*2,.24,5.,.22,'#b8281c',sub=1.) for i in range(9)];[g.quad('gtile',(wx-.9,5.2,cz-8.9+i*2.23),(wx-.9,5.2,cz-6.67+i*2.23),(wx+.2,6.0,cz-6.67+i*2.23),(wx+.2,6.0,cz-8.9+i*2.23),'#ffffff',sub=.8) for i in range(8)]
    def hl(a,b,n): hang(a,b,n,rlan(.72),1.)
    hl((px+7,6.2,cz-14),(x1-1,7,cz-17),16);hl((px+7,6.2,cz+13),(x1-1,7,cz+12),16);hl((px+7,6.2,cz-14),(px+7,6.2,cz+13),14)
    for x,z,t in((px+8.5,cz-6,0),(px+8.5,cz+6,1),(x1-1.4,cz-11,0),(x1-1.4,cz+11,1),(m[0]-3,z0+1.3,0),(m[0]+3,z0+1.3,1)): g.lathe('plain' if t else 'clay',x,0,z,[(.26,0),(.42,.25),(.44,.45),(.32,.68),(.36,.74),(.001,.66)],14,'#dfe8f4' if t else '#2f6a5a');bush(g,x,1.1 if t else 1.5,z,.5,.42 if t else .85,.5,(14,14,2) if t else (13,12),28,r,(.36,.62))
if ID=='ita':
    x,z=P['fountain'][0][:2];g.lathe('stone',x,0,z,[(2.7,0),(2.7,.50),(2.8,.55),(2.8,.66),(2.4,.66),(2.4,.40),(.001,.40)],36,'#f0e4cc');g.quad('plain',(x-1.7,.52,z+1.7),(x+1.7,.52,z+1.7),(x+1.7,.52,z-1.7),(x-1.7,.52,z-1.7),'#58b8d8',sub=9);g.lathe('stone',x,.4,z,[(.5,0),(.3,.4),(.28,1.1),(1.25,1.35),(1.3,1.5),(.3,1.42),(.2,2.0),(.65,2.15),(.68,2.26),(.001,2.22)],24,'#f0e4cc');[g.tube('plain',[(x+cos(a)*k*.9,2.45-k*k*1.15,z+sin(a)*k*.9) for k in np.linspace(.15,1.25,7)],.035,5,'#d8f4ff') for a in np.linspace(0,2*pi,11)[:-1]]
    for i,(x,z,*_) in enumerate(P['tables']):
        ED_=ED;g.lathe('metal',x,0,z,[(.30,0),(.28,.05),(.05,.08),(.05,.72),(.001,.72)],10,'#2a2e34');g.lathe('plain',x,.72,z,[(.55,0),(.55,.05),(.001,.05)],18,'#f8f4ea');g.lathe('metal',x,.7,z,[(.035,0),(.035,1.8)],7,'#f0ece0');n=10
        for k in range(n): a0,a1=2*pi*k/n,2*pi*(k+1)/n;c='#2f8a4a' if k%2 else '#ffffff';A=(x+1.5*cos(a0),2.1,z+1.5*sin(a0));Bq=(x+1.5*cos(a1),2.1,z+1.5*sin(a1));T=(x,2.65,z);g.tri('plain',Bq,A,T,c);g.tri('plain',A,Bq,(x,2.63,z),c)
        for a in(0,2.1,4.2):
            with g.push(x+cos(a)*.95,0,z+sin(a)*.95,-a+pi/2+pi): bx('wood',0,.42,0,.44,.05,.42,'#c89a5c',sub=9);bx('wood',0,.47,-.19,.44,.5,.05,'#c89a5c',sub=9);[bx('wood',u*.18,0,v*.17,.05,.43,.05,'#a87a44',sub=9) for u in(-1,1) for v in(-1,1)]
    for a,b in(((px+7.5,5.4,cz-10),(x1-1,7,cz-14)),((px+7.5,5.4,cz+8),(x1-1,7,cz+9))): hang(a,b,34,flagt(('#2f8a4a','#ffffff','#d8301c')))
    for x,z in((x1-1.4,cz-5),(x1-1.4,cz+4),(px+8.6,cz-3),(px+8.6,cz+3),(m[0]-4,z0+1.4),(m[0]+5,z0+1.4)): g.lathe('clay',x,0,z,[(.30,0),(.46,.62),(.52,.64),(.52,.78),(.001,.72)],14,TERRA);leaftree(g,x,.55,z,3.,1.05,[1,2],r,90);[g.lathe('plain',x+cos(a)*q,2.3+h,z+sin(a)*q,[(.001,0),(.07,.05),(.08,.11),(.001,.19)],6,'#ffd020') for a,q,h in [(r.uniform(0,6.28),r.uniform(.55,1.),r.uniform(-.5,.8)) for _ in range(12)]]
if ID=='hig':
    x,z,R=P['pond'][0][:3];q=random.Random(5);n=30;V=[(x,.05,z)]+[(x+(R-.1)*cos(2*pi*i/n),.05,z+(R-.1)*sin(2*pi*i/n)) for i in range(n)];g.add('plain',V,[(0,1,0)]*(n+1),[(0,0)]*(n+1),[(0,(i+1)%n+1,i+1) for i in range(n)],'#4a9ab8',0)
    for i in range(34): a=i/34*2*pi;k=q.uniform(.24,.46);g.lathe('stone',x+cos(a)*(R+.05),-.05,z+sin(a)*(R+.05),[(k,0),(k*.9,k*.6),(k*.4,k*.95),(.001,k)],7,q.choice(['#c8c0b4','#b0a898','#d8d0c4']))
    for i in range(16): a=q.uniform(0,6.28);bush(g,x+cos(a)*(R+.7),.35,z+sin(a)*(R+.7),.55,.4,.5,q.choice([(12,12),(14,2),(15,11),(7,2)]),12,r,(.4,.65))
    # a wooden bridge over the water
    for k in range(14): t=-1+2*k/13;yy=.35+.95*(1-t*t);bx('wood',x+t*(R+1.),yy,z,(R+1.)*2/13*.94,.12,2.2,'#c08a54',sub=1.)
    for s in(-1,1): A=[(x+t*(R+1.),1.35+.95*(1-t*t),z+s*1.05) for t in np.linspace(-1,1,11)];g.tube('wood',A,.07,7,'#a8703c');[g.bar('wood',(a[0],a[1]-1.,a[2]),a,.10,.10,'#a8703c') for a in A]
    for X,Z,*_ in P['picnic']: bx('wood',X,.70,Z,2.,.09,.85,'#c08a54',sub=1.);[bx('wood',X,.42,Z+s*.72,2.,.07,.30,'#c08a54',sub=1.) for s in(-1,1)];[g.bar('wood',(X+s*.75,0,Z-.6),(X+s*.75,.72,Z+.2),.09,.09,'#9a6a3c') for s in(-1,1)];[g.bar('wood',(X+s*.75,0,Z+.6),(X+s*.75,.72,Z-.2),.09,.09,'#9a6a3c') for s in(-1,1)]
    # the round summer house by the path
    X,Z=px,z1-5;g.lathe('stone',X,0,Z,[(3.3,0),(3.3,.28),(3.1,.30),(.001,.30)],24,'#d8ccb8')
    for i in range(8): a=2*pi*i/8+.39;q2=(X+2.7*cos(a),Z+2.7*sin(a));g.lathe('wood',q2[0],.3,q2[1],[(.14,0),(.12,2.6),(.001,2.6)],9,'#a8703c');b=a+pi/4;q3=(X+2.7*cos(b),Z+2.7*sin(b));g.bar('wood',(q2[0],2.8,q2[1]),(q3[0],2.8,q3[1]),.16,.22,'#a8703c');(i not in(1,5)) and [g.bar('wood',(q2[0],yy,q2[1]),(q3[0],yy,q3[1]),.08,.09,'#a8703c') for yy in(.75,1.15)]
    g.lathe('roof',X,2.95,Z,[(3.5,0),(2.2,.75),(.7,1.6),(.001,1.75)],8,'#8a98a8',uvs=6,sm=0);g.lathe('wood',X,4.65,Z,[(.12,0),(.10,.5),(.001,.7)],8,'#a8703c')
    for i in range(150): a=q.uniform(x0,x1);b=q.uniform(z0,z1);(abs(a-px)>7 or abs(b-p[1])>11) and g.card(a,.05,b,q.uniform(.5,.9),q.uniform(.5,.9),q.uniform(0,6),pi/2,q.choice([11,15,11,9]),'#ffffff',nrm=(0,1,0))
    for i in range(26): a,b=(x0-2 if i%2 else x1+3),z0+i*1.8;leaftree(g,a+q.uniform(-1.5,1.5),0,b,q.uniform(7,10),3.,[q.choice(FALL)]*2+[11],r,110,trunk='#5a4030') if i%3==0 else bush(g,a,1.,b,1.4,1.1,1.2,(2,3,11),16,r,(.7,1.1))
    for i in range(18): a=x0+i*3.;leaftree(g,a,0,z0-4+q.uniform(-1,1),q.uniform(8,11),3.3,[q.choice(FALL)]*2+[11],r,110,trunk='#5a4030') if i%2 else bush(g,a,1.,z0-3,1.8,1.2,1.2,(2,3,15),18,r,(.8,1.2))
if ID=='nor':
    for s in(-1,1):
        z=m[1]+s*17;bx('conc',m[0]+3,0,z,9,.62,1.5,'#f4f0ea',sub=1.);[bush(g,m[0]-1+i*.6,.82,z,.42,.32,.6,rq.choice([(14,14),(4,4),(8,2),(2,3)]),12,r,(.34,.55)) for i in range(14)]
    for x,z in((px+8.8,cz-8),(px+8.8,cz+8),(m[0]+9.5,cz-9),(m[0]+9.5,cz+9)): g.lathe('conc',x,0,z,[(1.0,0),(1.35,.7),(1.4,.8),(1.15,.8),(.001,.72)],22,'#f8f6f2');leaftree(g,x,.6,z,5.4,2.0,[0,1],r,150);bench(g,x+(1.9 if x>px+10 else -0),0,z+2.3,0)
    X,Z=px+13,z1-1.4   # the turquoise arch
    for s in(-1,1): bx('gtile',X+s*2.15,0,Z,.9,5.2,.7,'#60e0d8',sub=1.);g.lathe('plain',X+s*2.3,5.5,Z,[(.34,0),(.28,.35),(.001,.95)],12,'#f0b434')
    g.arch('gtile',X,2.6,1.7,2.6,Z-.35,Z+.35,n=14,col='#60e0d8',ry=1.05) if 0 else [bx('gtile',X+cos(a)*1.72,2.6+sin(a)*1.75,Z,.5,.5,.7,'#60e0d8',sub=9) for a in np.linspace(.1,pi-.1,9)];bx('gtile',X,4.4,Z,5.2,.9,.7,'#60e0d8',sub=1.);bx('plain',X,5.2,Z,5.7,.30,1.0,'#ffffff',sub=1.)
    bx('steel',8,16,z0-4,16,3.4,2.6,'#dfe8f0',sub=2) if 0 else None
if ID=='gre':
    x,z=P['dome'][0][:2];g.lathe('plaster',x,0,z,[(2.45,0),(2.45,3.3),(2.6,3.35),(2.6,3.55),(2.3,3.58)],30,WH);g.lathe('plain',x,3.58,z,[(2.32*cos(t),2.25*sin(t)) for t in np.linspace(0,pi/2-.03,10)],30,'#3a7ad0');g.lathe('plain',x,5.8,z,[(.14,0),(.12,.5),(.001,.6)],8,WH);[g.quad('window',*[(x+cos(a+d)*2.5,y,z+sin(a+d)*2.5) for d,y in((.2,1.3),(-.2,1.3),(-.2,2.5),(.2,2.5))],'#a8ccff',uv=(0,0,1,1),sub=9) for a in np.linspace(0,2*pi,9)[:-1]]
    X,Z=m[0]-2,z1-2.2
    for i in range(5): xx=X-4.4+i*2.2;g.lathe('plaster',xx,0,Z,[(.42,0),(.42,.2),(.30,.28),(.26,3.3),(.40,3.45),(.42,3.65),(.001,3.65)],16,WH)
    bx('plaster',X,3.65,Z,10.4,.55,.95,WH,sub=1.);bx('plain',X,4.2,Z,10.6,.14,1.1,'#3a7ad0',sub=1.)
    for i in range(18): bush(g,X-5+i*.6,4.4,Z,.55,.35,.55,(4,4,2),13,r,(.42,.7))
    [bush(g,X+s*4.4,h,Z-.25,.45,.5,.35,(4,4,2),12,r,(.4,.65)) for s in(-1,1) for h in(1.2,2.,2.8,3.6)]
    a,b=P['dome'][1][:2];g.lathe('clay',a,0,b,[(.5,0),(.95,.6),(1.0,1.2),(.7,1.9),(.8,2.1),(.001,2.)],18,'#d8925a');bush(g,a,2.7,b,1.1,.8,1.1,(4,4,2),44,r,(.5,.8))
    hang((px+7.5,5.4,cz-12),(x1-1,7,cz-16),30,flagt(('#2f6fc4','#ffffff')));[urn_(x,z,k,t) for x,z,k,t in((px+8.4,cz-5,1.1,(4,4,2)),(px+8.4,cz+5,1.,(14,14)),(x1-1.2,cz-6,1.2,(4,4,2)),(x1-1.2,cz+6,1.,(14,14)),(m[0]-3,z0+1.2,1.,(4,4)),(m[0]+3,z0+1.2,1.,(14,14)))]
if ID=='dis':
    for x,z,*_ in P['stacks']: [barrel(x+a,z+q,1.05,y) for a,q,y in((-.95,-.3,0),(0,-.3,0),(.95,-.3,0),(-.5,.5,0),(.5,.5,0),(-.45,0,.90),(.45,0,.90),(0,0,1.8))]
    x,z=P['still'][0][:2];g.lathe('brick',x,0,z,[(1.7,0),(1.7,1.3),(1.6,1.35)],24,BR[0],uvs=7);g.lathe('plain',x,1.3,z,[(1.55,0),(1.7,.5),(1.4,1.3),(.7,1.9),(.42,2.6),(.36,3.4),(.44,3.5),(.001,3.8)],26,'#e08a3c');g.tube('plain',[(x+.1,4.9,z),(x+.9,5.3,z),(x+1.9,4.9,z),(x+2.3,3.6,z),(x+2.3,.2,z)],.14,9,'#e08a3c')
    X,Z=x1+4,cz-14;g.lathe('brick',X,0,Z,[(1.8,0),(1.2,25),(1.35,25.2),(1.35,26),(.9,26)],20,BR[1],uvs=6)
    [tub_(x,z,t) for x,z,t in((px+8.4,cz-5,(14,14,2)),(px+8.4,cz+6,(7,2)),(x1-1.,cz+2,(14,7,2)),(m[0]+1,z0+1.2,(14,2)),(m[0]-8,z0+1.2,(7,14,2)))]
    hang((px+7,6,cz-12),(x1-.4,7,cz-15),34,bulb);hang((px+7,6,cz+10),(x1-.4,7,cz+13),34,bulb)
def sail(x,z,s,c,ry,hull='#fbfaf6'):
    with g.push(x,-.7,z,ry,s):
        S=[(-2.4,.55,.9),(-1.4,.95,.85),(0,1.05,.85),(1.4,.75,.95),(2.6,.06,1.15)];P_=[];F=[]
        for a,b,h in S: P_+=[(-b,h,a),(-b*.55,-.2,a),(b*.55,-.2,a),(b,h,a)]
        for i in range(4):
            for k in range(3): j=i*4+k;_c=hull if k!=1 else '#c03828';g.quad('plain',P_[j],P_[j+1],P_[j+5],P_[j+4],_c,sub=2);g.quad('plain',P_[j+4],P_[j+5],P_[j+1],P_[j],_c,sub=2)
            g.quad('wood',P_[i*4+3],P_[i*4+7],P_[i*4+4],P_[i*4],'#d8a870',sub=2)
        g.quad('plain',P_[3],P_[0],P_[1],P_[2],hull,sub=2);g.quad('plain',P_[2],P_[1],P_[0],P_[3],hull,sub=2);bx('plain',0,.9,-.5,1.1,.55,1.5,'#ffffff',sub=9);g.lathe('wood',0,.8,.3,[(.06,0),(.04,6.2),(.001,6.3)],7,'#c89a60')
        for q in(1,-1): A=[(0,1.5,.2),(0,1.5,-2.1),(0,6.6,.2)];g.tri('plain',*(A if q>0 else A[::-1]),c);A=[(0,1.2,2.4),(0,1.3,.5),(0,5.9,.45)];g.tri('plain',*(A if q>0 else A[::-1]),'#ffffff')
if ID=='har':
    x,z=P['light'][0][:2];g.lathe('stone',x,0,z,[(1.9,0),(1.9,.6),(1.7,.7)],24,'#d8ccb8')
    for i in range(6): g.lathe('plain',x,.6+i*1.75,z,[(1.62-i*.14,0),(1.48-i*.14,1.75)],24,'#fbfaf6' if i%2 else '#d8382c')
    g.lathe('metal',x,11.1,z,[(1.2,0),(1.2,.14),(.8,.15)],20,'#2a2e34');g.lathe('lamp',x,11.25,z,[(.62,0),(.62,1.2)],12,'#ffe0a0');g.lathe('plain',x,12.45,z,[(1.1,0),(.5,.6),(.12,.9),(.001,1.3)],16,'#d8382c');LL(x,12,z,4,12)
    for i,(X,Z,a,b,h) in enumerate(P['crates']): c=['#2f88b0','#e8782c'][i];bx('steel' if 0 else 'plain',X,0,Z,a*2,2.5,b*2,c,sub=1.);[bx('plain',X-a+.15+k*(a*2-.3)/13,.1,Z,.10,2.3,b*2+.10,c,sub=9) for k in range(14)]
    for X in np.arange(x0+1.2,x1,3.4):
        if abs(X-m[0])<5.5: continue
        g.lathe('wood',X,-.6,z1-.5,[(.20,0),(.20,1.75),(.24,1.78),(.22,1.95),(.001,1.97)],10,'#a8794c');[g.lathe('plain',X,h,z1-.5,[(.23,0),(.25,.05),(.23,.10)],10,'#e8dcc0') for h in(.7,.8,.9)]
        if X+3.4<x1 and abs(X+3.4-m[0])>=5.5: g.tube('plain',[(X+3.4*t,1.0-.35*4*t*(1-t),z1-.5) for t in np.linspace(0,1,8)],.045,6,'#e8d4ac');g.tube('plain',[(X+3.4*t,.55-.25*4*t*(1-t),z1-.5) for t in np.linspace(0,1,8)],.035,6,'#e8d4ac')
    sail(x0+8,z1+9,1.5,'#ffffff',.9);sail(x0+17,z1+16,1.8,'#ffd050',-.4);sail(x1-3,z1+18,1.7,'#ffffff',.9);sail(x1+14,z1+12,1.5,'#e8604a',.2)
    with g.push(x0+34,-.75,z1+27,1.2,1.35):   # the red tug
        bx('plain',0,0,0,3.4,1.5,8.,'#a83028',sub=2);bx('plain',0,1.45,0,3.6,.24,8.3,'#2a2a30',sub=2);bx('plain',0,1.6,.6,2.4,1.7,3.6,'#f8f0dc',sub=2);bx('plain',0,3.3,1.2,2.0,1.4,2.0,'#f8f0dc',sub=2);bx('plain',0,4.7,1.2,2.4,.2,2.5,'#a83028',sub=2);g.lathe('plain',0,3.3,-1.2,[(.5,0),(.5,2.2),(.001,2.2)],14,'#c83828');[bx('plain',s*1.22,2.1,z_,.06,.7,.7,'#5a8aa0',sub=9) for s in(-1,1) for z_ in(-.6,.6,1.8)]
    [tub_(x,z,t) for x,z,t in((px+8.4,cz-8,(14,2)),(px+8.4,cz+2,(8,2)))]
if ID=='bea':
    x,z=P['guard'][0][:2]
    for a in(-.9,.9):
        for b in(-.9,.9): bx('wood',x+a,0,z+b,.16,2.2,.16,'#f8f4ea',sub=1.)
    bx('wood',x,2.2,z,2.6,.16,2.6,'#f8f4ea',sub=1.);bx('lap',x,2.36,z,1.9,1.6,1.8,'#e8604a',sub=1.);bx('plain',x,2.9,z-.92,1.2,.8,.06,'#88c0dc',sub=9)
    for q in range(4):
        with g.push(x,3.95,z,q*pi/2): g.tri('plain',(-1.5,0,1.5),(1.5,0,1.5),(0,1.1,0),'#3a90c8')
    for i,(x,z,*_) in enumerate(P['umbrellas']):
        cs=['#e0503c','#3a90c8','#f0a030'][i];g.lathe('plain',x,0,z,[(.045,0),(.045,2.6)],7,'#f4f0e8');n=10
        for k in range(n): a0,a1=2*pi*k/n,2*pi*(k+1)/n;c=cs if k%2 else '#ffffff';A=(x+1.7*cos(a0),2.1,z+1.7*sin(a0));Bq=(x+1.7*cos(a1),2.1,z+1.7*sin(a1));g.tri('plain',Bq,A,(x,2.8,z),c);g.tri('plain',A,Bq,(x,2.78,z),c)
        bx('plain',x+1.4,.03,z,.95,.05,2.,cs,sub=9);bx('plain',x+1.4,.085,z-.7,.6,.10,.4,'#ffffff',sub=9)
    for i in range(5): X,Z=x1-1.2,cz-9+i*.85;[bx('plain',X,j*.24,Z,.08,.25,.52*sin(pi*(j+.6)/10.2)**.6,['#f0b020','#3a90c8','#e0503c','#2f9a86','#7b5ac8'][i] if j not in(3,4) else '#ffffff',sub=9) for j in range(10)]
    hang((px+7.5,4.6,cz-10),(x1-1,5.4,cz-15),26,flagt(('#ff5a4a','#ffe9b0','#1f8fb5')))
    for x,z in((x0+3,z0+4),(x1-3,z0+3.4),(x1-2.4,z1-6),(px+9,cz-13)): exec("P_=[(x+.9*t*t,6.2*t,z) for t in np.linspace(0,1,9)];g.tube('wood',P_,.16,8,'#b08a60');[g.card(x+.9+cos(a)*1.25,6.15-.25*k,z+sin(a)*1.25,1.5,2.7,-a+pi/2,1.15,13,'#d8ff90',nrm=(0,1,0)) for k in(0,1) for a in np.linspace(0,2*pi,9)[:-1]+k*.4]")
    for i in range(46): a=rq.uniform(x0+1,x1-1);bush(g,a,.3,rq.choice([z0+.8,z1-.6]),.4,.35,.35,(12,12),4,r,(.5,.8))
if ID=='blu':
    N=44;Mm=11;ys=np.linspace(0,21,Mm+1);zs=np.linspace(cz-31,cz+31,N+1);nz=lambda a,b:np.sin(a*.9+b*.3)*.5+np.sin(a*2.3+1.7)*.3+np.sin(a*5.1+b)*.15
    Z,Y=np.meshgrid(zs,ys);D=nz(Z,Y)*1.6+(1-Y/20)*2.8-1.2;X=x1-.2-D+np.where(Y>19,3.,0);Yy=Y*(1+.12*np.sin(Z*.31));Pq=np.stack([X,Yy,Z],-1);dz=np.gradient(Pq,axis=1);dy=np.gradient(Pq,axis=0);Nn=np.cross(dz,dy);Nn/=np.linalg.norm(Nn,axis=-1,keepdims=True);Nn*=np.sign(-(Nn[...,0:1]))+0.;w=N+1;k=(np.arange(Mm)[:,None]*w+np.arange(N)).ravel();F=np.concatenate([np.stack([k,k+w,k+w+1],1),np.stack([k,k+w+1,k+1],1)]);fp=Pq.reshape(-1,3);t=np.cross(fp[F[0,1]]-fp[F[0,0]],fp[F[0,2]]-fp[F[0,0]]);F=F if t[0]<0 else F[:,::-1];g.add('rough',fp,Nn.reshape(-1,3),np.stack([Z,Y],-1).reshape(-1,2)/5,F,'#fff0d2')
    for i in range(110): a=rq.uniform(cz-30.5,cz+30.5);bush(g,x1+rq.uniform(-.4,2.),20.7*(1+.12*sin(a*.31)),a,1.7,1.0,1.5,(2,12,1),10,r,(.9,1.5))
    for i in range(40): a=rq.uniform(cz-30,cz+30);h=rq.uniform(1,16);bush(g,x1-.6-float((1-h/20)*2.8-1.2),h,a,.9,.6,.9,(2,3,12),10,r,(.6,1.))
    for x,z,s,*_ in P['rocks']: [g.lathe('rough',x+sin(i*2)*s*.5,-.1,z+cos(i*2)*s*.5,[(s*(.8-i*.12),0),(s*(.8-i*.12)*.95,s*.5),(s*.35,s*(1.-i*.1)),(.001,s*1.05)],8,'#f0dfc0',sm=0,uvs=2) for i in range(3)]
    for i in range(9): X=x0+4+i*5.6;[bx('wood',X+q*2.8,0,z1-1,.16,1.15,.16,'#b8926a',sub=1.) for q in(0,1)];[bx('wood',X+1.4,yy,z1-1,2.9,.12,.08,'#b8926a',sub=1.) for yy in(.45,.85)];[bx('wood',X+4.2,yy,z1-1,2.9,.12,.08,'#b8926a',sub=1.) for yy in(.45,.85)]
    for i in range(130): a=rq.uniform(x0+1,x1-3);b=rq.choice([z1-rq.uniform(0,2.),z0+rq.uniform(.5,2.),]);g.card(a,.32,b,.8,.75,rq.uniform(0,3),0,rq.choice([12,12,6,9,8]),'#ffffff',nrm=(0,1,0))
if ID=='tow':
    X,Z=P['tower'][0][:2];g.lathe('plain',X,0,Z,[(4.4,0),(4.4,.8),(4.1,.9),(3.0,9),(2.0,24),(1.4,44)],24,'#c4bcb4');g.lathe('plain',X,43,Z,[(1.4,0),(4.6,1.4),(5.8,3.),(6.1,4.6),(5.6,6.4),(3.2,8.),(1.6,9.)],30,'#e0dcd8');g.lathe('lwin',X,45.6,Z,[(6.02,0),(6.16,1.5)],30,'#ffe8c0',uvs=14);g.lathe('plain',X,52,Z,[(1.2,0),(.8,8),(.35,9),(.16,22),(.001,22.2)],10,'#f0ece8')
    for i in range(3):
        a=i*2*pi/3
        with g.push(X,0,Z,a): bx('plain',0,0,2.6,1.1,12,3.2,'#b4aca4',sub=1.4)
    hang((px+7.4,6,cz-14),(x1-.5,7,cz-15),30,flagt(('#2456c8','#ffc23a','#e0402c')));hang((px+7.4,6,cz+13),(x1-.5,7,cz+15),30,flagt(('#2456c8','#ffc23a','#e0402c')))
    [tub_(x,z,t) for x,z,t in((px+8.4,cz-7,(14,2)),(px+8.4,cz+7,(7,2)),(x1-1.,cz-8,(14,7)),(x1-1.,cz+9,(6,2)))]
marks.pop('shore',None) if hasattr(marks,'pop') else None
marks.update(cell=26,mid=[H['cx'],H['cz']] if H else [0,-14],farat=9999,seats=[])
marks['lay']=['plain','stone','brick','plaster','roof','window','shutter','door','inside','clay','wood','metal','wing','gtile','lwin','steel','conc','lap','bdoor','cliff','slate','fstone','rough','grass']
_c=(H['cx'],H['cz']) if H else (0,-14);SUNRECT=(round(H['x0'])-2,round(H['x1'])+2,round(H['z0'])-2,round(H['z1'])+2,8) if H else (-31,20,-42,15,8)
def top(x,z): return np.zeros_like(x)
