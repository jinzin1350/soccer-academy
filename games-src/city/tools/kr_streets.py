# Six streets of Toronto for the runner: 60 metres of each, put down one after the other without an end. Street k stands at x = 160 k; z runs with the runner.
import stadlib; from stadlib import *
SUN=[-.48,.70,-.53];SUNC=[1.22,1.04,.80];SKY=[.52,.68,1.0];HOR=[.98,.98,.98];AMB=[.56,.54,.52];GND=[.50,.47,.42];LIGHTS=lights
_s=open('/home/claude/world/tools/hoop.py').read().split('\n')
def grab(a,b):
    i=[k for k,l in enumerate(_s) if l.startswith(a)][0];j=[k for k,l in enumerate(_s) if l.startswith(b)][0];return '\n'.join(_s[i:j])
BR=['#f2b09a','#eaa48c','#f6bba4','#e79a84'];DK='#23272d';CO='#efe6d6'
exec(grab('def fr(a','def hoopm('));exec(grab('def windows(','def fesc('))
LEN,ED,FX=60.,4.9,9.1;Y0=.14;rs=random.Random(3);OX=0.
def L(x,y,z,c=(1.,.62,.28),p=2.,R=9.): lights.append((OX+x,y,z,c[0]*p,c[1]*p,c[2]*p,R))
def road(mat,c,dash='#f4f0e6',side='slabs',sc='#d8cfc2',kerb='#cfc6b8',s2=1):
    g.quad(mat,(-ED,0,LEN),(ED,0,LEN),(ED,0,0),(-ED,0,0),c,sub=.62)
    if dash: [bx('plain',s*1.63,.0,z,.09,.006,1.7,dash,sub=9) for s in(-1,1) for z in np.arange(1.5,LEN,3.75)]
    for s in((-1,1) if s2 else(-1,)):
        a,b=(ED,FX+.6) if s>0 else(-FX-.6,-ED);g.quad(side,(a,Y0,LEN),(b,Y0,LEN),(b,Y0,0),(a,Y0,0),sc,sub=.8);[bx('stone',s*(ED+.12),-.02,z+1.5,.28,Y0+.05,2.94,kerb,sub=1.5) for z in np.arange(0,LEN,3.)]
def homes(s,W_,kinds,fl=(1,2),gh=3.4,seed=0,shops=.8,flat=0,aws=AWN,z0=0.,bal=1,shut=None,D=6.):
    z=z0;i=0
    for w in W_:
        m,c,sh=kinds[(i+seed)%len(kinds)];f=fl[(i*7+seed)%len(fl)]
        with (g.push(FX,Y0,z,-pi/2) if s>0 else g.push(-FX,Y0,z+w,pi/2)): house(g,w,D,f,m,c,1 if (i*5+seed)%10<shops*10 else 0,gh=gh,seed=seed*3+i,aw=aws[(i*3+seed)%len(aws)],roof=1.6,base=.2,shut=sh,flat=flat,bal=bal)
        z+=w;i+=1
def lampp(s,z): lantern(g,s*(ED+.75),Y0,z,1.15);L(s*(ED+.75),3.7,z,p=1.3,R=6)
def tree_(s,z,h=7.,ti=(0,1,2),n=170,x=None): leaftree(g,s*(ED+1.25) if x is None else x,Y0,z,h,h*.36,list(ti),r,n,trunk='#6a4c34')
def pots(s,zs,ti,k=1.,col=TERRA,x=None): [pot(g,s*(FX-.65) if x is None else x,Y0,z,k*r.uniform(.85,1.15),'low' if r.random()<.5 else 'ball',[r.choice(ti)]*2,r,col) for z in zs]
def tubs(s,zs,ti):   # flowers in zinc tubs
    for z in zs: x=s*(ED+.95);g.lathe('metal',x,Y0,z,[(.26,0),(.36,.55),(.38,.57),(.001,.52)],14,'#aab4b8');bush(g,x,Y0+.85,z,.50,.36,.50,[r.choice(ti)]*3+[2],26,r,(.34,.52))
def wire(z,y,n,fn,sag=.9,z2=None,col='#2c2c2c'): rope((-FX+.1,y,z),(FX-.1,y,z if z2 is None else z2),n,fn,sag,col)
def bulb(i,p,d): g.lathe('lamp',p[0],p[1]-.16,p[2],[(.001,0),(.06,.03),(.07,.09),(.025,.16)],7,'#ffd890')
def flagt(cs): 
    def f(i,p,d): c=cs[i%len(cs)];a=p-d*.21;b=p+d*.21;q=p-np.array([0,.55,0]);g.tri('plain',q,b,a,c);g.tri('plain',q,a,b,c)
    return f
def fruit(s,z,cs,ry=None):   # a stand with boxes of fruit
    with g.push(s*(FX-.95),Y0,z,-s*pi/2):
        for j in range(2):
            y=.45+j*.38;zz=.38-j*.42
            bx('wood',0,0,zz,2.5,y,.06,'#a87848',sub=1.)
            for i in range(3):
                xx=-.85+i*.85;c=cs[(i+j)%len(cs)];g.quad('wood',(xx-.4,y,zz+.03),(xx+.4,y,zz+.03),(xx+.4,y+.16,zz-.42),(xx-.4,y+.16,zz-.42),'#8a5c34',sub=9);[bx('wood',xx+q*.41,y-.02,zz-.18,.04,.24,.5,'#c89058',sub=9) for q in(-1,1)];bx('wood',xx,y-.02,zz+.04,.84,.16,.04,'#c89058',sub=9)
                for a in range(4):
                    for b in range(3): g.lathe('plain',xx-.28+a*.19+r.uniform(-.02,.02),y+.02+b*.055,zz-.06-b*.14,[(.001,0),(.075,.04),(.095,.10),(.07,.17),(.001,.19)],6,c)
def crate_(x,z,k=1,c='#c89058'):
    for i in range(k): bx('wood',x+r.uniform(-.05,.05),Y0+i*.46,z,.72,.44,.56,c,sub=1.)
def table_(s,z,cl='#f4efe4'):
    x=s*(ED+1.75);g.lathe('metal',x,Y0,z,[(.30,0),(.28,.05),(.05,.08),(.05,.70),(.001,.70)],10,'#2a2e34');g.lathe('plain',x,Y0+.70,z,[(.48,0),(.48,.05),(.001,.05)],18,cl)
    for q in(-1,1):
        with g.push(x,Y0,z+q*.85,0 if q<0 else pi): bx('wood',0,.42,0,.46,.05,.44,'#c89a5c',sub=9);bx('wood',0,.47,-.20,.46,.52,.05,'#c89a5c',sub=9);[bx('wood',a*.19,0,b*.18,.05,.43,.05,'#a87a44',sub=9) for a in(-1,1) for b in(-1,1)]
def zone(k): 
    global OX;OX=k*160.;g.push(OX,0,0)
# ---- 0 Kensington Market
zone(0);road('conc','#a09ea2',side='slabs',sc='#d8c8b4')
KW=[('lap','#58b0a4','#ffffff'),('lap','#d85848','#ffe8d0'),('lap','#f4c860','#ffffff'),('brick','#f0b098','#c8dcff'),('lap','#5a88b8','#ffffff'),('lap','#88b070','#fff0d0')]
homes(-1,(9.6,10.4,9.2,11.,9.8,10.),KW,seed=1,aws=['#2f8a86','#b3262c','#e8a93a','#2f5f9a']);homes(1,(10.2,9.4,10.6,9.6,10.,10.2),KW,seed=4,aws=['#e8a93a','#b3262c','#2f8a86','#c4641c'])
[lampp(s,z) for s,z in((-1,4),(1,14),(-1,26),(1,36),(-1,47),(1,56))];[tree_(s,z,7.5) for s,z in((-1,14.5),(1,4.5),(1,25),(-1,36),(1,46.5),(-1,57))]
[fruit(s,z,c) for s,z,c in((-1,8.5,('#d8301c','#f08a1c','#f4c020')),(1,9.,('#f08a1c','#7ab030','#d8301c')),(1,31,('#f4c020','#d8301c','#7ab030')),(-1,42,('#7ab030','#f08a1c','#d8301c')))]
[tubs(s,(z,),t) for s,z,t in((-1,6,(8,14)),(-1,11.5,(14,)),(1,7,(14,)),(1,19,(8,7)),(-1,22,(14,7)),(1,29,(14,)),(-1,31,(8,)),(-1,40,(14,)),(1,42,(8,14)),(1,51,(14,7)),(-1,52,(14,)))];crate_(FX-1.,17.5,2);crate_(-FX+1.,29,2);crate_(FX-1.1,53,1)
[wire(z,6.6,26,bulb,1.0,z+2) for z in(9,29,49)];g.pop()
# ---- 1 Chinatown
zone(1);road('conc','#6c6a74',side='slabs',sc='#b8a498',kerb='#b4a898')
RW=[('brick','#d88a74','#ffd0b0'),('brick','#c87864','#ffc8a8'),('plaster','#d8584a','#ffe0a0'),('brick','#e09880','#c8e8d0')]
for s,W_,sd in((-1,(10.,9.5,10.5,10.,9.6,10.4),2),(1,(9.8,10.4,9.6,10.2,10.,10.),5)):
    homes(s,W_,RW,seed=sd,shops=1.,aws=['#8a1f1c','#1f5a4a','#b3262c'])
    for i,z in enumerate(np.arange(5,60,10.)):   # signs that shine, high and narrow
        c='#c87808' if (i+sd)%2 else '#b01006';x=s*(FX-.75);bx('metal',x,3.75,z,.9,.10,.10,'#2a2024',sub=9);bx('plain',x-s*.05,3.9,z,.86,2.5,.24,'#7a1814',sub=2);[g.quad('lamp',(x-.35-s*.05,3.98,z+q*.125),(x+.35-s*.05,3.98,z+q*.125),(x+.35-s*.05,6.3,z+q*.125),(x-.35-s*.05,6.3,z+q*.125),c,sub=9) if q>0 else g.quad('lamp',(x+.35-s*.05,3.98,z+q*.125),(x-.35-s*.05,3.98,z+q*.125),(x-.35-s*.05,6.3,z+q*.125),(x+.35-s*.05,6.3,z+q*.125),c,sub=9) for q in(-1,1)];L(s*(FX-1.4),5.,z,(1.,.55,.2) if (i+sd)%2 else(1.,.25,.12),2.4,8)
def rlan(k_=1.):
    def f(i,p,d):
        if i%2: return
        x,y,z=p;g.bar('metal',(x,y,z),(x,y-.25,z),.02,.02,'#2a2024');g.lathe('lamp',x,y-.95*k_,z,[(.14*k_,0),(.36*k_,.16*k_),(.44*k_,.34*k_),(.36*k_,.54*k_),(.14*k_,.70*k_)],12,'#b81206');[g.lathe('plain',x,y+h*k_,z,[(.15*k_,0),(.15*k_,.05),(.001,.05)],10,'#f0b030') for h in(-.98,-.27)];g.bar('plain',(x,y-.98*k_,z),(x,y-1.3*k_,z),.05,.05,'#f0b030');L(x,y-1.2,z,(1.,.35,.16),1.1,6)
    return f
[wire(z,6.9,14,rlan(),1.1) for z in(6,17,41,52)]
def pagate(z):
    RD='#c8281c';GD='#f0b434'
    for s in(-1,1):
        for x,w,h in((5.6,.52,6.3),(8.2,.40,4.6)): g.lathe('stone',s*x,Y0,z,[(w*1.2,0),(w*1.2,.5),(w*.8,.72)],14,'#e8e0d0');g.lathe('plain',s*x,Y0+.7,z,[(w*.62,0),(w*.58,h-.7)],16,RD);g.lathe('plain',s*x,Y0+h-.5,z,[(w*.66,0),(w*.66,.12)],16,GD)
        bx('plain',s*6.9,4.1,z,3.2,.55,.34,RD,sub=1.);bx('plain',s*6.9,4.22,z,2.4,.28,.38,GD,sub=9)
    bx('plain',0,5.2,z,11.8,.70,.42,RD,sub=1.);bx('plain',0,6.0,z,11.6,.36,.5,'#1f6a5a',sub=1.);bx('plain',0,5.32,z,3.8,.95,.52,'#8a1814',sub=1.);[bx('plain',0,yy,z,3.9,.07,.56,GD,sub=9) for yy in(5.30,6.24)];[bx('plain',-4.7+i*.72,5.36,z,.36,.34,.48,GD,sub=9) for i in range(14) if abs(-4.7+i*.72)>2.1]
    def rf(x0,x1,y,dp,h):
        n=10;X=np.linspace(x0,x1,n+1);m=(x0+x1)/2;up=lambda x:.55*abs((x-m)/((x1-x0)/2))**3
        for a,b in zip(X,X[1:]):
            for q in(1,-1): P=[(a,y+up(a),z+q*dp),(b,y+up(b),z+q*dp),(b,y+h+up(b)*.5,z),(a,y+h+up(a)*.5,z)];g.quad('gtile',*(P if q>0 else [P[1],P[0],P[3],P[2]]),'#ffffff',sub=.8);g.quad('plain',*([P[1],P[0],(a,y+up(a)-.02,z),(b,y+up(b)-.02,z)][::1] if q>0 else [P[0],P[1],(b,y+up(b)-.02,z),(a,y+up(a)-.02,z)]),'#7a2018',sub=2);g.bar('plain',P[0],P[1],.10,.12,GD)
            g.bar('plain',(a,y+h+up(a)*.5+.05,z),(b,y+h+up(b)*.5+.05,z),.20,.22,GD)
    rf(-6.9,6.9,6.5,1.5,1.25);rf(-9.6,-5.4,4.9,1.1,.85);rf(5.4,9.6,4.9,1.1,.85)
pagate(29.5);L(0,4.8,27.6,(1.,.6,.3),4,10)
for s,zs in((-1,(3,12.5,21,34,46,57)),(1,(8,16.5,24.5,38,48,54.5))):
    for i,z in enumerate(zs): x=s*(ED+1.05);g.lathe('clay' if i%2 else 'plain',x,Y0,z,[(.26,0),(.42,.25),(.44,.45),(.32,.68),(.36,.74),(.001,.66)],14,'#2f6a5a' if i%2 else '#dfe8f4');bush(g,x,Y0+(1.05 if i%2 else 1.5),z,.50,.42 if i%2 else .85,.5,(14,14,2) if i%2 else (13,12),26 if i%2 else 34,r,(.36,.62))
[lampp(s,z) for s,z in((1,3),(-1,24),(1,44))];[tree_(s,z,6.8) for s,z in((1,12.8),(-1,38.),(1,57.5))];g.pop()
# ---- 2 Little Italy
zone(2);road('pave','#e2ccb0',dash='#f0dcc0',side='slabs',sc='#e8d0b0',kerb='#e0ccac')
IW=[('plaster','#f4c050','#6aa088'),('plaster','#e8784c','#7ab098'),('plaster','#f8d890','#6aa088'),('plaster','#e06a44','#a8d0b8'),('plaster','#f0a850','#5a9880')]
homes(-1,(10.4,9.8,10.2,9.6,10.,10.),IW,seed=3,aws=['#b3262c','#2f7a55']);homes(1,(9.6,10.6,9.8,10.,10.4,9.6),IW,seed=6,aws=['#2f7a55','#b3262c'])
[wire(z,6.9,30,flagt(('#2f8a4a','#ffffff','#d8301c')),1.1,z+1.5) for z in(8,22,38,53)];[lampp(s,z) for s,z in((-1,4),(1,15),(-1,27),(1,38),(-1,49),(1,57))];[table_(s,z) for s,z in((-1,9),(-1,19.5),(1,8),(1,24),(1,31),(-1,40),(1,48.5),(-1,55))]
def lemon(s,z): 
    x=s*(ED+.95);g.lathe('clay',x,Y0,z,[(.30,0),(.46,.62),(.52,.64),(.52,.78),(.001,.72)],14,TERRA);leaftree(g,x,.55,z,3.,1.05,[1,2],r,90);[g.lathe('plain',x+cos(a)*q,2.3+h,z+sin(a)*q,[(.001,0),(.07,.05),(.08,.11),(.001,.19)],6,'#ffd020') for a,q,h in [(r.uniform(0,6.28),r.uniform(.55,1.),r.uniform(-.5,.8)) for _ in range(16)]]
[lemon(s,z) for s,z in((-1,13.5),(1,20),(-1,32),(1,43),(-1,45),(1,53))];[pots(s,zs,(6,14,7)) for s,zs in((-1,(6.5,16.5,23.,36.,52.)),(1,(4.,12.,28.,35.,46.)))];[tree_(s,z,6.6) for s,z in((1,3.4),(-1,23.2),(1,34.5),(-1,58))];g.pop()
# ---- 3 Greektown
zone(3);road('stone','#e2d8c8',dash='#ffffff',side='stone',sc='#f0e8dc',kerb='#f4efe6')
WH='#fbfaf6';BU='#2f6fc4'
def cyc(s,z,w,h,seed,dome=0,door=1,st=0):
    q=random.Random(seed)
    with (g.push(FX,Y0,z,-pi/2) if s>0 else g.push(-FX,Y0,z+w,pi/2)):
        D=6.;hol=[]
        for k,(ax,az,ry,l) in enumerate(((0,0,0,w),(w,0,pi/2,D),(0,-D,-pi/2,D))):
            with g.push(ax,0,az,ry): g.quad('plaster',(0,-.2,0),(l,-.2,0),(l,h,0),(0,h,0),WH,sub=1.)
        g.quad('plaster',(0,h,0),(w,h,0),(w,h,-D),(0,h,-D),WH,sub=1.6);[g.tube('plaster',P,.20,8,WH) for P in([(0,h,-.02),(w,h,-.02)],[(0,h,0),(0,h,-D)],[(w,h,0),(w,h,-D)])]
        dx=w*(.28 if q.random()<.5 else .72)
        g.quad('bdoor',(dx-.62,.05,.03),(dx+.62,.05,.03),(dx+.62,2.45,.03),(dx-.62,2.45,.03),'#a8ccff',uv=(0,0,1,1),sub=1.);g.arch('plaster',dx,1.95,.66,.98,-.02,.14,n=10,col=WH,ry=.85);[bx('plaster',dx+v*.80,0,.04,.28,2.0,.16,WH,sub=1.) for v in(-1,1)];bx('stone',dx,-.05,.3,1.6,.14,.6,'#f4efe6',sub=1.)
        for f in range(int(h//3.1)):
            for i in range(max(2,int(w//2.8))):
                x=(i+.5)*w/max(2,int(w//2.8));y=1.1+f*3.05
                if f==0 and abs(x-dx)<1.5: continue
                g.quad('window',(x-.46,y,.02),(x+.46,y,.02),(x+.46,y+1.25,.02),(x-.46,y+1.25,.02),'#a8ccff',uv=(0,0,1,1),sub=1.);[g.quad('shutter',(x+v*.75-.27,y-.04,.07),(x+v*.75+.27,y-.04,.07),(x+v*.75+.27,y+1.29,.07),(x+v*.75-.27,y+1.29,.07),'#5a90e8',uv=(0,0,1,1),sub=2) for v in(-1,1)];bx('plaster',x,y-.14,.08,1.3,.12,.24,WH,sub=2)
                if q.random()<.5: bush(g,x,y+.05,.28,.55,.22,.2,(4,4),10,r,(.32,.5))
        if dome: 
            g.lathe('plaster',w*.5,h,-3.,[(1.9,0),(1.9,1.5),(2.02,1.55),(2.02,1.7),(1.85,1.72)],26,WH);g.lathe('plain',w*.5,h+1.72,-3.,[(1.86*cos(t),1.75*sin(t)) for t in np.linspace(0,pi/2-.03,9)],26,'#3a7ad0');g.lathe('plain',w*.5,h+3.4,-3.,[(.12,0),(.10,.4),(.001,.5)],8,WH)
            for t in np.linspace(.4,pi-.4,4): bx('plain',w*.5+cos(t)*1.88,h+.35,-3.+sin(t)*1.88,.34,.85,.16,'#24508a',sub=9)
        u=q.choice([.3,w-.3]);[bush(g,u+(w*.5-u)*t*.9,1.+h*.92*min(1,t*2.1)+(.25 if t>.45 else 0),.18,.75,.55,.28,(4,4,4,2),17,r,(.45,.75)) for t in np.linspace(.05,1.,7)];g.tube('wood',[(u,0,.15),(u+.12,1.4,.14),(u-.05,h*.8,.14)],.06,6,'#7a5a3c')
        if st:   # steps up the wall
            for i in range(9): bx('plaster',w*.5-1.6+i*.34,0,.55,.36,.30+i*.30,1.0,WH,sub=1.)
z=0
for i,w in enumerate((9.,11.,10.,9.6,10.4,10.)): cyc(-1,z,w,(4.2,6.6,4.6,6.9,4.0,5.2)[i],i+1,dome=i in(1,4),st=0);z+=w
z=0
for i,w in enumerate((10.4,9.4,10.2,10.,9.6,10.4)): cyc(1,z,w,(6.4,4.3,6.8,4.4,5.2,4.0)[i],i+21,dome=i in(3,5),st=0);z+=w
def arcg(z):
    for s in(-1,1): bx('plaster',s*6.9,Y0,z,3.2,4.2,1.1,WH,sub=1.)
    g.arch('plaster',0,3.2,5.3,8.5,-.55+z,.55+z,n=22,col=WH,ry=.62) if 0 else None
    n=22;A=np.linspace(0,pi,n+1);IN=[(5.3*cos(a),3.9+2.5*sin(a)) for a in A];OUT=[(8.4*cos(a),4.3+3.4*sin(a)) for a in A]
    for (a,b),(c,d),(e,f),(h,k) in zip(IN,IN[1:],OUT,OUT[1:]):
        for q in(1,-1): P=[(a,b,z+q*.55),(e,f,z+q*.55),(h,k,z+q*.55),(c,d,z+q*.55)];g.quad('plaster',*(P if q>0 else P[::-1]),WH,sub=1.)
        g.quad('plaster',(a,b,z-.55),(a,b,z+.55),(c,d,z+.55),(c,d,z-.55),WH,sub=1.);g.quad('plaster',(e,f,z+.55),(e,f,z-.55),(h,k,z-.55),(h,k,z+.55),WH,sub=1.)
    for a in np.linspace(.12,pi-.12,17): bush(g,6.9*cos(a),4.4+3.05*sin(a)+.1,z-.45,.95,.6,.35,(4,4,4,2),16,r,(.45,.8));bush(g,6.9*cos(a),4.4+3.3*sin(a),z+.4,.9,.5,.3,(4,4,2),7,r,(.45,.75))
arcg(30.);
def urn_(x,z,k=1.,ti=(4,4,2)): g.lathe('clay',x,Y0,z,[(.24*k,0),(.46*k,.30*k),(.50*k,.55*k),(.34*k,.86*k),(.40*k,.94*k),(.001,.85*k)],14,'#d8925a');bush(g,x,Y0+1.25*k,z,.52*k,.40*k,.52*k,ti,26,r,(.36,.6))
[urn_(s*(ED+1.),z,k,t) for s,z,k,t in((-1,5,1.,(14,14)),(1,8,1.2,(4,4,2)),(-1,16,.9,(2,3)),(1,19,1.,(14,14)),(-1,24,1.2,(4,4)),(1,27,.9,(2,3)),(-1,36,1.,(14,14)),(1,38,1.2,(4,4)),(-1,45,1.1,(4,4,2)),(1,48,1.,(14,14)),(-1,54,.9,(2,3)),(1,57,1.1,(4,4)))];[tree_(s,z,5.4,(2,2,1),120) for s,z in((1,13),(-1,20.5),(1,43),(-1,50))]
for s,z in((-1,10),(1,24),(-1,40),(1,53)): hx=s*(FX-.35);g.bar('metal',(s*FX,3.,z),(s*(FX-.6),3.05,z),.05,.05,DK);lamp(s*(FX-.6),2.75,z);L(s*(FX-1.),2.6,z,p=1.4,R=6)
g.pop()
# ---- 4 Distillery District
zone(4);road('cobble','#b8a498',dash=None,side='brick',sc='#e8b8a0',kerb='#b8b0a4')
def lofts(s,W_,sd):
    z=0
    for i,w in enumerate(W_):
        a,b=(OX+FX,z),(OX+FX,z+w)
        if s<0: a,b=(OX-FX,z+w),(OX-FX,z)
        h=2 if (i+sd)%3 else 3;g.pop();loft(a,b,7.,h,Y0,0.,i+sd,fh=3.3,skip=lambda I,J,q=(i+sd)%2:J==0 and I==1 and q,sides=(1,0,1));g.push(OX,0,0);z+=w
lofts(-1,(12.,12.,12.,12.,12.),0);lofts(1,(12.,12.,12.,12.,12.),1)
def bigdoor(s,z):
    with g.push(s*FX,Y0,z,-s*pi/2):
        bx('wood',0,0,.12,2.9,3.1,.14,'#9a6438',sub=1.);[bx('wood',0,y,.21,2.9,.26,.07,'#7a4a28',sub=9) for y in(.1,1.5,2.75)];g.bar('wood',(-1.3,.35,.22),(1.3,1.5,.22),.24,.05,'#7a4a28');g.bar('wood',(-1.3,1.75,.22),(1.3,2.8,.22),.24,.05,'#7a4a28');bx('metal',0,3.2,.2,4.4,.10,.12,DK,sub=9);[g.lathe('metal',q,3.05,.16,[(.12,0),(.12,.14)],10,DK) for q in(-1.,1.)];lamp(0,3.75,.6,1.1);g.bar('metal',(0,4.2,.05),(0,4.2,.6),.05,.05,DK)
    L(s*(FX-1.2),3.5,z,p=2.4,R=8)
[bigdoor(s,z) for s,z in((-1,18.),(-1,42.),(1,6.),(1,30.),(1,54.))]
def ibridge(z,y=5.7):
    for q in(-1.1,1.1):
        for yy,h in((y,.34),(y+2.3,.26)): bx('steel',0,yy,z+q,FX*2,h,.22,'#4a5058',sub=2)
        for i in range(12): x=-FX+i*FX/6;g.bar('steel',(x,y+.2,z+q),(x+FX/6,y+2.3,z+q),.13,.12,'#4a5058') if i%2 else g.bar('steel',(x,y+2.3,z+q),(x+FX/6,y+.2,z+q),.13,.12,'#4a5058');bx('steel',x,y,z+q,.14,2.4,.14,'#4a5058',sub=9)
    bx('steel',0,y-.02,z,FX*2,.12,2.2,'#3a4048',sub=1.5);bx('steel',0,y+2.5,z,FX*2,.12,2.6,'#3a4048',sub=1.5);[g.quad('lwin',(x,y+.5,z-q*1.02),(x+2.4,y+.5,z-q*1.02),(x+2.4,y+2.2,z-q*1.02),(x,y+2.2,z-q*1.02),'#ffe8c0',uv=(0,0,1.5,.6),sub=2) for x in np.arange(-8.4,7,2.8) for q in(1,)]
ibridge(24.);ibridge(49.,6.6)
def barrel(x,z,k=1.,y=Y0): g.lathe('wood',x,y,z,[(.001,0),(.30*k,0),(.37*k,.42*k),(.30*k,.86*k),(.001,.86*k)],14,'#b87a44',uvs=4);[g.lathe('metal',x,y+h*k,z,[(q*k,0),(q*k,.05*k)],14,'#4a4a4e') for h,q in((.10,.335),(.28,.37),(.52,.375),(.72,.345))]
for s,z in((-1,8),(-1,28),(1,14),(1,38),(-1,50),(1,46)): x=s*(FX-.9);barrel(x,z,1.15);barrel(x,z+.95,1.05);barrel(x-s*.85,z+.5,.95);barrel(x,z+.45,.95,Y0+.98)
[lampp(s,z) for s,z in((-1,4),(1,11),(-1,23),(1,33),(-1,46),(1,57))];[tree_(s,z,7.) for s,z in((1,20),(-1,33),(1,43),(-1,56),(-1,12.5))];[tubs(s,zs,(14,7)) for s,zs in((-1,(6.,21.,38.,53.)),(1,(9.,17.,27.,41.,51.)))];[wire(z,6.2,28,bulb,1.,z+3) for z in(8,36)]
[climber(g,[(0,0,0),(.3,2.2,0),(0,4.4,0),(.5,6.2,0)],0,r,(2,3,1),70,1.1) if 0 else [bush(g,s*(FX-.1),h,z+r.uniform(-.7,.7),.30,.7,.75,(2,3,1),14,r,(.45,.75)) for h in np.arange(.8,6.4,.75)] for s,z in((-1,12.),(1,24.),(1,48.),(-1,36.))];g.pop()
# ---- 5 The Beaches
zone(5);road('hwood','#cdb096',dash=None,side='slabs',sc='#dcc8a8',kerb='#c89868',s2=0)
for z in np.arange(0,LEN,.5): bx('plain',0,.0,z,ED*2,.004,.018,'#7a5a3c',sub=99)
def hutb(z,w,c,rc,kind,h=2.9,D=4.2):
    with g.push(-FX+.6,Y0,z+w,pi/2):
        for k,(ax,az,ry,l) in enumerate(((0,0,0,w),(w,0,pi/2,D),(0,-D,-pi/2,D))):
            with g.push(ax,0,az,ry): 
                if k==0 and kind==0:   # open, with a counter
                    g.quad('lap',(0,-.2,0),(l,-.2,0),(l,1.0,0),(0,1.0,0),c,sub=1.);g.quad('lap',(0,2.3,0),(l,2.3,0),(l,h,0),(0,h,0),c,sub=1.);[g.quad('lap',(a,1.,0),(b,1.,0),(b,2.3,0),(a,2.3,0),c,sub=1.) for a,b in((0,.5),(l-.5,l))];g.quad('inside',(.5,1.,-.9),(l-.5,1.,-.9),(l-.5,2.3,-.9),(.5,2.3,-.9),'#fff0d8',uv=(.612,.05,.788,.48),sub=.9);bx('wood',l/2,.96,.20,l-.7,.08,.55,'#f0e0c0',sub=1.);[g.lathe('plain',l/2-.9+i*.24,1.06,.18+(i%2)*.14,[(.001,0),(.08,.04),(.10,.10),(.06,.17),(.001,.19)],7,'#ffd020') for i in range(8)]
                else: g.quad('lap',(0,-.2,0),(l,-.2,0),(l,h,0),(0,h,0),c,sub=1.)
        if kind: 
            g.quad('window',(w*.62,1.,.04),(w*.62+1.2,1.,.04),(w*.62+1.2,2.2,.04),(w*.62,2.2,.04),uv=(0,0,1,1),sub=1.);bx('plain',w*.62+.6,.88,.10,1.5,.10,.2,'#ffffff',sub=9);bx('plain',w*.28,0,.06,1.15,2.2,.08,'#ffffff',sub=1.);bx('plain',w*.28,.08,.10,.95,2.05,.06,'#2f6a9a',sub=1.)
        rh=1.35
        for s in(0,1):
            P=[(-.3,h-.08,.45),(w/2,h+rh,.45),(w/2,h+rh,-D-.3),(-.3,h-.08,-D-.3)] if s==0 else [(w/2,h+rh,.45),(w+.3,h-.08,.45),(w+.3,h-.08,-D-.3),(w/2,h+rh,-D-.3)]
            g.quad('slate' if 'slate' in LAY else 'plain',*P,rc,sub=1.) ;g.quad('plain',*[(a,b-.05,c_) for a,b,c_ in P[::-1]],'#f4ece0',sub=2)
            g.bar('plain',P[0] if s==0 else P[1],P[1] if s==0 else P[0],.10,.18,'#ffffff')
        g.tri('lap',(0,h,0),(w,h,0),(w/2,h+rh-.05,0),c)
        awning(g,.3,w-.6,2.62,.06,['#f0b020','#3a90c8','#e0503c','#2f8a86'][int(z)%4],out=1.1,drop=.45,c2='#ffffff') if kind==0 or int(z)%3 else None
for z,w,c,rc,k_ in((.6,5.6,'#ffffff','#8a9098',0),(7.2,5.2,'#e86a50','#7a8088',1),(13.2,5.4,'#5ab0d0','#8a9098',0),(19.6,5.4,'#f4d060','#7a8088',1),(26.2,5.6,'#70c0a0','#8a9098',0),(32.8,5.2,'#ffffff','#7a8088',1),(39.,5.6,'#e8806a','#8a9098',0),(45.6,5.4,'#6aa8d8','#7a8088',1),(52.,6.,'#f0c050','#8a9098',0)): hutb(z,w,c,rc,k_)
for z0 in(11.9,24.4,44.4,51.2):   # surfboards that lean on the wall
    for i,c in enumerate(('#f0503c','#38a0d8','#ffd040')):
        with g.push(-FX+1.25,Y0,z0+.1+i*.58-1.0,pi/2+.0): g.push(0,0,0,0,1,ax=((1,0,0),(0,.985,-.17),(0,.17,.985)));[ (lambda P:(g.quad('plain',*P,c if j%3 else '#ffffff',sub=9),g.quad('plain',*[(a,b,-.05) for a,b,_ in P[::-1]],c,sub=9)))([(-.25*sin(pi*(j/9)**.8),j*.235,.02),(.25*sin(pi*(j/9)**.8),j*.235,.02),(.25*sin(pi*((j+1)/9)**.8),(j+1)*.235,.02),(-.25*sin(pi*((j+1)/9)**.8),(j+1)*.235,.02)]) for j in range(9)];g.pop()
[lampp(-1,z) for z in(6.6,19.,32.2,45.,58.)];[tubs(-1,(z,),t) for z,t in((3.,(8,)),(9.6,(14,)),(16.,(14,7)),(22.6,(8,14)),(29.,(14,)),(35.6,(8,7)),(42.,(14,)),(48.6,(8,)),(55.,(14,)))]
[leaftree(g,-FX-4.2+r.uniform(-1.,1.),0,z,8.5,3.2,[0,1,2],r,170) for z in(4,14,25,36,47,57)]
# sand, grass, a rope, umbrellas and the lake
Zs=np.linspace(0,LEN,25);Xx=np.concatenate([np.linspace(ED,ED+3,4),np.linspace(ED+4.5,30,14)]);per=lambda z:np.sin(z*2*pi/LEN);hs=lambda x,z:(-.10+.22*ss(ED+.2,ED+2.2,x)*(1+.5*np.sin(z*2*pi/15)*np.cos(x*.9))-1.3*ss(ED+9,30,x));X,Z=np.meshgrid(Xx,Zs);Y=hs(X,Z);P=np.stack([X,Y,Z],-1).reshape(-1,3);e=.3;N=np.stack([hs(X-e,Z)-hs(X+e,Z),np.full_like(X,2*e),hs(X,Z-e)-hs(X,Z+e)],-1).reshape(-1,3);m=len(Xx);k=(np.arange(len(Zs)-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([k,k+m,k+m+1],1),np.stack([k,k+m+1,k+1],1)]);g.add('sand',P,N,P[:,[0,2]]*[1,-1]/SIZE['sand'],F,'#ffe6b4',0)
g.box('wood',ED+.12,-.15,30,.24,.22,LEN,'#b88a5c',sub=2)
for z in np.arange(1.5,LEN,3.): g.lathe('wood',ED+.55,-.1,z,[(.13,0),(.13,1.15),(.10,1.2),(.001,1.2)],9,'#b88a5c');P=[(ED+.55,1.0-.30*4*t*(1-t),z+3*t) for t in np.linspace(0,1,7)];g.tube('plain',P,.045,6,'#e8d4ac')
for i in range(170): z=r.uniform(0,LEN);x=ED+r.uniform(.9,3.4);h=r.uniform(.6,1.1);g.card(x,float(hs(np.array(x),np.array(z)))+h*.42,z,h*1.2,h,r.uniform(-.6,.6)+pi/2*(i%2),0,12,'#f0f0a0',nrm=(0,1,0))
for x,z,c in((9.4,8,'#3a90c8'),(12.4,17,'#e0503c'),(9.8,29,'#2f9a86'),(12.8,41,'#f0b020'),(9.6,52,'#3a90c8')):
    g.lathe('plain',x,-.1,z,[(.04,0),(.04,2.5)],7,'#f4f0e8');n=10;[(g.tri('plain',(x+1.6*cos(a1),2.05,z+1.6*sin(a1)),(x+1.6*cos(a0),2.05,z+1.6*sin(a0)),(x,2.65,z),c if i%2 else '#ffffff'),g.tri('plain',(x+1.6*cos(a0),2.04,z+1.6*sin(a0)),(x+1.6*cos(a1),2.04,z+1.6*sin(a1)),(x,2.63,z),c if i%2 else '#ffffff')) for i in range(n) for a0,a1 in [(2*pi*i/n,2*pi*(i+1)/n)]];bx('plain',x+.9,.05,z+.5,.8,.12,1.9,'#ffffff',sub=9)
g.pop();marks['shore']=[5*160+17.5,-.62]
marks.update(cell=40,mid=[400,30],farat=9999,seats=[])
SUNRECT=(-10.,-8.,0.,2.,8)
def top(x,z): return np.zeros_like(x)
