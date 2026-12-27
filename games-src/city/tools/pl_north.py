# Northern Arena: grass that was cleared of snow, one long stand of wood under a round snowy roof, firs and white mountains.
import stadlib; from stadlib import *
SUN=[.36,.44,-.82];SUNC=[1.15,.98,.80];SKY=[.60,.78,1.05];HOR=[.95,.98,1.06];AMB=[.46,.50,.58];GND=[.62,.66,.74]
SN='#ffffff';TI='#d98a3e';TD='#a85f26'
_f=open('/home/claude/world/tools/frost.py').read().split('\n');_a=[i for i,l in enumerate(_f) if l.startswith('def noise3')][0];_b=[i for i,l in enumerate(_f) if l.startswith('def tim(')][0];exec('\n'.join(_f[_a:_b]))
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);R=np.hypot(x,z*.9);return ss(44,150,R)*(12+9*vnoise(x/46,z/46,4))+ss(150,330,R)*(28+30*vnoise(x/90,z/90,8))+.35*vnoise(x/9,z/9,3)*ss(30,44,R)
lawn(-44,40,-58,58,'#e6ebf5',1.1,'snow')
# the soft edge: banks of snow pushed aside, in two rows
for off,w,h,sd in((21.4,1.5,.85,1),(23.0,1.6,1.25,3)):
    a,b=off,off+10.2
    for P in([(a,0,-b+2),(a,0,b-2)] if off<22 else None,[(-a,0,b-1),(-a,0,-b+1)],[(-a+1,0,-b),(a-1,0,-b)],[(a-1,0,b),(-a+1,0,b)]): P and ridge(P,w,h,seed=sd)
for i in range(70):
    s=r.choice([0,1,2]);x,z=((-21.4-r.uniform(-.7,1.2),r.uniform(-30,30)) if s==0 else (r.uniform(-20,20),(31.4+r.uniform(-.6,1.))*r.choice([-1,1])));q=r.uniform(.15,.5);g.lathe('snow',x,-.1,z,[(q,0),(q*.95,q*.35),(q*.6,q*.75),(.001,q*.9)],8,SN)
# ---- the long stand
def big():
    L=58.;x0=22.6;W=frame(x0,0,-pi/2);n=9;tr,ri=.86,.44;y0=1.25;D=n*tr
    with g.push(x0,0,0,-pi/2):
        bx('fstone',0,-.3,.02,L,1.55,.5,'#d8d4d0',skip='u',sub=1.);bx('wood',0,1.22,.05,L+.1,.10,.62,TI,sub=1.4)
        ai=[-24.6,-16.4,-8.2,0,8.2,16.4,24.6]
        for i in range(n):
            y,z=y0+i*ri-.05,-.25-i*tr;g.quad('conc',(-L/2,y,z),(L/2,y,z),(L/2,y,z-tr),(-L/2,y,z-tr),'#c8c4c0',sub=1.6);g.quad('conc',(-L/2,y+0,z-tr),(L/2,y,z-tr),(L/2,y+ri,z-tr),(-L/2,y+ri,z-tr),'#b0a8a4',sub=1.6)
            for a,b in zip([-L/2]+ai,ai+[L/2]):
                p,q=a+.55,b-.55
                if q-p<1: continue
                k=round((q-p)/.55);g.quad('seatw',(p,y+.04,z-.44),(q,y+.04,z-.44),(q,y+.50,z-.64),(p,y+.50,z-.64),'#a3223c',uv=(0,0,k/4,1),sub=1.4)
                for j in range(k):
                    if r.random()<.52: seat(W,p+(j+.5)*(q-p)/k,y+.40,z-.46,-pi/2)
                    elif r.random()<.35: g.lathe('snow',p+(j+.5)*(q-p)/k,y+.42,z-.58,[(.20,0),(.17,.07),(.001,.10)],7,SN)
            for a in ai: bx('wood',a,y,z-tr/2,1.0,.10,tr,'#d8a468',sub=1.4)
        yb=y0+n*ri;bx('wood',0,yb-.1,-D-.55,L,3.4,.3,'#b8783e',sub=1.2);bx('fstone',0,-.3,-D-.75,L,yb+.6,.5,'#c8c4c0',sub=2.)
        for a in ai: g.quad('cwin',(a-.9,yb+.25,-D-.38),(a+.9,yb+.25,-D-.38),(a+.9,yb+2.3,-D-.38),(a-.9,yb+2.3,-D-.38),uv=(.02,.02,.98,.98),sub=.9);lights.append((*W(a,yb+1.2,-D+1.2),1.6,1.0,.5,8))
        RH=lambda x:6.4+3.9*np.cos(np.clip(x/(L/2+1),-1,1)*pi/2)**.85   # the front edge of the roof
        rf=lambda u,v:np.stack([(u-.5)*(L+3),RH((u-.5)*(L+3))+.35+1.1*np.sin(v*pi*.62)-v*.35,3.4-v*(D+5.2)],-1)
        N_=44
        for i in range(N_):   # the wood below the roof
            u0,u1=i/N_,(i+1)/N_
            for j in range(5):
                v0,v1=j/5,(j+1)/5;A=[rf(np.array(p),np.array(q))-[0,.34,0] for p,q in((u0,v0),(u0,v1),(u1,v1),(u1,v0))];g.quad('hwood',A[0],A[1],A[2],A[3],'#e0a064',sub=2.2)
            a,b=[rf(np.array(q),np.array(0.)) for q in(u0,u1)];g.bar('wood',a-[0,.22,0],b-[0,.22,0],.18,.50,TD)
            if True:
                for k in range(3): p=a+(b-a)*(k+.5)/3+[0,-.42,.05];l=r.uniform(.25,.95);r.random()<.75 and g.lathe('ice',p[0],p[1]-l,p[2],[(.004,0),(.035,l*.55),(.06,l)],6,'#e8f4ff')
        sheet(rf,L+3,D+5.2,.55,60,12,.8,nz=.3)
        for a in [-L/2+.4]+ai+[L/2-.4]:   # the big ribs, bent like a bow
            t=(a/(L+3))+.5;P=[];top=rf(np.array(t),np.array(.02));bk=rf(np.array(t),np.array(.80))
            for s in np.linspace(0,1,9): q=(1-s)**2*np.array([a,yb-1.2,-D-.2])+2*s*(1-s)*np.array([a,bk[1]+1.6,-D-.2])+s*s*(top-[0,.75,0]);P.append(q)
            [g.bar('wood',p,q,.42,.62,TI) for p,q in zip(P,P[1:])];g.bar('wood',P[2],rf(np.array(t),np.array(.72))-[0,.4,0],.26,.3,TI);[bx('steel',a,p[1]-.05,p[2],.48,.1,.7,'#3a4148',sub=2) for p in(P[3],P[6])]
            lights.append((*W(a+2.,top[1]-2.2,-2.5),2.4,1.6,.8,11));g.lathe('lamp',a+2.,top[1]-1.4,-2.5,[(.001,0),(.2,.06),(.22,.2),(.05,.3)],9,'#ffdca0');g.bar('metal',(a+2.,top[1]-1.1,-2.5),(a+2.,top[1]-.1,-2.5),.05,c if 0 else .05,'#2a2f36')
        for s in(-1,1):
            bx('fstone',s*(L/2+.5),-.3,-.6,2.6,4.6,3.2,'#e0dcd8',skip='u',sub=1.);slabsnow(s*(L/2+.5),4.3,-.6,2.9,3.5,.42);g.bar('wood',(s*(L/2+.5),4.1,-.4),(s*(L/2-.6),RH(L/2)+.0,1.6),.5,.6,TI);bx('fstone',s*(L/2+.5),-.3,-D+.4,2.6,6.6,3.0,'#e0dcd8',skip='u',sub=1.2);bx('wood',s*(L/2-.0),1.0,-D/2,.3,5.0,D,'#b8783e',sub=1.2)
big()
stand(-10,35.4,pi,15,4,rc='#8a8078',snow=lambda f,a,b:sheet(f,a,b,.34,20,6,.5));stand(9.5,35.4,pi,15,4,rc='#8a8078',snow=lambda f,a,b:sheet(f,a,b,.34,20,6,.5))
# ---- firs, stones, land, mountains
for x,z,h,R in((-27,-24,11,2.9),(-30,-8,13.5,3.5),(-27.5,9,10.5,2.8),(-31,24,14,3.6),(-26,33,10,2.7),(27,38,13,3.4),(21.4,41,10,2.8),(33,42,15,3.8),(1,42.5,11,3.),(-20,43,13.5,3.5),(24,-40,14,3.6),(33,-37,12,3.2),(13,-38.5,10.5,2.8),(2,-41,13.5,3.5),(-9,-38,11,3.),(-20,-39.5,14,3.7),(-30,-38,11,3.),(40,-31,13,3.4),(41,34,12,3.2)): fir(x,-.05,z,h,R,64)
for x,z,s in((-24.8,-14,.9),(-25.4,17,1.1),(19,-35.5,.9),(-14,-35.6,1.1),(20.8,36.6,1.)): rockk(x,0,z,s,int(x*7+z))
meshland(hh,-330,330,-330,330,8.,lambda x,z:(x>-38)&(x<34)&(z>-52)&(z<52),lambda P,N:lin(hexc('#dfe6f2'))*np.ones((len(P),1)),far=(200,520,'#cfe0f4'),mat='snow')
k=0
while k<520:
    x,z=r.uniform(-250,280),r.uniform(-250,250);R=math.hypot(x,z)
    if R<52 or (abs(x)<44 and abs(z)<54): continue
    k+=1;far_fir(x,z,r.uniform(8,16))
peaks(-pi*.98,pi*.02,620,.95,-50,20,'#7d97ae','#8ea6c6',5);peaks(-pi*.02,pi*1.04,640,.85,-50,20,'#7d97ae','#8ea6c6',8)
marks.update(seats=seats,farat=88);LIGHTS=lights
SUNRECT=(-31.,31.,-36.,38.,13)
def top(x,z): return np.zeros_like(x)
