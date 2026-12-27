# The five basketball places (pictures hoops-01..05). The ring stands over x 0, z 0; the court runs to +z (7.5 to each side, 28 long). Everything between z 0 and 24 fits to itself, so that a long street can be made of it.
_t=open('/home/claude/world/tools/kr_streets.py').read().split('\n');_ix=lambda p,s=0:[i for i,l in enumerate(_t) if i>=s and l.startswith(p)][0]
exec(compile('\n'.join(_t[:_ix('# ---- 0 Kens')]),'kr','exec'))
_s=open('/home/claude/world/tools/hoop.py').read().split('\n')
def grab2(a,b): i=[k for k,l in enumerate(_s) if l.startswith(a)][0];j=[k for k,l in enumerate(_s) if l.startswith(b)][0];return '\n'.join(_s[i:j])
exec(grab2('def tank(','# a factory'));exec(grab2('def fesc(','def planter('))
LIGHTS=lights;Y0=0.;NAVY='#1f3f74';OR='#f0742a';YL='#ffc83a'
def LL(x,y,z,p=1.6,R=8,c=(1.,.78,.5)): lights.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,R))
def flat(mat,x0,x1,z0,z1,y=-.012,c='#ffffff',sub=.6): g.quad(mat,(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0),c,sub=sub)
def sit(x,y,z,ry,p=.6): r.random()<p and seats.append([round(x,2),round(y,2),round(z,2),round(ry,2)])
def chain(a,b,h=3.4,c='#4a5058',base=0.,gap=2.5,ivy=0,mat='mesh'):
    a,b=np.array(a,float),np.array(b,float);l=float(np.linalg.norm(b-a));n=max(1,round(l/gap));m=(a+b)/2;ry=math.atan2(-(b-a)[1],(b-a)[0])
    with g.push(m[0],0,m[1],ry):
        for i in range(n+1): g.lathe('metal',-l/2+l*i/n,0,0,[(.055,0),(.055,h),(.08,h+.02),(.07,h+.12),(.001,h+.15)],8,c)
        for y in(base+.12,h-.02): g.tube('metal',[(-l/2,y,0),(l/2,y,0)],.035,6,c)
        for i in range(n):
            u0,u1=-l/2+l*i/n,-l/2+l*(i+1)/n;g.quad('mesh',(u0,base+.12,0),(u1,base+.12,0),(u1,h,0),(u0,h,0),col='#8a9098',sub=3);g.quad('mesh',(u1,base+.12,0),(u0,base+.12,0),(u0,h,0),(u1,h,0),col='#8a9098',sub=3)
        for i in range(int(l*ivy)): u=r.uniform(-l/2,l/2);y=min(r.uniform(.1,h),r.uniform(.1,h+1));bush(g,u,y,-.12+r.uniform(-.05,.1),.5,.45,.16,(2,12,1),9,r,(.3,.55))
def palm(x,z,h=6.2,lean=.9,y=0.,a0=0.):
    P=[(x+lean*t*t*cos(a0),y+h*t,z+lean*t*t*sin(a0)) for t in np.linspace(0,1,9)];g.tube('wood',P,.17,9,'#b08a60');e=P[-1];g.lathe('wood',e[0],e[1]-.5,e[2],[(.16,0),(.30,.3),(.22,.6),(.001,.75)],10,'#9a7448')
    for k in range(3):
        for a in np.linspace(0,2*pi,8)[:-1]+k*.45: g.card(e[0]+cos(a)*(1.35-.2*k),e[1]-.25+.28*k,e[2]+sin(a)*(1.35-.2*k),1.6,3.1,-a+pi/2,1.25-.35*k,13,'#d0f090',nrm=(0,1,0))
def drum(x,z,c): g.lathe('metal',x,0,z,[(.29,0),(.30,.03),(.29,.28),(.31,.30),(.29,.32),(.29,.60),(.31,.62),(.29,.64),(.29,.90),(.30,.92),(.27,.91),(.001,.90)],16,c)
def bulbs(a,b,n,sag=.8,p=.7):
    a,b=np.array(a,float),np.array(b,float);P=[a+(b-a)*t-np.array([0,4*sag*t*(1-t),0]) for t in np.linspace(0,1,n+1)];g.tube('metal',P,.014,4,'#1c1a20')
    for i,q in enumerate(P[1:-1]): g.lathe('lamp',q[0],q[1]-.2,q[2],[(.001,0),(.07,.03),(.085,.10),(.03,.18)],8,'#ffd080');i%3==1 and LL(q[0],q[1]-.25,q[2],p,6,(1.,.66,.34))
marks.pop('shore',None);marks.update(cell=24,mid=[0,12],farat=9999,seats=seats);SUNRECT=(-9,9,-4,29,14)
def top(x,z): return np.zeros_like(x)
