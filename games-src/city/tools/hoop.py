# Hoop Town: a street of brick factories, courts under the railway, a court on a roof and the round arena.
import sport; from sport import *
WW=7.; YT=0.; rnd=random.Random(5); r=random.Random(12)
def cr(z): return 3.5*np.sin((62-np.asarray(z,float))/40)
K.H=staticmethod(lambda z:0*np.asarray(z,float));K.cx=staticmethod(cr)
marks.update(cell=34,mid=[0,-35],farat=150,spawn=[0,0,58,pi],name='Hoop Town'); marks['courts']=[]; SUN=[.55,.75,.40]
W0=lambda z:float(cr(z)-WW);E0=lambda z:float(cr(z)+WW)
BR=['#f2b09a','#eaa48c','#f6bba4','#e79a84'];DK='#23272d';OR='#ee6a1c';CO='#efe6d6'
zs=np.arange(66,-58,-1.);fl.append(dict(k='strip',z0=66.,st=-1.,x0=[round(W0(z),2) for z in zs],x1=[round(E0(z),2) for z in zs],y=[0. for z in zs]))
ground('slabs',lambda z:cr(z)-WW-.7,lambda z:cr(z)+WW+.3,66,-56,'#e6d6c0')
for s in(-1,1):
    ground('brick',lambda z:cr(z)+s*(WW-1.9)-.42,lambda z:cr(z)+s*(WW-1.9)+.42,66,-56,'#d99a86',lift=.012);[ground('stone',lambda z:cr(z)+s*(WW-1.9)+t-.07,lambda z:cr(z)+s*(WW-1.9)+t+.07,66,-56,'#d8ccb4',lift=.016) for t in(-.48,.48)]
# ---- small helpers: a frame along a wall, things that stop you in that frame
def fr(a,b): a,b=np.array(a,float),np.array(b,float);l=float(np.linalg.norm(b-a));return a,(b-a)/l,l
def wl(p,d,x,z): return (float(p[0]+d[0]*x-d[1]*z),float(p[1]+d[1]*x+d[0]*z))
def BL(p,d,x0,x1,z0,z1,y0,y1): q=wl(p,d,(x0+x1)/2,(z0+z1)/2);B(q[0],q[1],abs(x1-x0)/2,abs(z1-z0)/2,float(np.arctan2(-d[1],d[0])),y0,y1)
def lamp(x,y,z,k=1.):   # a round lamp in a cage under a hood
    g.lathe('metal',x,y,z,[(.03,.5*k),(.05,.34*k),(.24*k,.16*k),(.25*k,.12*k)],10,DK);g.lathe('lamp',x,y,z,[(.001,-.20*k),(.11*k,-.16*k),(.16*k,-.02*k),(.14*k,.12*k)],10,'#ffd58a')
def walllamp(x,y,z): g.tube('metal',[(x,y+.3,z),(x,y+.55,z+.18),(x,y+.52,z+.42),(x,y+.40,z+.46)],.035,6,DK);lamp(x,y-.08,z+.46,.95)
def hoopm(x,y,z,ry,kind='wall',back=1.):
    with g.push(x,y,z,ry):
        h=2.9;b=-.44;g.box('plain',0,h-.12,b-.05,1.34,.94,.07,'#f7f8f8',sub=9)
        for a in((-.67,.67),): 
            for yy in(h-.12,h+.82): g.box('plain',0,yy-.03,b-.04,1.40,.06,.10,DK,sub=9)
            for xx in a: g.box('plain',xx,h-.12,b-.04,.06,.94,.10,DK,sub=9)
        for q in((-.24,h+.10,.03,.36),(.24,h+.10,.03,.36)): g.box('plain',q[0],q[1],b-.005,q[2],q[3],.012,'#d8501c',sub=9)
        for yy in(h+.09,h+.45): g.box('plain',0,yy,b-.005,.51,.03,.012,'#d8501c',sub=9)
        g.tube('plain',[(.24*cos(t),h,.24*sin(t)) for t in np.linspace(0,2*pi,21)],.022,6,'#f05a1c');g.box('plain',0,h-.07,b+.10,.20,.09,.22,'#f05a1c',sub=9)
        for sg in(1,-1):
            n=12;P=[];U=[]
            for j,(rr,hh_) in enumerate(((.235,0),(.19,-.17),(.155,-.32),(.165,-.46))):
                for i in range(n+1): t=2*pi*i/n;P.append((rr*cos(t),h+hh_,rr*sin(t)));U.append((i/n*3,j*.55))
            F=[f for j in range(3) for i in range(n) for f in((j*(n+1)+i,(j+1)*(n+1)+i,(j+1)*(n+1)+i+1),(j*(n+1)+i,(j+1)*(n+1)+i+1,j*(n+1)+i+1))];F=[f[::sg] for f in F];g.add('mesh',P,[(p[0]*sg,0,p[2]*sg) for p in P],U,F,'#ffffff')
        if kind=='wall':
            for s in(-1,1): g.bar('metal',(s*.35,h+.55,b-.06),(s*.35,h+.55,b-back),.09,.09,DK);g.bar('metal',(s*.35,h+.55,b-.06),(s*.35,h-.35,b-back),.07,.07,DK)
            g.box('metal',0,h-.55,b-back,1.0,1.4,.08,DK,sub=9)
        else:
            k=1.5 if kind=='pole' else 2.4;R=.10 if kind=='pole' else .2;c=DK if kind=='pole' else '#1d3f78';g.tube('metal' if kind=='pole' else 'plain',[(0,0,b-k),(0,1.2,b-k)]+[(0,h+.38-.95+.95*sin(q),b-k+.95*(1-cos(q))) for q in np.linspace(0,pi/2,7)]+[(0,h+.38,b-.06)],R,8,c);g.bar('metal',(0,h-.3,b-k*.95),(0,h+.05,b-.08),.08,.08,DK)
            if kind=='pole': g.lathe('metal',0,0,b-k,[(.24,0),(.24,.06),(.12,.12)],10,DK)
            else: g.box('plain',0,0,b-k,1.1,.9,1.3,OR,sub=9);g.box('plain',0,0,b-k+.75,.7,1.9,.25,OR,sub=9)
    if kind!='wall': d=(sin(ry),cos(ry));k=1.94 if kind=='pole' else 2.84;C((x-d[0]*k,z-d[1]*k,.14 if kind=='pole' else .7,y-1,y+4))
def tank(x,y,z,k=1.):
    with g.push(x,y,z,0,k):
        for a,b in((-1,-1),(1,-1),(1,1),(-1,1)): g.box('metal',a*1.15,0,b*1.15,.16,2.6,.16,DK,sub=9)
        for a,b in(((-1,-1),(1,-1)),((1,-1),(1,1)),((1,1),(-1,1)),((-1,1),(-1,-1))): g.bar('metal',(a[0]*1.15,.2,a[1]*1.15),(b[0]*1.15,2.4,b[1]*1.15),.07,.07,DK);g.bar('metal',(b[0]*1.15,.2,b[1]*1.15),(a[0]*1.15,2.4,a[1]*1.15),.07,.07,DK);g.bar('metal',(a[0]*1.15,2.5,a[1]*1.15),(b[0]*1.15,2.5,b[1]*1.15),.18,.18,DK)
        g.lathe('wood',0,2.6,0,[(.01,0),(1.72,0),(1.78,1.5),(1.72,3.1)],22,'#cf8a48',uvs=4);[g.lathe('metal',0,2.6+h,0,[(1.80,0),(1.81,.07)],22,'#3a3d42') for h in(.25,.9,1.6,2.3,2.85)];g.lathe('metal',0,5.7,0,[(2.0,0),(1.95,.08),(.12,1.0),(.10,1.15),(.001,1.2)],18,'#8a949c')
# a factory: brick, big windows, stone sills, a dark top edge
def windows(L_,y,fl_,fh,z=0,skip=lambda i,j:0,w=1.75,h=2.25,far=0):
    n=max(1,round(L_/3.05))
    for j in range(fl_):
        for i in range(n):
            if skip(i,j): continue
            c=(i+.5)*L_/n;yy=y+j*fh+.85;k=r.choice([.30,.42,.55,.8,1.05,1.25]);u=(0,0,1,1) if r.random()<.5 else(1,0,0,1);g.quad('lwin',(c-w/2,yy,z+.02),(c+w/2,yy,z+.02),(c+w/2,yy+h,z+.02),(c-w/2,yy+h,z+.02),lin2(k),uv=u,sub=1.3 if not far else 99)
            g.box('stone',c,yy-.16,z+.07,w+.34,.16,.2,CO,skip='b',sub=2);g.box('stone',c,yy+h,z+.05,w+.4,.24,.14,CO,skip='b',sub=2)
            if not far: [g.box('plain',c+s*(w/2+.03),yy,z+.05,.07,h,.10,DK,skip='b',sub=2) for s in(-1,1)]
def lin2(k): v=np.clip(k,0,1.25);return np.array([v,v*(.97),v*(.93)])[None] if 0 else '#%02x%02x%02x'%tuple(int(min(255,255*(v**.45)*q)) for q in(1,.985,.96))
def loft(a,b,D,fl_,base=0.,deep=0.,ci=0,fh=3.4,skip=lambda i,j:0,sides=(1,1,1),far=0,front=1,y1=None,fe=()):
    p,d,l=fr(a,b);H_=fl_*fh+1.2;c=BR[ci%4]
    with place(p,d,base):
        for k,(ax,az,ry,L_) in enumerate(((0,0,0,l),(l,0,pi/2,D),(l,-D,pi,l),(0,-D,-pi/2,D))):
            if k and not sides[k-1]: continue
            if k==0 and not front: continue
            with g.push(ax,0,az,ry):
                g.quad('brick',(0,-deep,0),(L_,-deep,0),(L_,H_,0),(0,H_,0),c,sub=1.5 if not far else 6,uv=(0,-deep/1.25,L_/1.25,H_/1.25));windows(L_,0 if not deep else -deep,fl_ if not deep else fl_+int(deep//fh),fh,0,skip if k==0 else(lambda i,j:0),far=far) if not deep else windows(L_,-(int(deep//fh))*fh,fl_+int(deep//fh),fh,0,skip if k==0 else(lambda i,j:0),far=far)
                for t in(.35,L_-.35): g.box('brick',t,-deep,.10,.7,H_+deep,.2,c,skip='bu',sub=1.6 if not far else 9)
                g.box('brick',L_/2,H_-.95,.12,L_+.24,.5,.24,c,skip='b',sub=1.5);g.box('plain',L_/2,H_-.45,.26,L_+.7,.42,.56,DK,sub=1.5);[g.box('plain',.5+t*(L_-1)/max(1,int(L_/1.1)),H_-.75,.24,.16,.3,.42,DK,sub=9) for t in range(int(L_/1.1)+1)] if not far else 0
        g.quad('conc',(0,H_-.35,0),(l,H_-.35,0),(l,H_-.35,-D),(0,H_-.35,-D),'#cfc8ba',sub=2.4)
        for(x,f0,f1) in fe: fesc(x,f0,f1,fh)
    BL(p,d,0,l,-D,0,base-deep-3,base+H_);return p,d,l
def fesc(x,f0,f1,fh,w=3.6,dp=1.15):
    for j in range(f0,f1):
        y=j*fh+.55;g.box('metal',x,y-.08,dp/2+.05,w,.07,dp,'#2b2f35',sub=2)
        for q in(((x-w/2,y,.1),(x-w/2,y,dp)),((x-w/2,y,dp),(x+w/2,y,dp)),((x+w/2,y,dp),(x+w/2,y,.1))): [g.bar('metal',(q[0][0],y+v,q[0][2]),(q[1][0],y+v,q[1][2]),.045,.045,DK) for v in(.95,.5)]
        for i in range(10): g.box('metal',x-w/2+w*i/9,y,dp,.028,.95,.028,DK,sub=9)
        for s in(-1,1): g.bar('metal',(x+s*(w/2-.1),y-.08,dp),(x+s*(w/2-.1),y-.85,.05),.06,.06,DK)
        if j<f1-1:
            s=1 if j%2 else -1;a=(x-s*(w/2-.5),y);b=(x+s*(w/2-.7),y+fh)
            for zz in(.25,.85): g.bar('metal',(a[0],a[1],zz),(b[0],b[1],zz),.05,.16,DK);g.bar('metal',(a[0],a[1]+.9,zz),(b[0],b[1]+.9,zz),.035,.035,DK)
            for i in range(1,14): t=i/14;g.box('metal',a[0]+(b[0]-a[0])*t,a[1]+fh*t,.55,.22,.03,.6,'#2b2f35',sub=9)
def planter(x,z,w,d,y=0.,ti=((6,),(8,7),(10,2)),n=0,tr=None):
    g.box('brick',x,y,z,w,.62,d,BR[0],skip='u',sub=1);g.box('stone',x,y+.62,z,w+.16,.12,d+.16,CO,sub=1);g.box('grass',x,y+.70,z,w-.2,.08,d-.2,'#a08a60',skip='u',sub=1)
    for i in range(n or max(2,round(w*d*3))): bush(g,x+r.uniform(-.38,.38)*w,y+.95,z+r.uniform(-.38,.38)*d,.42,.30,.42,list(ti[i%len(ti)]),16,r,(.26,.42))
    B(x,z,w/2+.05,d/2+.05,0,y-1,y+1.2)
    if tr: leaftree(g,x,y+.6,z,tr,tr*.36,[0,1,10],r,130);C((x,z,.3,y,y+4))
# ================= the railway on its piers
ZA,ZB,NB=45.,-54.,7;Z_=np.linspace(ZA,ZB,NB+1);DP=9.
def pier(p,d,x):
    for y0,h,w,z0,z1 in((-.3,.75,2.0,-DP,.35),(.45,4.0,1.62,-DP+.1,.18),(4.45,.28,1.9,-DP,.32),(4.73,.42,2.1,-DP,.42)): g.box('conc',x,y0,(z0+z1)/2,w,h,z1-z0,'#efe8da',skip='u' if y0<0 else '',sub=1.1)
    BL(p,d,x-.85,x+.85,-DP,.22,-1,6)
def girder(p,d,l,z,sg,full=1):
    # painted plates with ribs, a rail on top; sg +1 looks to the street
    y0,y1=5.15,6.75;q=[(0,y0+.12,z),(l,y0+.12,z),(l,y1,z),(0,y1,z)];g.quad('steel',*(q if sg>0 else [q[1],q[0],q[3],q[2]]),'#ffffff',sub=1.2,uv=(0,0,round(l/1.75),1) if sg>0 else(round(l/1.75),0,0,1))
    for y,h,w in((y0,.16,.62),(y1-.06,.16,.62)): g.box('steel',l/2,y,z-sg*.16,l,h,w,'#e0e4ea',sub=1.4)
    if not full: return
    n=round(l/1.75)
    for i in range(n+1): g.box('steel',l*i/n,y0+.16,z+sg*.09,.12,y1-y0-.2,.2,'#d4dae2',skip='b',sub=9)
    for s,x in((1,1.0),(-1,l-1.0)):
        g.bar('steel',(x,y0-.35,z+sg*.06),(x+s*1.9,y1-.1,z+sg*.12),.34,.16,'#cfd6de');a=[(x,y0-.7,z),(x+s*2.4,y0+.14,z),(x,y0+.14,z)];g.tri('steel',*(a if s*sg>0 else a[::-1]),'#d4dae2');g.tri('steel',*(a[::-1] if s*sg>0 else a),'#d4dae2')
    for yy in(.45,.95): g.tube('metal',[(0,y1+yy,z-sg*.05),(l,y1+yy,z-sg*.05)],.05,6,'#2f353d')
    for i in range(n+1): g.box('metal',l*i/n,y1,z-sg*.05,.10,1.05,.10,'#2f353d',sub=9)
rail_=[]
for k in range(NB):
    p,d,l=fr((W0(Z_[k])-.25,Z_[k]),(W0(Z_[k+1])-.25,Z_[k+1]))
    with place(p,d,0):
        pier(p,d,0) if k==0 else pier(p,d,0)
        if k==NB-1: pier(p,d,l)
        girder(p,d,l,.05,1);girder(p,d,l,-DP+.2,-1,1)
        g.quad('steel',(0,5.16,-DP+.2),(l,5.16,-DP+.2),(l,5.16,0),(0,5.16,0),'#7c838c',sub=1.1)
        for i in range(int(l/1.75)+1): g.box('steel',.2+i*1.75,4.86,-DP/2,.22,.32,DP-.6,'#aab2bc',skip='u',sub=1.4)
        g.quad('rough',(0,6.62,-.2),(l,6.62,-.2),(l,6.62,-DP+.4),(0,6.62,-DP+.4),'#b8aa98',sub=1.6)
        for i in range(int(l/.72)): g.box('wood',.36+i*.72,6.62,-4.5,.26,.14,2.7,'#6a4028',skip='u',sub=3)
        for z in(-3.78,-5.22): g.box('metal',l/2,6.76,z,l,.14,.09,'#8a7a70',skip='u',sub=3)
        for i in(.25,.5,.75): lamp(l*i,4.40,-1.0,1.35)
    rail_.append([*wl(p,d,0,-4.5)])
    if k==NB-1: rail_.append([*wl(p,d,l,-4.5)])
marks['rail']=[[round(a,2),6.9,round(b,2)] for a,b in rail_]
def court(p,d,l,flip,mural_u):
    with place(p,d,0):
        q=[(.95,.03,.1),(l-.95,.03,.1),(l-.95,.03,-DP+.45),(.95,.03,-DP+.45)];g.quad('hfloor',*q,uv=(0,0,1,1) if not flip else(1,0,0,1),sub=.7);g.p[-1]['k']=2
        g.quad('hmural',(.8,0,-DP+.45),(l-.8,0,-DP+.45),(l-.8,5.2,-DP+.45),(.8,5.2,-DP+.45),uv=mural_u,sub=1);BL(p,d,0,l,-DP-.3,-DP+.45,-1,9)
        x=.83 if not flip else l-.83;s=1 if not flip else -1;zz=(-DP+.55)/2
        # colours on the pier, too
        for r1,c in((3.1,'#e8662a'),(2.2,'#ecd9b4'),(1.5,'#1f8a86')):
            P=[(x+s*(.012+.004*(3.1-r1)),0,-DP+1)]+[(x+s*(.012+.004*(3.1-r1)),r1*sin(t),-DP+1+r1*1.25*cos(t)) for t in np.linspace(0,pi/2,13)];g.add('conc',P,[(s,0,0)]*14,[(a[2]/2.4,a[1]/2.4) for a in P],[((0,i+1,i) if s>0 else(0,i,i+1)) for i in range(1,13)],c)
        hoopm(x+s*1.45,0,zz,s*pi/2,'wall',1.0)
    h=wl(p,d,x+s*1.45,zz);a,b=wl(p,d,1.,.2),wl(p,d,l-1.,-DP+.6);f=(d[0]*s,d[1]*s)
    marks['courts'].append(dict(n='Railway court',y=.03,x0=min(a[0],b[0])-.8,x1=max(a[0],b[0])+3,z0=min(a[1],b[1]),z1=max(a[1],b[1]),h=[[round(h[0],3),round(h[1],3),round(float(np.arctan2(f[0],f[1])),4)]],b=[wl(p,d,l/2,zz)]))
    floor('flat',[wl(p,d,.8,.6),wl(p,d,l-.8,.6),wl(p,d,l-.8,-DP+.4),wl(p,d,.8,-DP+.4)],.03)
def front(p,d,l,kind,ci):
    with place(p,d,0):
        z=-1.7;m=l/2;c=BR[ci%4];w=2.5
        hs=[(m-4.9,.6,m-4.9+3.3,3.9),(m-1.25,0,m+1.25,3.9),(m+1.6,.6,m+4.9,3.9)]
        g.wall('brick',.8,0,l-.8,5.2,z,hs,c,sub=1.1);g.quad('slabs',(.8,.01,.1),(l-.8,.01,.1),(l-.8,.01,z),(.8,.01,z),'#dccbb4',sub=1);g.p[-1]['k']=2
        for x0,y0,x1,y1 in hs:
            dr=x1-x0<3;xm=(x0+x1)/2;g.quad('lwin',(x0,y0,z-.22),(x1,y0,z-.22),(x1,y1,z-.22),(x0,y1,z-.22),uv=(0,0,1 if dr else 1,1),sub=1.1);g.quad('plain',(x0,y0,z-.22),(x0,y0,z),(x0,y1,z),(x0,y1,z-.22),'#c89a80',sub=2);g.quad('plain',(x1,y0,z),(x1,y0,z-.22),(x1,y1,z-.22),(x1,y1,z),'#c89a80',sub=2);g.box('stone',xm,y1,z+.04,x1-x0+.5,.3,.16,CO,skip='b',sub=1.2)
            if dr:
                for s in(-1,1): g.box('plain',xm+s*.6,0,z-.14,1.16,2.6,.08,'#7a2c18' if kind else '#1d3f6a',sub=1.4);g.quad('lwin',(xm+s*.6-.42,.9,z-.09),(xm+s*.6+.42,.9,z-.09),(xm+s*.6+.42,2.4,z-.09),(xm+s*.6-.42,2.4,z-.09),uv=(0,.3,.5,.8),sub=2)
            else: g.box('stone',xm,y0-.16,z+.08,x1-x0+.4,.16,.26,CO,skip='b',sub=1.2)
        awning(g,m-5.1,3.7,4.0,z,['#1d4a86','#e0621c','#1f7a74'][ci%3],1.2,.5,c2='#f3e8d2');awning(g,m+1.4,3.7,4.0,z,['#1d4a86','#e0621c','#1f7a74'][ci%3],1.2,.5,c2='#f3e8d2')
    BL(p,d,0,l,-DP,-1.7,-1,9);floor('flat',[wl(p,d,.8,.6),wl(p,d,l-.8,.6),wl(p,d,l-.8,-1.8),wl(p,d,.8,-1.8)],0);return wl(p,d,l/2,.0)
marks['shops']=[]
for k in range(NB):
    p,d,l=fr((W0(Z_[k])-.25,Z_[k]),(W0(Z_[k+1])-.25,Z_[k+1]))
    if k in(0,4): court(p,d,l,k==4,(0,0,1,1) if k==0 else(1,0,0,1))
    else: q=front(p,d,l,k%2,k);marks['shops'].append([*q,k,float(np.arctan2(d[0],d[1])+0),*wl(p,d,l/2,-1.62)])
# things in front of the shops
def table(x,z):
    g.lathe('metal',x,0,z,[(.24,0),(.05,.05),(.04,.72)],8,DK);g.lathe('wood',x,.72,z,[(.001,0),(.46,0),(.46,.05),(.001,.05)],14,'#c98a4a')
    for a in(.4,2.5,4.6): g.lathe('wood',x+.75*cos(a),.42,z+.75*sin(a),[(.001,0),(.19,0),(.19,.05),(.001,.05)],10,OR);[g.bar('metal',(x+.75*cos(a)+.12*cos(b),.42,z+.75*sin(a)+.12*sin(b)),(x+.75*cos(a)+.18*cos(b),0,z+.75*sin(a)+.18*sin(b)),.03,.03,DK) for b in(0,2.1,4.2)]
    C((x,z,.5,-1,1.2))
for k in(3,): zc=float((Z_[k]+Z_[k+1])/2);[table(W0(zc+t)+1.0,zc+t) for t in(-3.4,3.4)]
for z in(38,24.5,10,-5.5,-19,-33,-47): x=W0(z)+1.35; 
for i,z in enumerate(Z_[1:-1]): x=W0(z)+1.5;planter(x,float(z),1.5,2.3,tr=5.2 if i%2==0 else None,ti=((8,7),(10,2),(8,)))
# ================= the factories behind the railway, and the two houses the train goes through
for k,(f0,ci) in enumerate(((7,0),(6,1),(7,2),(5,3),(6,0),(7,1),(6,2))):
    za,zb=Z_[k],Z_[k+1];x=lambda z:W0(z)-.25-DP-.4;loft((x(za),za),(x(zb),zb),10,f0,0,0,ci,skip=lambda i,j:j<2,sides=(1,0,1),fe=[(4.6,2,f0)] if k%2==0 else [(9.2,2,f0-1)])
    if k in(1,3,5): tank(x((za+zb)/2)-5,f0*3.4+.8,(za+zb)/2)
def portal(za,zb,sgn,fl_,ci):   # a house with a hole for the train; sgn: which end has the hole (z of za)
    xw=min(W0(za),W0(zb))-.25-DP-.4;xe=W0((za+zb)/2)-.1;z0,z1=min(za,zb),max(za,zb);H_=fl_*3.4+1.2;c=BR[ci]
    # the side to the street
    p,d,l=fr((xe,z1),(xe,z0))
    with place(p,d,0):
        hs=[(1.3+i*(l-2.6)/3+.35,.9,1.3+(i+1)*(l-2.6)/3-.35,5.6) for i in range(3)];g.wall('brick',0,0,l,H_,0,hs,c,sub=1.2)
        for x0,y0,x1,y1 in hs:
            xm,rr=(x0+x1)/2,(x1-x0)/2;yc=y1-rr;g.spandrel('brick',xm,yc,rr,y1+.01,.0,14,c);g.arch('brick',xm,yc,rr-.02,rr+.42,-.25,.07,n=14,col='#d98a72',key=0);g.quad('lwin',(x0,y0,-.25),(x1,y0,-.25),(x1,y1,-.25),(x0,y1,-.25),uv=(0,0,1,1),sub=1.1);[g.quad('plain',*q,'#c89a80',sub=2) for q in(((x0,y0,-.25),(x0,y0,0),(x0,yc,0),(x0,yc,-.25)),((x1,y0,0),(x1,y0,-.25),(x1,yc,-.25),(x1,yc,0)))];g.box('stone',xm,y0-.2,.1,x1-x0+.5,.2,.34,CO,sub=1.2)
        for i in range(4): walllamp(1.3+i*(l-2.6)/3,3.5,.05)
        g.box('stone',l/2,0,.06,l,.55,.16,CO,skip='b',sub=1.2);g.box('stone',l/2,6.5,.08,l,.3,.2,CO,skip='b',sub=1.2);windows(l,6.6,fl_-2,3.4);g.box('brick',l/2,H_-.95,.12,l+.24,.5,.24,c,skip='b',sub=1.5);g.box('plain',l/2,H_-.45,.26,l+.7,.42,.56,DK,sub=1.5)
        climber(g,[(.6,.4),(.5,3),(.9,6),(1.8,9),(1.2,12)],.08,r,(10,2,10),130,1.2)
    B((xw+xe)/2,(z0+z1)/2,(xe-xw)/2,(z1-z0)/2,0,-9,H_)
    for zz,hole in((za,1),(zb,0)):
        up=zz==z1;p,d,l=fr((xw,zz),(xe,zz)) if up else fr((xe,zz),(xw,zz))
        with place(p,d,0):
            tx=min(max(abs((W0(zz)-.25-4.5)-p[0]),4.4),l-4.2);hs=[(tx-3.1,6.55,tx+3.1,11.6)] if hole else [];g.wall('brick',0,-2,l,H_,0,hs,c,sub=1.3)
            if hole:
                g.spandrel('brick',tx,8.5,3.1,11.61,0,16,c);g.arch('stone',tx,8.5,3.08,3.6,-.4,.12,n=16,col=CO,key=1.5)
                for q in(((tx-3.1,6.4,-9),(tx+3.1,6.4,-9),(tx+3.1,11.6,-9),(tx-3.1,11.6,-9)),((tx-3.1,6.4,0),(tx-3.1,6.4,-9),(tx-3.1,11.6,-9),(tx-3.1,11.6,0)),((tx+3.1,6.4,-9),(tx+3.1,6.4,0),(tx+3.1,11.6,0),(tx+3.1,11.6,-9)),((tx-3.1,11.6,-9),(tx+3.1,11.6,-9),(tx+3.1,11.6,0),(tx-3.1,11.6,0))): g.quad('plain',*q,'#15171b',sub=3)
                g.quad('rough',(tx-3.1,6.62,0),(tx+3.1,6.62,0),(tx+3.1,6.62,-9),(tx-3.1,6.62,-9),'#6a6058',sub=3)
            windows(l,0 if not hole else 13.0,fl_-1 if not hole else max(0,fl_-4),3.4);g.box('plain',l/2,H_-.45,.26,l+.7,.42,.56,DK,sub=1.5)
    g.quad('conc',(xw,H_-.35,z1),(xe,H_-.35,z1),(xe,H_-.35,z0),(xw,H_-.35,z0),'#cfc8ba',sub=2.4);return xw,xe,H_
portal(45.6,65.,1,6,0);q=portal(-54.6,-62.4,1,5,2);tank((q[0]+q[1])/2,q[2]-.4,-60)
# ================= the east side: a house, stairs down to a yard, a roof with a court
YD=-8.4;RY=-.8;RX0,RX1,RZ0,RZ1=15.,41.,-3.,18.6
loft((E0(47)+.1,47.),(E0(65)+.1,65.),12.,4,0,14,1,fe=[(9,1,4)],skip=lambda i,j:0)
def erail(za,zb,n=None,deep=-16,post0=1,post1=1,x=None):
    x=x or(lambda z:E0(z)+.3);n=n or max(1,round(abs(za-zb)/5.2));Z=np.linspace(za,zb,n+1)
    for i,z in enumerate(Z):
        if(i==0 and not post0)or(i==n and not post1): continue
        X=x(z);g.box('conc',X,-.3,z,.86,1.6,.86,'#f3ead8',skip='u',sub=1);g.box('conc',X,1.3,z,1.06,.16,1.06,'#f7efe0',sub=1);B(X,z,.45,.45,0,-2,1.6)
        if i%2==0: walllamp_side(X-.43,.75,z)
    for a,b in zip(Z,Z[1:]):
        pa,pb=np.array([x(a),0,a]),np.array([x(b),0,b]);g.bar('conc',pa+[0,.1,0],pb+[0,.1,0],.5,.24,'#f3ead8');rail(g,[tuple(pa+[0,.2,0]),tuple(pb+[0,.2,0])],.92,.16);m=(pa+pb)/2;t=(pb-pa)/np.linalg.norm(pb-pa);B(m[0],m[2],np.linalg.norm(pb-pa)/2,.2,float(np.arctan2(-t[2],t[0])),-3,1.3)
        if deep: g.quad('conc',(pb[0]+.2,deep,pb[2]),(pa[0]+.2,deep,pa[2]),(pa[0]+.2,.1,pa[2]),(pb[0]+.2,.1,pb[2]),'#e6dccb',sub=1.6) if za>zb else 0
def walllamp_side(x,y,z): 
    with g.push(x,0,z,-pi/2): walllamp(0,y-.1,0)
erail(46.4,43.7,1,-9);erail(38.4,17.6,4,-9.5);erail(13.6,-56,13,-18)
# down from the street
def flight(x0,z0,dx,dz,n,y0,w,run=.36):   # goes down n steps in the direction dx,dz; w is the width
    for i in range(n):
        y=y0-.2*(i+1);X=x0+dx*run*(i+.5);Z=z0+dz*run*(i+.5);g.box('conc',X,y-1.2,Z,run if dx else w,1.2,run if dz else w,'#f0e7d6',skip='u',sub=1)
    L_=n*run
    if dx: floor('rampx',[(x0,z0-w/2),(x0+dx*L_,z0-w/2),(x0+dx*L_,z0+w/2),(x0,z0+w/2)],0,x0=x0,x1=x0+dx*L_,y0=y0,y1=y0-.2*n)
    else: floor('ramp',[(x0-w/2,z0),(x0+w/2,z0),(x0+w/2,z0+dz*L_),(x0-w/2,z0+dz*L_)],0,z0=z0,z1=z0+dz*L_,y0=y0,y1=y0-.2*n)
    for s in(-1,1):
        a=np.array([x0+(s*w/2 if dz else 0),y0,z0+(s*w/2 if dx else 0)]);b=a+np.array([dx*L_,-.2*n,dz*L_]);rail(g,[tuple(a+[0,.02,0]),tuple(b+[0,.02,0])],.95,.17);m=(a+b)/2;B(float(m[0]),float(m[2]),L_/2 if dx else .1,.1 if dx else L_/2,0,min(a[1],b[1])-1,max(a[1],b[1])+1.2)
XS=E0(41)+.55;g.quad('slabs',(E0(41)+.2,-.002,43.05),(XS+.02,-.002,43.05),(XS+.02,-.002,39.05),(E0(41)+.2,-.002,39.05),'#e6d6c0',sub=.8);g.p[-1]['k']=2;floor('flat',[(E0(41)-.6,43.05),(XS+.05,43.05),(XS+.05,39.05),(E0(41)-.6,39.05)],0);flight(XS,41.05,1,0,21,0,4.0);XL=XS+21*.36
g.quad('slabs',(XL-.02,-4.2,43.2),(XL+4.2,-4.2,43.2),(XL+4.2,-4.2,38.9),(XL-.02,-4.2,38.9),'#e0d2bc',sub=.8);g.p[-1]['k']=2;floor('flat',[(XL-.1,43.1),(XL+4.1,43.1),(XL+4.1,38.8),(XL-.1,38.8)],-4.2);g.box('conc',XL+2.1,-15,41.05,4.2,10.7,4.3,'#e6dccb',skip='ut',sub=1.6);rail(g,[(XL+.05,-4.2,43.1),(XL+4.1,-4.2,43.1),(XL+4.1,-4.2,38.9)],.95,.17);B(XL+2.,43.2,2.2,.12,0,-6,-3);B(XL+4.2,41,.12,2.2,0,-6,-3);B(XL-.0,39.0,.1,.1,0,-6,-3);g.box('conc',(XS+XL)/2,-12,41.05,XL-XS,8,3.7,'#e6dccb',skip='ut',sub=1.6)
flight(XL+2.2,38.9,0,-1,21,-4.2,3.4);rail(g,[(XL,-4.2,38.95),(XL+.5,-4.2,38.95)],.95,.17)
# the yard
YX1=45.;g.quad('slabs',(8.6,YD,38.95),(YX1,YD,38.95),(YX1,YD,RZ1),(8.6,YD,RZ1),'#d8c8b0',sub=.9);g.p[-1]['k']=2;floor('flat',[(8.6,38.9),(YX1,38.9),(YX1,RZ1),(8.6,RZ1)],YD)
g.quad('brick',(8.6,YD-6,38.9),(8.6+0,YD-6,38.9),(8.6,YD,38.9),(8.6,YD,38.9),BR[1]) if 0 else None
Zy=np.linspace(38.95,17.4,7)
for a,b in zip(Zy,Zy[1:]):   # the painted wall under the street
    pa,pb=E0(a)+.55,E0(b)+.55;u=(38.95-a)/21.5*2.6;v=(38.95-b)/21.5*2.6;g.quad('hmural',(pb,YD,b),(pa,YD,a),(pa,.1,a),(pb,.1,b),uv=(v,0,u,1.05),sub=1.1);B((pa+pb)/2-.3,(a+b)/2,.35,abs(a-b)/2+.1,float(np.arctan2(pa-pb,a-b)) if 0 else 0,YD-2,-.5)
g.box('brick',30,YD-8,39.3,30.4,8+9,.6,BR[1],skip='u',sub=1.3);B(30,39.4,15.4,.4,0,YD-2,YD+9) if 0 else B(33.2,39.3,12.,.45,0,YD-2,YD+9);B(12.2,39.3,3.6,.45,0,YD-2,-4.4)
loft((44.,58.),(18.,58.),16.,2,0,0,2,far=1,front=0) if 0 else None
parapet([(YX1,39),(YX1,33),(YX1,27),(YX1,21),(YX1,RZ1)],1.,.5,y=YD,deep=-9,mat='conc');parapet([(RX1,RZ1+.1),(YX1,RZ1+.1)],1.,.5,y=YD,deep=-9,mat='conc')
hz=30.5;hx=E0(hz)+.55;hoopm(hx+1.45,YD,hz,pi/2,'wall',1.);
g.quad('clay',(hx+.05,YD+.02,35.5),(hx+9,YD+.02,35.5),(hx+9,YD+.02,25.5),(hx+.05,YD+.02,25.5),'#2a5a9c',sub=.8) if 0 else None
P0=[(hx+.1,YD+.025,25.3),(17.0,YD+.025,25.3),(17.0,YD+.025,35.7),(hx+.1,YD+.025,35.7)]
g.quad('clay',P0[3],P0[2],P0[1],P0[0],'#2a5a9c',sub=.8);g.p[-1]['k']=2
def paint(x0,x1,z0,z1,y,c): g.quad('clay',(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0),c,sub=.8);g.p[-1]['k']=2
paint(hx+.1,hx+4.6,hz-1.75,hz+1.75,YD+.035,'#ef6f24');line([(hx+4.6,hz-1.75),(hx+4.6,hz+1.75)],YD+.045);[line([(hx+.1,hz+s*1.75),(hx+4.6,hz+s*1.75)],YD+.045) for s in(-1,1)];line(arc(hx+4.6,hz,1.6,-pi/2,pi/2),YD+.045);line([(17.0,25.3),(17.0,35.7)],YD+.045)
marks['courts'].append(dict(n='Yard court',y=YD+.03,x0=hx+.2,x1=30.,z0=24.2,z1=37.,h=[[round(hx+1.45,3),hz,round(pi/2,4)]],b=[[hx+5.4,hz]]))
for x,z in((26,36.2),(33,36.2),(42.6,36)): planter(x,z,1.7,1.7,YD,tr=5.4,ti=((10,2),(8,7)))
for x in(29.5,36.5): bench(g,x,YD,37.8,pi);B(x,37.8,.9,.4,0,YD-1,YD+1)
bench(g,43.6,YD,27,-pi/2);bench(g,43.6,YD,31,-pi/2);table_y=[(38,25),(39.5,30)]
# the house with the court on its roof
c=BR[3]
for(ax,az,ry,L_) in((RX0,RZ1,0,RX1-RX0),(RX1,RZ1,pi/2,RZ1-RZ0),(RX1,RZ0,pi,RX1-RX0),(RX0,RZ0,-pi/2,RZ1-RZ0)):
    with g.push(ax,RY,az,ry):
        dp=-YD+RY if ry==0 else 24.;g.quad('brick',(0,-dp-(0 if ry else 0),0),(L_,-dp,0),(L_,.35,0),(0,.35,0),c,uv=(0,-dp/1.25,L_/1.25,.28),sub=1.3);nf=int(dp//3.5);windows(L_,-3.75*1 if ry==0 and 0 else -.35-nf*3.5,nf,3.5);g.box('stone',L_/2,.05,.05,L_+.5,.32,.7,CO,sub=1.2)
        for t in(.35,L_-.35): g.box('brick',t,-dp,.10,.7,dp,.2,c,skip='bu',sub=1.6)
g.quad('conc',(RX0,RY-.01,RZ1),(RX1,RY-.01,RZ1),(RX1,RY-.01,RZ0),(RX0,RY-.01,RZ0),'#d6cdbd',sub=.9);g.p[-1]['k']=2;floor('flat',[(RX0,RZ1+.05),(RX1,RZ1+.05),(RX1,RZ0),(RX0,RZ0)],RY);B((RX0+RX1)/2,(RZ0+RZ1)/2,(RX1-RX0)/2,(RZ1-RZ0)/2,0,-60,RY-.35)
CX0,CX1,CZ0,CZ1=16.6,39.4,3.2,17.2;zc=(CZ0+CZ1)/2;xm=(CX0+CX1)/2;paint(CX0-1.1,CX1+1.1,CZ0-1.0,CZ1+1.0,RY+.015,'#e8662a');paint(CX0,CX1,CZ0,CZ1,RY+.028,'#24508c')
Yl=RY+.05
for a,b in(((CX0,CZ0),(CX1,CZ0)),((CX1,CZ0),(CX1,CZ1)),((CX1,CZ1),(CX0,CZ1)),((CX0,CZ1),(CX0,CZ0)),((xm,CZ0),(xm,CZ1))): line([a,b],Yl)
line(arc(xm,zc,1.75,0,2*pi,40),Yl)
for x,s in((CX0,1),(CX1,-1)):
    paint(min(x,x+s*4.8),max(x,x+s*4.8),zc-1.8,zc+1.8,RY+.04,'#ef6f24');line([(x,zc-1.8),(x+s*4.8,zc-1.8)],Yl);line([(x+s*4.8,zc-1.8),(x+s*4.8,zc+1.8)],Yl);line([(x+s*4.8,zc+1.8),(x,zc+1.8)],Yl);line(arc(x+s*4.8,zc,1.7,-pi/2,pi/2) if s>0 else arc(x+s*4.8,zc,1.7,pi/2,3*pi/2),Yl);rr=6.2;t=math.acos(0) ;line([(x,zc-rr)]+(arc(x+s*1.0,zc,rr,-pi/2,pi/2) if s>0 else arc(x+s*1.0,zc,rr,3*pi/2,pi/2))+[(x,zc+rr)],Yl);hoopm(x+s*1.35,RY,zc,s*pi/2,'pole')
marks['courts'].append(dict(n='Rooftop court',y=RY+.03,x0=RX0+.5,x1=RX1-.5,z0=1.8,z1=RZ1-.5,h=[[CX0+1.35,zc,round(pi/2,4)],[CX1-1.35,zc,round(-pi/2,4)]],b=[[xm-1.2,zc],[xm+1.2,zc]]))
BZ0,BZ1=14.3,16.9;FXA,FXB=33.2,35.
for q in([(RX0+.25,BZ0),(RX0+.25,8),(RX0+.25,RZ0+.25)],[(RX0+.25,RZ1-.25),(RX0+.25,BZ1)],[(RX0+.25,RZ1-.25),(24,RZ1-.25),(FXA,RZ1-.25)],[(FXB,RZ1-.25),(RX1-.25,RZ1-.25)],[(RX1-.25,RZ1-.25),(RX1-.25,8),(RX1-.25,RZ0+.25)],[(RX0+.25,RZ0+.25),(28,RZ0+.25),(RX1-.25,RZ0+.25)]): fence(q,RY,3.0,0.,DK,0)
tank(38.2,RY,-.4,1.02);B(38.2,-.4,1.4,1.4,0,RY-1,RY+9);bench(g,20,RY,.4,0);bench(g,26,RY,.4,0);[pot(g,x,RY,.2,1.05,'ball',[10,2],rnd) for x in(17,23,29,32.5)]
# the steel bridge to the roof
bx0,bx1=E0(15.6)-.1,RX0+.3;zz=(BZ0+BZ1)/2
for i in range(9): t=(i+.5)/9;g.box('steel',bx0+(bx1-bx0)*t,(RY)*t-.12,zz,(bx1-bx0)/9+.01,.14,BZ1-BZ0,'#c8ced6',sub=1)
for z in(BZ0,BZ1): g.bar('steel',(bx0,-.25,z),(bx1,RY-.25,z),.16,.42,'#dfe4ea');rail(g,[(bx0,.0,z),(bx1,RY,z)],1.,.18);B((bx0+bx1)/2,z,(bx1-bx0)/2,.1,0,-3,1.1)
floor('rampx',[(bx0-.3,BZ0),(bx1,BZ0),(bx1,BZ1),(bx0-.3,BZ1)],0,x0=bx0,x1=bx1,y0=0,y1=RY)
erail(17.6,17.0,1,0,1,0) if 0 else None
# the iron stairs from the yard to the roof
def iron(xa,xb,ya,yb,z0,z1):
    n=round((yb-ya)/.2);L_=xb-xa
    for i in range(n): t=(i+.5)/n;g.box('metal',xa+L_*t,ya+(yb-ya)*(i+1)/n-.05,(z0+z1)/2,abs(L_)/n+.03,.05,z1-z0,'#3a3f46',sub=9)
    for z in(z0,z1): g.bar('metal',(xa,ya-.02,z),(xb,yb-.02,z),.07,.26,DK)
    rail(g,[(xa,ya,z1),(xb,yb,z1)],.95,.2);floor('rampx',[(xa,z0),(xb,z0),(xb,z1),(xa,z1)],0,x0=xa,x1=xb,y0=ya,y1=yb)
def plat(x0,x1,y,z0,z1,rails): g.box('metal',(x0+x1)/2,y-.08,(z0+z1)/2,x1-x0,.08,z1-z0,'#3a3f46',sub=2);floor('flat',[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],y);[rail(g,[(a[0],y,a[1]),(b[0],y,b[1])],.95,.18) for a,b in rails]
zf0,zf1=RZ1+.12,RZ1+1.7;ym=(YD+RY)/2;iron(33.,27.2,YD,ym,zf0,zf1);plat(25.4,27.25,ym,zf0,zf1,[((27.2,zf1),(25.4,zf1)),((25.4,zf1),(25.4,zf0))]);iron(27.2,33.,ym,RY,zf0,zf1);plat(32.95,35.1,RY,RZ1-.6,zf1,[((33,zf1),(35.1,zf1)),((35.1,zf1),(35.1,zf0))])
B(30.2,zf1+.05,4.9,.08,0,YD-1,RY+1);B(25.35,(zf0+zf1)/2,.08,.9,0,YD-1,RY+1);B(35.15,(zf0+zf1)/2,.08,.9,0,RY-1.4,RY+1);[g.box('metal',x,YD,zf1,.14,(RY-YD) if x>30 else (ym-YD),.14,DK,sub=9) for x in(25.4,35.1)]
# the green bank under the street
Zb=np.arange(14.,-58,-2.);OF=np.array([.35,1.6,3.2,5.4,8.,11.,15.]);YO=np.array([-2.2,-3.0,-4.6,-6.8,-9.4,-12.,-15.5]);Zg=np.repeat(Zb[:,None],7,1);Xg=cr(Zg)+WW+OF[None]+.35*np.sin(Zg*.9)*(OF[None]>1);Yg=YO[None]+.5*np.sin(Zg*.5+Xg*.6)*(OF[None]>1);P=np.stack([Xg,Yg,Zg],-1);N=np.cross(np.gradient(P,axis=0),np.gradient(P,axis=1));N*=np.sign(N[...,1:2]);n_,m_=Zg.shape;i=(np.arange(n_-1)[:,None]*m_+np.arange(m_-1)).ravel();F=np.concatenate([np.stack([i,i+m_,i+m_+1],1),np.stack([i,i+m_+1,i+1],1)]);PP=P.reshape(-1,3);F=F if np.cross(PP[F[0][1]]-PP[F[0][0]],PP[F[0][2]]-PP[F[0][0]])[1]>0 else F[:,::-1];g.add('grass',PP,N.reshape(-1,3),PP[:,[0,2]]/4,F,'#c3d08e')
for _ in range(120):
    z=r.uniform(-56,12);o=r.uniform(.8,11);x=float(cr(z))+WW+o
    if z>-3.5 and x>14.6: continue
    y=float(np.interp(o,OF,YO));s=r.uniform(.6,1.2);bush(g,x,y+s*.4,z,s,s*.62,s,r.choice([[10],[10,2],[8,7],[0,1],[1,10]]),int(24*s),r,(.4,.7))
for z,o in((6,2.6),(-14,3.4),(-29,3.),(-43,3.6)): leaftree(g,float(cr(z))+WW+o,-5.2,z,8.2,2.6,[0,1,10],r,120)
# lower factories by the slope, their roofs under us
for(a,b,D,f0,by,ci) in(((36,-12),(20,-12),13,5,-26,1),((58,-6),(44,-6),14,5,-28,0),((38,-34),(22,-34),13,4,-24,2),((60,-30),(46,-30),14,5,-30,3),((40,-54),(26,-54),12,4,-22,0)):
    loft((b[0],a[1]),(a[0],a[1]),D,f0,by,4,ci,far=1);tank((a[0]+b[0])/2+3,by+f0*3.4+.8,a[1]-D/2,.95)
# ================= the place and the arena
AX,AZ,AY,AR=0.,-98.,1.6,29.
g.quad('slabs',(-42,0,-55.9),(42,0,-55.9),(42,0,-72),(-42,0,-72),'#e6d6c0',sub=.9);g.p[-1]['k']=2;g.p[-1]['P'][:,1]-=.004;floor('flat',[(-42,-55.5),(42,-55.5),(42,-72),(-42,-72)],0)
g.quad('grass',(-42,-.03,-72),(42,-.03,-72),(42,-.03,-140),(-42,-.03,-140),'#c3d08e',sub=1.6);g.p[-1]['k']=2;floor('flat',[(-42,-72),(42,-72),(42,-139),(-42,-139)],-.03)
xr=np.array([-1.]);
def kring(x,z,a,b,y,c,mat,n=72):
    A=np.linspace(0,2*pi,n+1);P=[(x+rr*cos(t),y,z+rr*sin(t)) for rr in(a,b) for t in A];g.add(mat,P,[(0,1,0)]*len(P),[(p[0]/SIZE.get(mat,1),p[2]/SIZE.get(mat,1)) for p in P],[f for i in range(n) for f in((i,i+1,n+1+i+1),(i,n+1+i+1,n+1+i))],c,2)
kring(AX,AZ,AR-.5,AR+5.5,.0,'#e6d6c0','slabs');kring(AX,AZ,AR+5.5,AR+6.2,.02,'#d99a86','brick')
parapet([(42,-56),(42,-70),(42,-84),(42,-98),(42,-112),(42,-126),(42,-139.5)],1.,.5,y=0,deep=-12,mat='conc');parapet([(42,-139.5),(20,-139.5),(-20,-139.5),(-42,-139.5)],1.,.5,y=0,deep=-1,mat='conc');parapet([(-42,-139.5),(-42,-110),(-42,-80),(-42,-65)],1.,.5,y=0,deep=-1,mat='conc');B(-30,-64.7,13,.3,0,-2,9);g.box('brick',-29.5,-1,-64.4,26,4.2,.5,BR[2],skip='u',sub=1.4);g.box('stone',-29.5,3.2,-64.4,26,.2,.8,CO,sub=1.4);erail(-56,-56,1) if 0 else parapet([(E0(-56)+.6,-55.9),(24,-55.9),(42,-55.9)],1.,.5,y=0,deep=-14,mat='conc')
for i in range(8): g.box('conc',0,-.4,-65.2-i*.42-.21,19,.4+.2*(i+1),.42,'#f0e7d6',skip='ub',sub=.9)
floor('ramp',[(-9.4,-65.1),(9.4,-65.1),(9.4,-68.6),(-9.4,-68.6)],0,z0=-65.2,z1=-68.56,y0=0,y1=AY);g.quad('slabs',(-9.6,AY,-68.5),(9.6,AY,-68.5),(9.6,AY,-70.4),(-9.6,AY,-70.4),'#e6d6c0',sub=.9);g.p[-1]['k']=2;floor('flat',[(-9.4,-68.4),(9.4,-68.4),(9.4,-70.6),(-9.4,-70.6)],AY)
for s in(-1,1): g.box('conc',s*9.75,-.3,-67.6,.6,2.5,5.,'#f0e7d6',skip='u',sub=1);B(s*9.75,-67.6,.35,2.5,0,-1,AY+1.2);rail(g,[(s*3.2,0,-65.2),(s*3.2,AY,-68.6)],.95,.3);B(s*3.2,-66.9,.06,1.7,0,-1,3)
def arena():
    nb=28;st=2*pi/nb;l=2*AR*sin(st/2);ap=AR*cos(st/2);c=BR[0];Hw=10.4
    with g.push(AX,AY,AZ):
        for k in range(nb):
            t=pi/2+k*st;ko=min(k,nb-k)
            if ko<=1: continue
            with g.push(0,0,0,pi/2-t):   # local z looks outwards
                with g.push(0,0,ap):
                    w,y0,yc=1.95,1.5,6.1;top=yc+w;g.wall('brick',-l/2,-2.4,l/2,Hw,0,[(-w,y0,w,top)],c,sub=1.25);g.spandrel('brick',0,yc,w,top+.01,0,14,c);g.arch('brick',0,yc,w-.02,w+.55,-.3,.10,n=14,col='#d98a72',key=0);g.box('stone',0,top-.05,.10,.5,.9,.24,CO,sub=9)
                    g.quad('lwin',(-w,y0,-.3),(w,y0,-.3),(w,top,-.3),(-w,top,-.3),lin2(1.2),uv=(0,0,1,1),sub=1.1)
                    for q in(((-w,y0,-.3),(-w,y0,0),(-w,yc,0),(-w,yc,-.3)),((w,y0,0),(w,y0,-.3),(w,yc,-.3),(w,yc,0))): g.quad('plain',*q,'#c08a72',sub=2)
                    for x in(-1.0,0,1.0): g.box('plain',x,y0,-.22,.09,top-y0-(0 if x==0 else .28),.1,DK,sub=2)
                    g.box('stone',0,y0-.24,.12,2*w+.6,.24,.42,CO,skip='b',sub=1.2);g.box('stone',0,-2.4,.12,l+.1,3.3,.30,'#e4d8c4',skip='bu',sub=1.1);g.box('stone',0,.9,.16,l+.1,.14,.42,CO,skip='b',sub=1.2)
                    for s in(-1,1): g.box('stone',s*(w+.62),yc-.1,.07,.75,.2,.16,CO,skip='b',sub=9)
                    # inside: the same wall and window
                    with g.push(0,0,-.6,pi): g.quad('brick',(-l/2,0,0),(l/2,0,0),(l/2,Hw+.6,0),(-l/2,Hw+.6,0),'#f0c2ae',sub=1.7);g.quad('lwin',(-w,y0+3.4,.03),(w,y0+3.4,.03),(w,top+.3,.03),(-w,top+.3,.03),lin2(1.25),uv=(0,.3,1,1),sub=1.3);g.box('stone',0,top+.3,.05,2*w+.4,.25,.14,CO,sub=2)
            if ko==2 and 0: continue
            t2=t+st/2
            for tt in((t2,) if ko>2 or k==2 else(t2,)):
                if abs(((tt-pi/2+pi)%(2*pi))-pi)<st*1.2: continue
                with g.push(0,0,0,pi/2-tt):
                    g.box('brick',0,-2.4,AR+.05,1.15,Hw+2.3,.62,c,skip='bu',sub=1.4);g.box('stone',0,-2.4,AR+.10,1.35,3.4,.7,'#e4d8c4',skip='bu',sub=1.1);g.box('stone',0,Hw-.55,AR+.10,1.4,.3,.75,CO,skip='b',sub=2);g.box('stone',0,Hw-.15,AR+.12,1.55,.35,.85,CO,skip='b',sub=2)
                    if k%2: walllamp(0,3.4,AR+.36)
        # the roof
        n=56;prof=[(30.6,10.95),(28.2,12.6),(24.6,14.4),(20,16.1),(14.6,17.6),(8.6,18.6),(2.2,19.0)];A=np.linspace(0,2*pi,n+1);P=lambda t,q,dy=0.:(q[0]*cos(t),q[1]+dy,q[0]*sin(t));v=0
        for a,b in zip(prof,prof[1:]):
            L_=math.dist(a,b)/2.4
            for i in range(n): t0,t1=A[i],A[i+1];g.quad('seam',P(t1,a),P(t0,a),P(t0,b),P(t1,b),'#ffffff',uv=((i%4)*.25+.0,v,(i%4)*.25+.25,v+L_),sub=2.4);g.quad('wood',P(t0,a,-.5),P(t1,a,-.5),P(t1,b,-.5),P(t0,b,-.5),'#c08a54',sub=3.)
            v+=L_
        T_=np.linspace(0,2*pi,73);g.tube('plain',[(30.7*cos(t),10.86,30.7*sin(t)) for t in T_],.17,7,OR);g.tube('metal',[(30.5*cos(t),10.6,30.5*sin(t)) for t in T_],.16,6,DK)
        for i in range(72): t0,t1=T_[i],T_[i+1];q=lambda t,rr,y:(rr*cos(t),y,rr*sin(t));g.quad('plain',q(t1,28.4,10.4),q(t0,28.4,10.4),q(t0,30.4,10.55),q(t1,30.4,10.55),'#2d333b',sub=9);g.quad('plain',q(t1,29.05,10.1),q(t0,29.05,10.1),q(t0,29.4,10.5),q(t1,29.4,10.5),CO,sub=9)
        g.lathe('plain',0,18.95,0,[(2.5,0),(2.5,.35),(2.2,.5),(.001,.55)],28,'#33527c');g.lathe('plain',0,18.4,0,[(.001,0),(2.6,0)],28,'#2a2e34')
        for i in range(14): t=2*pi*i/14;g.tube('plain',[P(t,q,-.72) for q in prof],.16,6,OR);g.tube('metal',[P(t,q,-1.7 if 0<j<6 else -.8) for j,q in enumerate(prof)],.08,5,DK);[g.bar('metal',P(t,prof[j],-.75),P(t,prof[j+1],-1.6),.06,.06,DK) for j in range(1,5)]
        # seats around the wooden floor
        def ring(mat,a0,b0,h0,a1,b1,h1,col='#ffffff',skip=None,sub=2.4,uvk=None):
            u=0;N=72;A=np.linspace(0,2*pi,N+1);S=lambda t,a,b,h:(a*cos(t),h,b*sin(t))
            for i in range(N):
                t0,t1=A[i],A[i+1];L_=math.hypot(a0*(cos(t1)-cos(t0)),b0*(sin(t1)-sin(t0)));z=SIZE.get(mat,1);hh_=math.dist(S(t0,a0,b0,h0),S(t0,a1,b1,h1))
                if not(skip and skip((t0+t1)/2)): g.quad(mat,S(t0,a0,b0,h0),S(t1,a0,b0,h0),S(t1,a1,b1,h1),S(t0,a1,b1,h1),col,uv=(u/z,0,(u+L_)/z,hh_/z),sub=sub)
                u+=L_
        tun=lambda t:sin(t)>0 and abs(cos(t)*17)<3.4
        ring('plain',16.6,10.6,0,16.6,10.6,1.0,'#1d3f78',tun);ring('plain',16.6,10.6,1.0,17.1,11.1,1.0,OR,tun);ring('conc',17.1,11.1,1.0,18,12,1.0,'#cfc8ba',tun);ring('seatb',18,12,1.0,26,23.4,6.2,skip=tun);ring('conc',26,23.4,6.2,28.3,28.3,6.2,'#cfc8ba',skip=lambda t:sin(t)>0 and abs(cos(t)*28)<9.6)
        for i in range(0,72,4):
            t=2*pi*i/72
            if tun(t): continue
            e=.5;q=lambda s,a,b,h:(a*cos(t)-s*sin(t)*e,h+.05,b*sin(t)+s*cos(t)*e);g.quad('conc',q(-1,18,12,1.0),q(1,18,12,1.0),q(1,26,23.4,6.2),q(-1,26,23.4,6.2),'#b8b0a2',sub=2.4)
        # the floor
        kf=48;E_=[(16.6*cos(t),.02,10.6*sin(t)) for t in np.linspace(0,2*pi,kf+1)]
        for i in range(26):
            x0,x1=-16.4+i*32.8/26,-16.4+(i+1)*32.8/26;bz=lambda x:10.6*math.sqrt(max(0,1-(x/16.6)**2));g.quad('hwood',(x0,.02,bz(x0)),(x1,.02,bz(x1)),(x1,.02,-bz(x1)),(x0,.02,-bz(x0)),'#ffffff',sub=1.);p=g.p[-1];p['k']=2;p['U']=np.stack([(p['P'][:,0]-AX)/4,-(p['P'][:,2]-AZ)/4],1)
        # the way in
        g.quad('slabs',(-3.3,.012,29.),(3.3,.012,29.),(3.3,.012,9.6),(-3.3,.012,9.6),'#d8c8b0',sub=.9);g.p[-1]['k']=2
        for s in(-1,1):
            q=[(s*3.35,0,10.2),(s*3.35,0,23.),(s*3.35,6.2,23.),(s*3.35,1.05,11.)];g.quad('plain',*(q if s<0 else [q[1],q[0],q[3],q[2]]),'#1d3f78',sub=1.4);g.quad('plain',*(q if s>0 else [q[1],q[0],q[3],q[2]]),'#1d3f78',sub=1.4);g.box('plain',s*3.4,0,25.8,.2,6.2,5.8,'#1d3f78',sub=1.4);g.bar('plain',(s*3.38,1.12,11),(s*3.38,6.28,23),.3,.16,OR)
            g.box('brick',s*6.6,0,24.,6.2,6.2,.5,'#e8b09a',skip='u',sub=1.4);g.quad('conc',(s*3.4 if s>0 else -9.8,6.2,28.4),(9.8 if s>0 else -3.4,6.2,28.4),(9.8 if s>0 else -3.4,6.2,23.6),(s*3.4 if s>0 else -9.8,6.2,23.6),'#cfc8ba',sub=1.6)
        # the orange frame and the glass
        zf=28.75
        for s in(-1,1):
            for zq in(zf+.55,): g.box('plain',s*9.55,0,zq,1.0,10.5,.9,OR,sub=1.6);g.box('stone',s*9.55,-1.7,zq,1.5,2.5,1.4,'#e4d8c4',sub=1.2);[g.box('plain',s*9.55+t*.42,.8,zq+.47,.10,9.6,.08,'#c9520f',sub=3) for t in(-1,1)]
            g.bar('plain',(s*9.1,5.4,zf+.55),(s*5.0,9.7,zf+.55),.42,.42,OR)
            g.quad('glass',(3. if s>0 else -9.1,.0,zf),(9.1 if s>0 else -3.,.0,zf),(9.1 if s>0 else -3.,3.3,zf),(3. if s>0 else -9.1,3.3,zf),sub=9)
            B(AX+s*6.1,AZ+zf,3.15,.25,0,AY-1,AY+9);B(AX+s*3.4,AZ+19.4,.14,9.4,0,AY-1,AY+9)
        g.box('plain',0,9.7,zf+.55,20.1,.95,.95,OR,sub=1.6);g.box('plain',0,10.3,zf+.75,21.,.24,1.5,'#d85c14',sub=1.6);g.quad('glass',(-9.1,3.5,zf),(9.1,3.5,zf),(9.1,9.7,zf),(-9.1,9.7,zf),sub=9)
        for i in range(13):
            x=-9.1+i*18.2/12
            if abs(x)>2.9: g.box('plain',x,0,zf,.10,3.4,.16,DK,sub=3)
            g.box('plain',x,3.4,zf,.10 if i%3 else .2,6.3,.18,DK,sub=3)
        for y in(3.4,5.0,6.6,8.2): g.box('plain',0,y,zf,18.2,.12 if y>3.5 else .24,.2,DK,sub=3)
        for s in(-1,1): g.box('plain',s*3.0,0,zf,.18,3.4,.22,DK,sub=3);[g.box('plain',s*x,1.0,zf,.02,.02,.02,DK) for x in(1,)];g.quad('glass',*[(s*3.0,.05,zf+.1),(s*4.2,.05,zf+1.0),(s*4.2,3.1,zf+1.0),(s*3.0,3.1,zf+.1)][::1],sub=9);[g.bar('metal',(s*3.0+s*1.2*u,.05,zf+.1+.9*u),(s*3.0+s*1.2*u,3.1,zf+.1+.9*u),.07,.07,DK) for u in(0,1)]
        g.quad('glass',(-9.6,3.75,zf+3.6),(9.6,3.75,zf+3.6),(9.6,3.95,zf+.2),(-9.6,3.95,zf+.2),sub=9);g.quad('glass',(9.6,3.72,zf+3.6),(-9.6,3.72,zf+3.6),(-9.6,3.92,zf+.2),(9.6,3.92,zf+.2),sub=9);g.box('metal',0,3.68,zf+3.6,19.4,.12,.10,'#b8c0c6',sub=3)
        for x in np.linspace(-9.3,9.3,7): g.bar('metal',(x,3.72,zf+3.6),(x,3.92,zf+.3),.08,.10,'#8a939a');g.bar('metal',(x,3.8,zf+3.3),(x,6.4,zf+.3),.04,.04,'#8a939a')
        for x in(-7.6,-3.8,0,3.8,7.6): g.lathe('lamp',x,3.55,zf+2,[(.001,0),(.16,0),(.16,.06)],10,'#ffe2a8')
        # light under the roof, the cube with the score
        for a,b,h in[(16*cos(t),11*sin(t),12.6) for t in np.linspace(0,2*pi,13)[:-1]]+[(x,z,14.4) for x in(-6,6) for z in(-4,4)]: g.bar('metal',(a,h,b),(a,h+3.4,b),.04,.04,DK);g.lathe('metal',a,h-.1,b,[(.5,0),(.42,.22),(.12,.42)],12,DK);g.lathe('lamp',a,h-.12,b,[(.001,0),(.46,0),(.46,.05)],12,'#fff0cc')
        g.box('plain',0,8.6,0,4.4,2.6,4.4,'#1b2027',sub=2);g.box('plain',0,8.3,0,4.6,.3,4.6,OR,sub=2);g.box('plain',0,11.2,0,4.6,.3,4.6,OR,sub=2);[g.bar('metal',(a*1.9,11.4,b*1.9),(a*1.4,17.6,b*1.4),.05,.05,DK) for a in(-1,1) for b in(-1,1)]
    y=AY+.05;x0,x1,z0,z1=-11.5,11.5,AZ-6.4,AZ+6.4
    def pt(a,b,c,d,yy,cc): g.quad('plain',(a,yy,d),(b,yy,d),(b,yy,c),(a,yy,c),cc,sub=.9);p=g.p[-1];p['k']=2;p['U']=np.stack([p['P'][:,0]/4,-p['P'][:,2]/4],1)
    for a,b in(((x0,z0),(x1,z0)),((x1,z0),(x1,z1)),((x1,z1),(x0,z1)),((x0,z1),(x0,z0)),((0,z0),(0,z1))): line([a,b],y+.012,.12)
    for q,cc in((2.3,'#1b4a94'),(1.0,OR)): P=[(0,y-.012+(.006 if q<2 else 0),AZ)]+[(q*cos(t),y-.012+(.006 if q<2 else 0),AZ+q*sin(t)) for t in np.linspace(0,2*pi,41)];g.add('plain',P,[(0,1,0)]*42,[(p[0]/4,p[2]/4) for p in P],[(0,i+1,i) for i in range(1,41)],cc,2)
    line(arc(0,AZ,2.3,0,2*pi,44),y+.012,.1)
    for x,s in((x0,1),(x1,-1)):
        pt(min(x,x+s*4.6),max(x,x+s*4.6),AZ-1.9,AZ+1.9,y-.012,'#2456a4');line([(x,AZ-1.9),(x+s*4.6,AZ-1.9),],y+.012,.1);line([(x+s*4.6,AZ-1.9),(x+s*4.6,AZ+1.9)],y+.012,.1);line([(x+s*4.6,AZ+1.9),(x,AZ+1.9)],y+.012,.1);line(arc(x+s*4.6,AZ,1.8,-pi/2,pi/2) if s>0 else arc(x+s*4.6,AZ,1.8,pi/2,3*pi/2),y+.012,.1);line([(x,AZ-5.8)]+(arc(x+s*1.,AZ,5.8,-pi/2,pi/2) if s>0 else arc(x+s*1.,AZ,5.8,3*pi/2,pi/2))+[(x,AZ+5.8)],y+.012,.1);hoopm(x+s*1.2,AY+.02,AZ,s*pi/2,'big')
    floor('flat',[(16.3*cos(t),AZ+10.3*sin(t)) for t in np.linspace(0,2*pi,41)[:-1]],AY+.03);floor('flat',[(-3.3,AZ+28.9),(3.3,AZ+28.9),(3.3,AZ+9),(-3.3,AZ+9)],AY+.01)
    for i in range(48):
        t=2*pi*(i+.5)/48
        if tun(t): continue
        d=np.array([-16.6*sin(t),10.6*cos(t)]);L_=np.linalg.norm(d)*2*pi/48;B(AX+16.8*cos(t),AZ+10.8*sin(t),L_/2+.1,.3,float(np.arctan2(-d[1],d[0])),AY-2,AY+4)
    for k in range(nb):
        if min(k,nb-k)<=1: continue
        t=pi/2+k*st;B(AX+AR*cos(t),AZ+AR*sin(t),l/2+.1,.6,float(pi/2-t) if 0 else float(-(t-pi/2)),-2,AY+12)
arena();marks['courts'].append(dict(n='The arena',y=AY+.04,x0=-15,x1=15,z0=AZ-8.6,z1=AZ+8.6,h=[[-10.3,AZ,round(pi/2,4)],[10.3,AZ,round(-pi/2,4)]],b=[[-2,AZ],[2,AZ],[0,AZ+4]],big=1));marks['arena']=[0,AY,-69.5]
BOX=[(lambda Q:(np.hypot(Q[:,0]-AX,Q[:,2]-AZ)<28.42)&(Q[:,1]>AY-.1)&(Q[:,1]<21),(.60,.52,.42)),(lambda Q:(Q[:,0]<cr(Q[:,2])-WW+.2)&(Q[:,0]>cr(Q[:,2])-WW-9.4)&(Q[:,1]<5.2)&(Q[:,2]<45)&(Q[:,2]>-54),(.36,.29,.21))]
# trees and flowers around it
for i in range(26):
    t=2*pi*i/26+.1;x,z=AX+37.5*cos(t),AZ+37.5*sin(t)
    if z>-66 or abs(x)>40: continue
    tree(x,0,z,r.uniform(6,7.6),2.7,[0,1,10],130);bush(g,x+1,.3,z+1,.9,.5,.9,[[8,7],[10,2],[6]][i%3],22,r)
for s in(-1,1):
    zq=-62.4 if s>0 else -70.6;planter(s*(14 if s>0 else 15),zq,4.,2.2,tr=5.6);planter(s*24,zq,4.,2.2,tr=5.8,ti=((8,7),(8,),(10,2)));bench(g,s*19.5,0,zq,0);B(s*19.5,zq,.9,.4)
    for z in((-58.5,-63.) if s>0 else(-67.,)): C(lantern(g,s*11.6,0,z,1.05))
for z,s in((61,1),(52,-1),(36,1),(26.5,1),(7,1),(-6,1),(-20,1),(-34,1),(-48,1)): x=float(cr(z))+s*(WW-.55);C(lantern(g,x,0,z,1.02))
for z in(31,1,-13,-27,-41): x=E0(z)-.9;bench(g,x,0,z,-pi/2);B(x,z,.4,.9)
for z in(4,-9.5,-23.5,-37.5,-51.5): x=E0(z)-1.0;planter(x,z,1.3,1.9,ti=((8,7),(8,),(10,2)))
for z in(50,34,18,2,-14,-30,-46):   # small lights over the street
    rope((W0(z)-.2,6.9,z+2.),(E0(z)+.2,5.4,z-2.),16,lambda i,p,d:g.lathe('lamp',p[0],p[1]-.16,p[2],[(.001,0),(.055,.03),(.06,.09),(.02,.14)],7,'#ffd890'),.9);x=E0(z-2)+.3;g.box('metal',x,0,z-2,.12,5.5,.12,DK,sub=3)
gate(0,65.6,0,24,pi,2);marks['gates']=[[0,0,63.1,'Central Station','central']]
# ================= far around
VY=-31.;rs=np.random.RandomState(12);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);xe=np.where(z>-56,cr(z)+WW+.4,42.4);e=np.maximum(x-xe,0);w=np.maximum(-30-x,0);n=np.maximum(-140-z,0)
    ea=-13+(VY+13)*ss(0,62,e);riv=ss(20,34,np.abs(x-148-16*np.sin(z/70)));ea=ea*riv+(VY-9)*(1-riv);ea=ea+np.clip(e-186,0,300)*.24*(1+.35*fn(x,z));we=-.6+np.minimum(w,260)*.24*(1+.34*fn(x,z));no=-.2+np.minimum(n,220)*.22*(1+.3*fn(x,z))
    q=np.where(x>xe,ea+np.where(n>0,(no+13)*ss(0,60,n)*(1-ss(20,90,e)),0),np.where(n>0,no+np.where(w>0,we,0),we));return np.where((z>66)&(x<=xe),np.where(x<-30,we*(1-ss(66,150,z))+VY*ss(66,150,z),-3*ss(66,70,z)),q)
core=lambda x,z:(x>-29)&(x<np.where(z>-56,cr(z)+WW,41.5))&(z>-138)&(z<66)
tint=lambda P,N:lin(hexc('#c6d98a'))*(1-ss(6,40,P[:,1]-VY)[:,None])+ss(6,40,P[:,1]-VY)[:,None]
meshland(hh,-230,300,-330,190,9.,core,tint);meshland(hh,-900,960,-1060,620,44.,lambda x,z:(x>-222)&(x<292)&(z>-322)&(z<182) if 0 else core(x,z),tint,sink=(-230,300,-330,190));peaks(-pi*1.15,pi*.35)
r=random.Random(31);used=[(28,-18),(51,-13),(30,-40),(53,-37),(33,-60),(33,8),(30,50)];HC=['#e8a084','#e09078','#f0cfa0','#f7ecd4','#e8b894','#d98a72']
def town(n,x0,x1,z0,z1,ok,gap=130):
    k=0
    for _ in range(n*40):
        x,z=r.uniform(x0,x1),r.uniform(z0,z1)
        if not ok(x,z) or any((x-a)**2+(z-b)**2<gap for a,b in used): continue
        used.append((x,z));fhouse(hh,x,z,r.uniform(7,13),r.uniform(6,9),r.choice([6,9,9,12]),r.uniform(-.4,.4)+pi/2,r.choice(HC),roof=r.choice(['#ffffff','#ffffff','#8a94a0']));k+=1
        if r.random()<.5: X,Z=x+r.uniform(-9,9),z+r.uniform(-9,9);leaftree(g,X,float(hh(X,Z))-.5,Z,r.uniform(6,9),2.4,[0,1,10],r,22)
        if k>=n: return
rx=lambda z:148+16*math.sin(z/70)
town(70,54,126,-90,66,lambda x,z:abs(x-rx(z))>22);town(100,60,290,-150,170,lambda x,z:abs(x-rx(z))>22);town(50,-130,-38,-150,60,lambda x,z:1)
for _ in range(260):
    s=r.random();x=r.uniform(18,75) if s<.45 else -33-r.uniform(0,60);z=r.uniform(-135,64)
    if s>.8: x,z=r.uniform(-60,70),-143-r.uniform(0,50)
    if any((x-a)**2+(z-b)**2<(120 if a<56 else 40) for a,b in used) or(x<46 and z>-3 and x>0) or(-140<z<-56 and abs(x)<44): continue
    leaftree(g,x,float(hh(x,z))-.4,z,r.uniform(5,9),r.uniform(2,3.1),[0,1,10],r,24)
marks['water']=-36.
SUNRECT=(-22.,46.,-132.,68.,16)
def top(x,z):
    y=np.zeros_like(x);y=np.where((x>RX0)&(x<RX1)&(z>RZ0)&(z<RZ1),RY+.03,y);y=np.where((x>cr(z)+WW+.6)&(z>RZ1)&(z<39)&(x<YX1),YD+.02,y);y=np.where((x>XL)&(x<XL+4.2)&(z>=38.9)&(z<43.2),-4.2,y);y=np.where((z<-68.5)&(z>-70.6)&(np.abs(x)<9.6),AY,y);y=np.where(np.hypot(x-AX,z-AZ)<28.6,AY+.04,y);return y
