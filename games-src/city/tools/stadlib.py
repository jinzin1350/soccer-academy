# What the sports grounds share. The pitch is made by the game (17 x 26 metres to each side); here is all that stands around it.
import sport; from sport import *
PW,PL=17.,26.;GX,GZ=18.5,28.1;TX,TZ=20.,29.6   # lines, boards, end of the game's own grass
IR='#3a4148';WO='#c08a56';DW='#8a5a34'
r=random.Random(7);seats=marks.setdefault('seats',[]);lights=[]
marks.update(cell=30,mid=[0,0],farat=95)
bx=lambda mat,x,y,z,w,h,d,c='#ffffff',**k:g.box(mat,x,y,z,w,h,d,c,**k)
def bar(a,b,w=.1,c=IR,h=None,m='plain'): g.bar(m,a,b,w,h,c)
def frame(x,z,ry,y0=0): return lambda a,b,c:(x+a*cos(ry)+c*sin(ry),y0+b,z-a*sin(ry)+c*cos(ry))
def lawn(x0,x1,z0,z1,c='#ffffff',st=1.4,mat='grass',y=-.012,hole=(TX,TZ)):   # grass around the pitch
    xs=[x0,-hole[0],hole[0],x1];zs=[z0,-hole[1],hole[1],z1]
    for i in range(3):
        for j in range(3):
            if i==1 and j==1: continue
            a,b,p,q=xs[i],xs[i+1],zs[j],zs[j+1]
            if b-a<.05 or q-p<.05: continue
            n=max(1,round((b-a)/st));m=max(1,round((q-p)/st));X,Z=np.meshgrid(np.linspace(a,b,n+1),np.linspace(p,q,m+1));P=np.stack([X,np.full_like(X,y),Z],-1).reshape(-1,3);k=(np.arange(m)[:,None]*(n+1)+np.arange(n)).ravel();F=np.concatenate([np.stack([k,k+n+1,k+n+2],1),np.stack([k,k+n+2,k+1],1)]);g.add(mat,P,np.tile([0,1,0],(len(P),1)),P[:,[0,2]]*[1,-1]/SIZE[mat],F,c,2)
def pfence(pts,h=1.0,c='#f6f4ee',gap=2.4):   # white posts and two boards
    for a,b in zip(pts,pts[1:]):
        a,b=np.array([a[0],0,a[1]],float),np.array([b[0],0,b[1]],float);l=np.linalg.norm(b-a);n=max(1,round(l/gap))
        for i in range(n+1): p=a+(b-a)*i/n;bx('plain',p[0],-.1,p[2],.12,h+.16,.12,c,sub=9)
        for yy in(h*.46,h*.86): g.bar('plain',a+[0,yy,0],b+[0,yy,0],.05,.14,c)
def oak(x,z,h=11,rad=4.6,n=230,ti=(0,1,2),y=0.): leaftree(g,x,y,z,h,rad,list(ti),r,n,trunk='#6a4c34')
def fir(x,z,h=9,rad=2.4,n=150,y=0.): leaftree(g,x,y,z,h,rad,[3],r,n,shape='cypress')
def hedge(pts,h=1.3,ti=(2,3),fl_=(4,8,14,7),n=9,p=.35):
    for a,b in zip(pts,pts[1:]):
        a,b=np.array(a,float),np.array(b,float);l=np.linalg.norm(b-a);m=max(1,round(l/1.5))
        for i in range(m): q=a+(b-a)*(i+.5)/m;f=r.random()<p;bush(g,q[0]+r.uniform(-.3,.3),h*.40,q[1]+r.uniform(-.3,.3),.95,h*.52,.8,[r.choice(fl_)]*2+[2] if f else list(ti),n+6,r,(.5,.85))
def lamp_(x,y,z,c=(1.,.62,.28),p=2.,R=9.): lights.append((x,y,z,c[0]*p,c[1]*p,c[2]*p,R))
def seat(W,a,b,c,ry,k=1): q=W(a,b,c);seats.append([round(q[0],2),round(q[1],2),round(q[2],2),round(ry,2)])
# ---- the old stand of wood
def stand(x,z,ry,L=17,rows=5,D=None,rc='#d8b48e',snow=None):   # looks along +z of its own
    W=frame(x,z,ry);D=rows*.85+.6;n=round(L/3.4)
    with g.push(x,0,z,ry):
        bx('fstone',0,-.2,-D/2+.1,L+.5,.75,D+.5,'#cfc0a8',skip='u',sub=.9)
        for i in range(rows):
            y=.55+i*.42;zc=-.35-i*.85;bx('wood',0,.5,zc,L,y-.45,.86,'#a87648',skip='ub',sub=.8);bx('wood',0,y+.34,zc-.10,L-.3,.07,.34,'#d8a468',sub=1.);[bx('wood',a,y,zc-.10,.10,.36,.3,DW,sub=9) for a in np.linspace(-L/2+.6,L/2-.6,n+2)]
            for a in np.arange(-L/2+.7,L/2-.5,.62):
                if r.random()<.62 and abs(a%5.6-2.8)>.35: seat(W,a+r.uniform(-.08,.08),y+.40,zc-.06,ry)
        H=4.3
        for a in np.linspace(-L/2+.1,L/2-.1,n+1):
            for q,h in((.05,H-.1),(-D+.1,H+1.0)): bx('wood',a,.3,q,.24,h-.3,.24,'#94643c',sub=1.)
            g.bar('wood',(a,H-.1,.45),(a,H+1.05,-D-.2),.16,.24,'#94643c')
            for s in(-1,1): g.bar('wood',(a,H-1.1,.05),(a+s*.95,H-.15,.05),.13,.13,'#94643c')
        for q,h in((.05,H-.1),(-D+.1,H+1.0)): bx('wood',0,h-.12,q,L+.3,.24,.2,'#94643c',sub=1.)
        bx('wood',0,.4,-D-.02,L,H+.5,.10,'#b07c4c',sub=.9);[g.quad('wood',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#a87648',sub=.9) for s in(-1,1) for q in [[(s*L/2,.4,.0),(s*L/2,.4,-D),(s*L/2,2.4,-D),(s*L/2,1.5,.0)]]]
        a,b=(H+.12,.75),(H+1.28,-D-.5);g.quad('slate',(-L/2-.5,a[0],a[1]),(L/2+.5,a[0],a[1]),(L/2+.5,b[0],b[1]),(-L/2-.5,b[0],b[1]),rc,sub=.8);g.quad('wood',(L/2+.5,a[0]-.1,a[1]),(-L/2-.5,a[0]-.1,a[1]),(-L/2-.5,b[0]-.1,b[1]),(L/2+.5,b[0]-.1,b[1]),'#c89a68',sub=.9);bx('wood',0,a[0]-.12,a[1],L+1.,.22,.07,'#94643c',sub=1.)
        if snow: snow(lambda u,v:np.stack([(u-.5)*(L+1.1),a[0]+.05+(b[0]-a[0])*v,a[1]+.05+(b[1]-a[1])*v],-1),L+1.1,abs(b[1]-a[1]))
        for a in(-L/3,0,L/3): g.lathe('lamp',a,H-.30,-1.2,[(.001,0),(.13,.05),(.15,.16),(.05,.26)],8,'#ffd48a');lamp_(*W(a,H-.4,-1.2),p=1.7,R=7)
