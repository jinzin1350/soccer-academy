# What stands at the end of every street: trees, hills and the towers by the lake. It moves along with the runner.
import stadlib; from stadlib import *
SUN=[-.48,.70,-.53];SUNC=[1.2,1.05,.85];SKY=[.52,.68,1.0];HOR=[.98,.98,.98];AMB=[.46,.46,.46];GND=[.40,.40,.36]
rs=random.Random(6);used=[]
def tw(x,z,w,h,c,mat='wing'):
    with g.push(x,-2,z,rs.uniform(-.3,.3)):
        for j in range(4):
            with g.push(0,0,0,j*pi/2): g.quad(mat,(-w/2,0,w/2),(w/2,0,w/2),(w/2,h,w/2),(-w/2,h,w/2),c,uv=(0,0,max(1,round(w/9)),max(1,round(h/9))/2),sub=99)
        g.quad('plain',(-w/2,h,w/2),(w/2,h,w/2),(w/2,h,-w/2),(-w/2,h,-w/2),'#d0dae4',sub=99);rs.random()<.5 and g.box('plain',0,h,0,w*.5,h*.10,w*.5,'#b8c8d8',sub=99)
for i in range(400):
    x=rs.uniform(-120,120);z=rs.uniform(300,400);w=rs.uniform(12,20)
    if any(math.hypot(x-a,z-b)<w*1.2+3 for a,b in used): continue
    used.append((x,z));tw(x,z,w,rs.uniform(24,78)*(1.25-abs(x)/150),rs.choice(['#b0d0f0','#c8dcf0','#a0c0e8','#d8e4f0']))
# a tall tower with a round room at the top
g.lathe('plain',14,-2,292,[(5.5,0),(3.4,26),(2.6,78),(2.4,96)],10,'#e4e4e0');g.lathe('plain',14,92,292,[(2.4,0),(7.2,3.5),(8.,6.5),(7.,9.5),(3.,11.5)],20,'#c8d0d8');g.lathe('plain',14,103,292,[(2.2,0),(1.6,16),(3.,17),(2.6,19.5),(.8,21),(.45,44),(.001,45)],10,'#e8e8e4')
for i in range(260):
    x=rs.choice([-1,1])*rs.uniform(13,170);z=rs.uniform(170,285);h=rs.uniform(9,14);d=(-x*.004,.2,-1)
    for q in(0,1): g.card(x,h*.35+q*h*.16-1,z+q,h*.95,h*.86,pi+rs.uniform(-.3,.3),0,rs.choice([0,1,2,2]),'#f0ffd0',nrm=(0,1,-.4))
def hh(x,z): return ss(330,560,np.asarray(z,float))*(26+30*vnoise(np.asarray(x,float)/110,np.asarray(z,float)/110,4))-3
meshland(hh,-460,460,260,760,14.,lambda x,z:(z<300),lambda P,N:lin(hexc('#ffffff'))*np.array([1.2,1.45,.9]),far=(300,760,'#b8d0e4'))
marks.update(cell=60,mid=[0,30],farat=20,seats=[]);SUNRECT=(-10.,-9.,0.,1.,8)
def top(x,z): return np.zeros_like(x)
