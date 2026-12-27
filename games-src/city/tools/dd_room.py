# The dressing room of Dream Draft, from picture 23: a bend of wooden lockers, cups on lit shelves, a big blue disc with a gold ring, a star of light on the boards.
import sys; sys.path.insert(0,'/home/claude/world/tools'); from geo import *; import random
g=Geo();r=random.Random(4);col=[];fl=[];marks={};lights=[]
SUN=[.2,.9,.3];SUNC=[0,0,0];SKY=[.30,.26,.22];HOR=[.34,.28,.22];AMB=[.10,.09,.09];GND=[.2,.14,.08];LIGHTS=lights
NV,NV2,GO,WO='#2c4c86','#1f3a6c','#f0b848','#c49468';CZ,R=2.2,6.6;N=13;DA=.196
bx=lambda m,x,y,z,w,h,d,c='#ffffff',sub=.5:g.box(m,x,y,z,w,h,d,c,sub=sub)
def LL(x,y,z,p=1.,RR=6,c=(1.,.80,.58)): lights.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,RR))
# the floor
n=30
for i in range(n):
    x0=-9+18*i/n;x1=x0+18/n;g.quad('hwood',(x0,0,9),(x1,0,9),(x1,0,-5),(x0,0,-5),'#c89c70',sub=.45)
S=[(( .0 if 0 else 0)+ (2.1 if i%2==0 else .88)*sin(i*pi/5),(-1)*(2.1 if i%2==0 else .88)*cos(i*pi/5)*.95+.3) for i in range(10)]
for i in range(10):
    a,b=S[i],S[(i+1)%10];g.add('hwood',[(0,.006,.3),(b[0],.006,b[1]),(a[0],.006,a[1])],[(0,1,0)]*3,[(0,.12),(b[0]/2,b[1]/2),(a[0]/2,a[1]/2)],[(0,1,2)] if 1 else [(0,2,1)],'#fff6b8',0)
    g.add('hwood',[(0,.006,.3),(a[0],.006,a[1]),(b[0],.006,b[1])],[(0,1,0)]*3,[(0,.12),(a[0]/2,a[1]/2),(b[0]/2,b[1]/2)],[(0,1,2)],'#fff6b8',0)
w=2*R*math.tan(DA/2)
def cup(x,y,z,k):
    g.lathe('plain',x,y,z,[(.13*k,0),(.13*k,.07*k),(.10*k,.08*k)],14,'#2a1c14');g.lathe('metal',x,y+.08*k,z,[(.08*k,0),(.03*k,.06*k),(.035*k,.14*k),(.12*k,.22*k),(.17*k,.38*k),(.18*k,.48*k),(.16*k,.48*k),(.10*k,.30*k),(.001,.28*k)],18,GO)
    for s in(-1,1): g.tube('metal',[(x+s*.16*k,y+.50*k,z),(x+s*.26*k,y+.50*k,z),(x+s*.26*k,y+.38*k,z),(x+s*.12*k,y+.27*k,z)],.014*k,6,GO)
for i in range(N):
    a=(i-(N-1)/2)*DA;x,z=R*sin(a),CZ-R*cos(a)
    with g.push(x,0,z,-a):   # +z looks into the room
        h=2.55;g.quad('hwood',(-w/2,.5,-.55),(w/2,.5,-.55),(w/2,h,-.55),(-w/2,h,-.55),WO,sub=.35)
        for s in(-1,1):
            q=[(s*(w/2-.06),.5,-.55),(s*(w/2-.06),.5,0),(s*(w/2-.06),h,0),(s*(w/2-.06),h,-.55)];g.quad('hwood',*(q if s<0 else q[::-1]),WO,sub=.35)
        g.quad('hwood',(-w/2,h,-.55),(w/2,h,-.55),(w/2,h,0),(-w/2,h,0),WO,sub=.35)
        bx('plain',0,0,-.27,w,.46,.56,NV);bx('plain',0,.09,.02,w*.74,.28,.02,NV2);[bx('plain',0,yy,.04,w*.74,.015,.02,'#8aa0cc') for yy in(.08,.37)];bx('metal',0,.21,.055,.26,.03,.03,GO)
        bx('plain',0,.46,-.25,w-.02,.05,.62,'#d8a050');bx('plain',0,.51,-.24,w-.12,.11,.54,'#3a5c9c')
        for s in(-1,): bx('plain',s*w/2,0,.03,.13,h+.05,.12,NV);bx('metal',s*w/2,h-.02,.03,.17,.10,.17,GO);bx('metal',s*w/2,0,.03,.17,.16,.17,GO)
        g.tube('metal',[(-w/2+.05,2.12,-.3),(w/2-.05,2.12,-.3)],.014,6,GO);bx('lamp',0,h-.03,-.28,.22,.02,.12,'#e8c890')
        LL(x+.3*sin(a),2.42,z+.3*cos(a)-0.02,.55,3.)
        # a shirt on its hanger, or a ball and boots
        if i%2==0 and i!=6: 
            k=i%4==0;c='#2f6bff' if k else '#ffffff';c2='#ffd23f' if k else '#2f6bff'
            g.tube('metal',[(0,2.12,-.3),(0,2.02,-.3)],.01,5,GO);bx('plain',0,1.38,-.30,.44,.58,.07,c,.2);[g.quad('plain',(s*.20,1.94,-.255+0),(s*.20+s*.22,1.72,-.255),(s*.20+s*.13,1.62,-.255),(s*.20,1.72,-.255),c2,sub=.2) if s<0 else g.quad('plain',(.20,1.72,-.255),(.33,1.62,-.255),(.42,1.72,-.255),(.20,1.94,-.255),c2,sub=.2) for s in(-1,1)];bx('plain',0,1.38,-.26,.10,.57,.012,c2,.2)
        elif i!=6:
            g.tube('metal',[(0,2.12,-.3),(0,2.0,-.3)],.01,5,GO);g.tube('wood',[(-.22,1.86,-.3),(0,2.,-.3),(.22,1.86,-.3)],.018,6,'#f0b060');[bx('plain',s*.10+.1,.62,-.2,.09,.07,.24,'#ff6a2a' if i%3 else '#e8ff3a',.2) for s in(-1,1)]
        # the wall above
        bx('plain',0,h+.03,-.2,w+.05,.18,.42,NV);bx('plain',0,h+.21,-.2,w+.05,.03,.46,GO)
        g.quad('plain',(-w/2-.02,h+.2,-.35),(w/2+.02,h+.2,-.35),(w/2+.02,4.35,-.35),(-w/2-.02,4.35,-.35),NV2,sub=.3)
        if i in(1,2,3,4,8,9,10,11): bx('wood',0,3.02,-.18,w+.06,.09,.40,'#d8a060');bx('lamp',0,2.995,-.02,w+.04,.02,.03,'#e0b060');cup(0,3.11,-.18,[1.05,1.45,1.15,.95][(i%7)%4]);LL(x*.96,3.0,z+.45*cos(a),.25,1.6);LL(x*.93,3.95,z+.6*cos(a),.5,2.4)
        if i in(0,5,7,12): bx('lamp',0,h+.26,-.30,w*.5,.02,.03,'#3a70e8');LL(x*.95,h+.5,z+.3*cos(a),.9,1.8,(.15,.4,1.))
        g.quad('plain',(-w/2-.02,4.35,-.35),(w/2+.02,4.35,-.35),(w/2+.02,4.42,1.4),(-w/2-.02,4.42,1.4),'#f4e8d4',sub=.4)
        bx('lamp',0,4.36,.9,.16,.02,.16,'#fff0d0') if i%2 else 0
# the disc
ZD=CZ-R+.05
def face(mat,rr,z,c,y=3.42,n=48): g.add(mat,[(0,y,z)]+[(rr*cos(2*pi*k/n),y+rr*sin(2*pi*k/n),z) for k in range(n)],[(0,0,1)]*(n+1),[(0,0)]*(n+1),[(0,k+1,(k+1)%n+1) for k in range(n)],c,0)
face('metal',1.02,ZD,GO);face('plain',.96,ZD+.02,'#1c3878')
g.tube('metal',[(1.0*cos(t),3.42+1.0*sin(t),ZD+.02) for t in np.linspace(0,2*pi,49)],.04,8,GO)
def star(cx,cy,R1,z,c):
    P=[(cx,cy,z)]+[(cx+(R1 if k%2==0 else R1*.42)*sin(k*pi/5),cy+(R1 if k%2==0 else R1*.42)*cos(k*pi/5),z) for k in range(10)];g.add('plain',P,[(0,0,1)]*11,[(0,0)]*11,[(0,(k+1)%10+1,k+1) for k in range(10)],c,0)
star(0,3.42,.62,ZD+.03,'#ffd23f')
# the ceiling: rings of light
g.lathe('plain',0,4.42,1.6,[(9,0),(4.6,0),(4.6,.22),(3.4,.22),(3.4,.42),(.001,.42)][::-1],48,'#f4e6d0')
for R1,y in((4.5,4.55),(3.3,4.75)): g.tube('lamp',[(R1*cos(t),y,1.6+R1*sin(t)) for t in np.linspace(0,2*pi,65)],.035,6,'#ffd890')
for k in range(10): a=2*pi*k/10;LL(4.*cos(a),4.2,1.6+4*sin(a),1.0,8,(1.,.88,.72))
LL(0,4.,.8,3.0,7,(1.,.90,.74))
# behind the camera
for s in(-1,1): g.quad('plain',*[(s*8,0,9) if 0 else p for p in(((-7.5,0,9),(-7.5,0,-1),(-7.5,4.42,-1),(-7.5,4.42,9)) if s<0 else ((7.5,0,-1),(7.5,0,9),(7.5,4.42,9),(7.5,4.42,-1)))],NV2,sub=.8)
marks.update(cell=26,mid=[0,0],farat=999,seats=[]);SUNRECT=(-1,0,-1,0,8)
def top(x,z): return np.zeros_like(x)
