# Lakeside Ground: a little ground by a lake when the sun goes down.
import stadlib; from stadlib import *
SUN=[-.12,.42,-.90];SUNC=[1.35,.92,.52];SKY=[.52,.60,.86];HOR=[1.15,.88,.66];AMB=[.52,.47,.40];GND=[.40,.38,.26]
lawn(-62,47,-78,84,'#f4ffd8')
F_=21.6;Zf=31.4;pfence([(F_,-Zf),(F_,Zf)]);pfence([(F_,Zf),(2.4,Zf)]);pfence([(-2.4,Zf),(-F_,Zf)]);pfence([(F_,-Zf),(-F_,-Zf)]);pfence([(-F_,-Zf),(-F_,Zf)])
stand(24.6,-12.6,-pi/2,18)
# ---- the club house: stones, a red roof, warm windows
def club(x,z,ry,L=17.,D=7.,H=3.1):
    W=frame(x,z,ry);P2='#8a5a34'
    with g.push(x,0,z,ry):
        ho=[(-1.25,0,1.25,2.6)]+[(s*c-1.15,.9,s*c+1.15,2.45) for s in(-1,1) for c in(3.4,6.4)]
        g.wall('cstone',-L/2,-.2,L/2,1.0,0,[ho[0]],'#e8d6b8',sub=.7);g.wall('plaster',-L/2,1.0,L/2,H,0,[(a,max(b,1.),c,d) for a,b,c,d in ho],'#ecd9b4',sub=.7);bx('stone',0,.92,.05,L+.1,.14,.16,'#d8c8a8',sub=1.)
        for a,b,c,d in ho[1:]:
            g.quad('rwin' if 0 else 'cwin',(a,b,-.12),((a+c)/2,b,-.12),((a+c)/2,d,-.12),(a,d,-.12),uv=(.02,.02,.98,.98),sub=.8);g.quad('cwin',((a+c)/2,b,-.12),(c,b,-.12),(c,d,-.12),((a+c)/2,d,-.12),uv=(.02,.02,.98,.98),sub=.8);bx('wood',(a+c)/2,d,.02,c-a+.4,.20,.24,P2,sub=1.);bx('wood',(a+c)/2,b-.16,.08,c-a+.4,.14,.34,P2,sub=1.);[bx('wood',q,b,.02,.13,d-b,.24,P2,sub=1.) for q in(a-.05,c+.05)];lamp_(*W((a+c)/2,1.5,1.1),p=1.7,R=6.5);trough(g,(a+c)/2,b-.34,.32,c-a,[6,14,7],r)
        for s in(-1,1): g.quad('cdoor',(min(0,s*1.2),0,-.12),(max(0,s*1.2),0,-.12),(max(0,s*1.2),2.55,-.12),(min(0,s*1.2),2.55,-.12),'#ffffff',uv=(.05,.0,.95,1) if s>0 else (.95,.0,.05,1),sub=.8)
        for s in(-1,1):
            q=[(s*L/2,-.2,0),(s*L/2,-.2,-D),(s*L/2,H,-D),(s*L/2,H,0)];g.quad('cstone',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#e8d6b8',sub=.9);t=[(s*L/2,H,0),(s*L/2,H,-D),(s*L/2,H+2.6,-D/2)];g.tri('wood',*(t if s>0 else [t[1],t[0],t[2]]),'#b9824e')
        g.quad('cstone',(L/2,-.2,-D),(-L/2,-.2,-D),(-L/2,H,-D),(L/2,H,-D),'#e8d6b8',sub=1.2)
        def rf(x0,x1,z0,y0,zr,yr,s): q=[(x0,y0,z0),(x1,y0,z0),(x1,yr,zr),(x0,yr,zr)];g.quad('roof',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#ffd8c0',sub=.8)
        rf(-L/2-.6,L/2+.6,.9,H-.42,-D/2,H+2.75,1);rf(-L/2-.6,L/2+.6,-D-.9,H-.42,-D/2,H+2.75,-1);g.quad('wood',(L/2+.6,H-.52,.9),(-L/2-.6,H-.52,.9),(-L/2-.6,H+.0,0),(L/2+.6,H+.0,0),'#a87648',sub=1.);bx('wood',0,H-.60,.90,L+1.3,.2,.08,P2,sub=1.)
        # the porch with its gable
        for s in(-1,1): bx('cstone',s*1.95,-.1,1.75,.62,1.15,.62,'#e8d6b8',sub=.6);bx('wood',s*1.95,1.05,1.75,.26,2.15,.26,P2,sub=.8);[g.bar('wood',(s*1.95,2.5,1.75),(s*1.2,3.2,1.75),.12,.14,P2)]
        bx('wood',0,3.12,1.75,4.6,.22,.26,P2,sub=1.);[g.quad('roof',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#ffd8c0',sub=.8) for s in(-1,1) for q in [[(s*2.75,3.0,2.2),(s*2.75,3.0,-2.6),(0,4.85,-2.6),(0,4.85,2.2)]]];g.tri('wood',(-2.3,3.3,1.72),(2.3,3.3,1.72),(0,4.78,1.72),'#c89058');[g.bar('wood',(s*2.8,2.98,2.2),(0,4.86,2.2),.12,.26,P2) for s in(-1,1)];bx('wood',0,3.3,1.80,.16,1.4,.12,P2,sub=1.)
        bx('stone',0,-.1,1.3,4.8,.22,2.6,'#d8c8a8',sub=.8);lamp_(*W(0,2.6,1.7),p=2.2,R=7.5);g.lathe('lamp',0,2.66,1.5,[(.001,0),(.13,.05),(.15,.16),(.05,.26)],8,'#ffd48a')
        bx('cstone',L/2-2.6,H+.6,-D/2-.6,1.25,3.5,1.25,'#e8d6b8',sub=.7);bx('stone',L/2-2.6,H+4.1,-D/2-.6,1.5,.2,1.5,'#cdbda0',sub=1.)
        for a in(-L/2+.5,-L/2+1.7,-5.0,-2.6,2.6,4.9,L/2-1.6,L/2-.4): bush(g,a,.35,.9,.7,.5,.5,r.choice([[14,14,2],[4,14],[8,2],[7,2]]),30,r,(.35,.6))
club(26.,14.2,-pi/2)
# ---- trees, hedges, flowers
for x,z,h,q,n in((29.5,-27,14,6.2,330),(33,1.4,11.5,5.0,260),(27.6,29.5,13.5,6.0,330),(37,-19,10,4.2,180),(38,24,11,4.6,200),(17,39,13,5.6,300),(-9,43,12,5.2,250),(-22,40,14.5,6.2,300),(5.5,52,13,5.6,200),(-30,54,13,5.4,170),(28,45,12,5,200),(15,-38.5,16,6.6,340),(-3,-41,14,5.8,280),(-19,-38.5,16.5,6.8,330),(5,-58,13,5.4,170),(-38,-26,12.5,5.4,210),(-42,-6,13.5,5.8,220),(-39,14,12,5.2,210),(-41,33,13.5,5.6,210),(-54,2,14,6,130),(-55,-34,13,5.6,130),(-54,46,13,5.6,130),(36,-46,12.5,5.4,170)): oak(x,z,h,q,n)
hedge([(25.4,-29),(25.6,-23.4)]);hedge([(24.6,-1.6),(25,4.6)],1.2,p=.6);hedge([(24.4,24.4),(24.8,30.5)],1.3,p=.6);hedge([(24,34.2),(4,34.2)],1.3,p=.5);hedge([(-4,34.2),(-24,34.2)],1.3,p=.5);hedge([(20,-34.2),(-20,-34.2)],1.3,p=.5);hedge([(-25,-30),(-25,30)],1.2,p=.3)
bench(g,4.4,0,33.0,pi);bench(g,-7.,0,33.0,pi);stand(11,35.4,pi,11,3) if 0 else None
for s in(-1,1): stand(s*13,34.6,pi,12.5,3) if s<0 else None
# reeds and stones where the water begins
for i in range(60):
    z=r.uniform(-60,62);x=46.6+r.uniform(-.8,1.4)+1.8*math.sin(z*.11);k=r.random()
    if k<.5: [g.card(x+r.uniform(-.4,.4),.35,z+r.uniform(-.4,.4),1.0,1.1,r.uniform(0,pi),0,12,'#e8e6b0',nrm=(0,1,0)) for _ in range(3)]
    else: q=r.uniform(.4,1.1);g.lathe('cstone',x+.6,-.8,z,[(q,0),(q*.95,.5),(q*.6,.5+q*.5),(.001,.55+q*.6)],7,'#c8b8a0')
# a jetty with a rowing boat
for i in range(22): bx('wood',42.5+i*.62,-.02,-33,.56,.08,2.2,'#c39a6a',sub=1.5)
for i in range(6): [bx('wood',44.5+i*2.3,-2.6,-33+s*1.05,.2,3.2,.2,DW,sub=1.5) for s in(-1,1)]
# ---- the land around the lake
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);R=np.hypot(x*1.0,z*.92);base=ss(64,200,R)*(13+13*vnoise(x/70,z/70,4)+6*vnoise(x/31,z/31,5))
    lk=np.clip(1.25-np.hypot((x-128)/84,(z+4)/118),-1,1)*9   # deep where the lake is
    wide=ss(190,330,R)*(30+40*vnoise(x/110,z/110,8));y=np.maximum(base+wide,0)*(1-ss(-.6,1.2,lk))-ss(0,2.2,lk)*4.2
    return np.where((x<47)&(np.abs(z)<84)&(x>-62),np.minimum(y,-.3 if 0 else y),y)-.05
tint=lambda P,N:lin(hexc('#ffffff'))*np.array([1.5,1.7,.9])*np.ones((len(P),1));core=lambda x,z:(x>-54)&(x<42)&(z>-68)&(z<74)
meshland(hh,-300,330,-300,300,7.,core,tint,far=(150,380,'#e0c8a8'))
rs=random.Random(9);k=0
while k<330:
    x,z=rs.uniform(-190,300),rs.uniform(-240,240);y=float(hh(x,z));R=math.hypot(x,z)
    if y<.6 or R<88 or (abs(x)<66 and abs(z)<88): continue
    k+=1;h=rs.uniform(9,15);w=h*.92;t=rs.choice([0,1,2,2,3]);d=np.array([-x/R,.2,-z/R]);c='#fff2c0' if rs.random()<.5 else '#e8f0b8'
    for q in(0,1): g.card(x+rs.uniform(-1,1),y+h*(.40+.18*q),z+rs.uniform(-1,1),w,w*.9,math.atan2(d[0],d[2])+rs.uniform(-.4,.4),0,t,c,nrm=(0,1,0))
marks.update(water=-1.05,seats=seats);LIGHTS=lights
SUNRECT=(-31.,31.,-36.,38.,13)
def top(x,z): return np.zeros_like(x)
