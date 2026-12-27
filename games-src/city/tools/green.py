# College Green: a red brick college in autumn, its gate with the clock, the flag football field and the clock tower.
import sport; from sport import *
rnd=random.Random(5); r=random.Random(17); WP=4.2; YF=-1.8; YQ=5.; XE=18.8; XW=-36.
def cr(z): return 2.6*np.sin((58-np.clip(np.asarray(z,float),-10,66))/21.6)+np.where(np.asarray(z,float)<-10,-5.5*np.sin((-10-np.clip(np.asarray(z,float),-58,-10))/48*pi),0)
def Hz(z): return YQ*ss(-19,-57,z)
K.H=staticmethod(Hz);K.cx=staticmethod(cr)
marks.update(cell=34,mid=[18,-20],farat=150,spawn=[0,0,58,pi],name='College Green');SUN=[.46,.66,.56];SUNC=[1.,.90,.74];SKY=[.56,.78,1.08];HOR=[1.,.95,.86]
BK='#ffc4a6';BK2='#f4b294';CO='#f0e0bf';CO2='#e4d2ae';DK='#22262a';SL='#ffffff'
C0=lambda z:float(cr(z))
# ================= pointed arches
def pp(cx_,y,w,hs,n=6,k=.80):   # from the left foot over the top to the right foot; hs is where the arch begins
    R=k*w;a1=math.acos((R-w/2)/R);L_=[(cx_-w/2+R-R*cos(a),y+hs+R*sin(a)) for a in np.linspace(0,a1,n+1)];return [(cx_-w/2,y)]+L_+[(2*cx_-p[0],p[1]) for p in L_[-2::-1]]+[(cx_+w/2,y)]
def pfill(mat,cx_,y,w,hs,z,c='#ffffff',n=6,k=.80,uv=1):
    P=pp(cx_,y,w,hs,n,k);top=max(p[1] for p in P);m=len(P);V=[(p[0],p[1],z) for p in P];s=SIZE.get(mat,1);U=[((p[0]-cx_)/w+.5,(p[1]-y)/(top-y)) for p in P] if uv else [(p[0]/s,p[1]/s) for p in P];F=[(0,m-1,i) for i in range(m-2,0,-1)];F=[(0,i+1,i) for i in range(1,m-1)]
    a,b,c_=[np.array(V[j]) for j in F[2]];F=F if np.cross(b-a,c_-a)[2]>0 else [(f[0],f[2],f[1]) for f in F];g.add(mat,V,[(0,0,1)]*m,U,F,c,Q=np.array(V)*[1,1,1]+[0,0,.06]);return top
def pring(mat,cx_,y,w,hs,t,z0,z1,c=CO,n=6,k=.80,inn=1,out=1):   # stone around it, t wide
    A=np.array(pp(cx_,y,w,hs,n,k));T=np.gradient(A,axis=0);T[0]=T[1]*0+[0,1];T[-1]=[0,-1];T/=np.linalg.norm(T,axis=1)[:,None]+1e-9;N=np.stack([-T[:,1],T[:,0]],1);m=len(A)//2;N[m]=[0,1.25];B_=A+N*t;B_[0,1]=B_[-1,1]=y
    for i in range(len(A)-1):
        a,b,p,q=A[i],A[i+1],B_[i],B_[i+1];g.quad(mat,(p[0],p[1],z1),(a[0],a[1],z1),(b[0],b[1],z1),(q[0],q[1],z1),c,sub=2)
        if inn: g.quad(mat,(a[0],a[1],z1),(a[0],a[1],z0),(b[0],b[1],z0),(b[0],b[1],z1),c,sub=2)
        if out: g.quad(mat,(p[0],p[1],z0),(p[0],p[1],z1),(q[0],q[1],z1),(q[0],q[1],z0),c,sub=2)
def lancets(cx_,y,w,h,n=3,z=0.,glow=1.,big=0,lod=0):
    # n leaded lights side by side under stone arches; w is all of it, h up to the top
    lw=w/n;gw=lw-.20;ht=.80*gw;apex=math.sqrt((.80*gw)**2-(.30*gw)**2);hs=h-apex-.12;c=lin2(glow)
    g.box('stone',cx_,y-.24,z+.09,w+.42,.24,.30,CO2,skip='b',sub=1.4)
    if big: hb=h+.35;pfill('stone',cx_,y,w+.12,h*.62,z+.035,CO,n=8,k=.86,uv=0);pring('stone',cx_,y,w+.12,h*.62,.24,z,z+.16,CO,n=8,k=.86);hs=h*.62-.05
    for i in range(n):
        x=cx_+(i-(n-1)/2)*lw;e=.42*lw if big and i==(n-1)/2 else 0;pfill('lead',x,y,gw,hs+e,z+.05,c,n=3 if lod else 4);pring('stone',x,y,gw,hs+e,.105,z,z+.13,CO,n=3 if lod else 4,out=0 if big else 1)
def lin2(k): return '#%02x%02x%02x'%tuple(int(min(255,255*(k**.45)*q)) for q in(1,.97,.92))
def pinn(x,y,z,k=1.,mat='stone'):   # a little stone tower on a corner
    g.box(mat,x,y,z,.62*k,.5*k,.62*k,CO,skip='u',sub=2);g.box(mat,x,y+.5*k,z,.80*k,.12*k,.80*k,CO2,sub=2)
    for i in range(4):
        with g.push(x,y+.62*k,z,i*pi/2): g.quad(mat,(-.30*k,0,.30*k),(.30*k,0,.30*k),(.07*k,.95*k,.07*k),(-.07*k,.95*k,.07*k),CO,sub=2)
    g.lathe(mat,x,y+1.5*k,z,[(.07*k,0),(.15*k,.10*k),(.15*k,.18*k),(.05*k,.28*k),(.10*k,.36*k),(.001,.62*k)],6,CO)
def buttr(x,z,y0,h,ry=0,s=.62):   # a pillar of stone on the corner that gets thinner upwards
    with g.push(x,y0,z,ry):
        for a,b,k in((-1.,.9,1.25),(.9,h*.48,1.1),(h*.48,h*.80,1.),(h*.80,h,.88)): g.box('stone',0,a,0,s*k,b-a,s*k,CO,skip='u',sub=1.4);g.box('stone',0,b-.10,0,s*k+.10,.10,s*k+.10,CO2,skip='',sub=2)
def quoins(x,y0,h,z,s):
    for i in range(int(h/.62)): w=.62 if i%2 else .40;g.box('stone',x+s*w/2,y0+i*.62+.01,z,w,.60,.10,CO,skip='bu',sub=9)
def slope(mat,a,b,c,d,col='#ffffff',sub=1.2,under=1):
    g.quad(mat,a,b,c,d,col,sub=sub)
    if under: q=[np.array(p,float)-[0,.09,0] for p in(b,a,d,c)];g.quad('plain',*q,'#8a7a66',sub=3)
def gable(x,y,D,rise,c,s,t=.16):   # a brick triangle at x with stone on its edges, s says which way it looks
    P=[(x,y,0),(x,y,-D),(x,y+rise,-D/2)];U=[(p[2]/1.25,p[1]/1.25) for p in P];g.tri('brick',*(P if s>0 else P[::-1]),c,uv=U if s>0 else U[::-1]);z0=.38
    for za,zb in((z0,-D/2),(-D-z0,-D/2)): ya=y-z0*rise/(D/2)+.10;g.bar('stone',(x+s*.02,ya,za),(x+s*.02,y+rise+.16,zb),.46,.24,CO)
    pinn(x,y+rise+.1,-D/2,.72);[pinn(x,y-.25,z,.72) for z in(.16,-D-.16)]
def door(x,y,z,w=2.3,h=2.5,k=1.):
    pfill('cdoor',x,y,w,h,z-.02,n=7);[pring('stone',x,y,w+.02+a*2,h,t,z-.05,z+b,cc,n=7) for a,t,b,cc in((0,.17,.10,CO),(.17,.17,.20,CO2),(.34,.22,.30,CO))]
def wlamp(x,y,z):   # a lantern on an arm
    g.tube('metal',[(x,y+.62,z),(x,y+.86,z+.16),(x,y+.80,z+.38)],.03,6,DK);g.lathe('lamp',x,y+.12,z+.38,[(.10,0),(.17,.40)],6,'#ffd890',sm=0);g.lathe('metal',x,y+.52,z+.38,[(.21,0),(.19,.05),(.08,.17),(.02,.27)],6,DK,sm=0);g.lathe('metal',x,y+.04,z+.38,[(.001,0),(.11,.08)],6,DK,sm=0);[g.bar('metal',(x+.105*cos(a),y+.12,z+.38+.105*sin(a)),(x+.175*cos(a),y+.52,z+.38+.175*sin(a)),.018,col=DK) for a in np.arange(6)*pi/3]
def chimney(x,y,z,h,c=BK):
    g.box('brick',x,y,z,1.15,h,.85,c,skip='u',sub=1.3);g.box('stone',x,y+h,z,1.4,.24,1.1,CO,sub=1.4);[g.lathe('clay',x+s*.28,y+h+.24,z,[(.17,0),(.15,.12),(.13,.62),(.17,.66),(.16,.74),(.001,.70)],10,'#d9693e') for s in(-1,1)]
def college(L_,D,fl_,fh=3.7,pl=1.3,sl=1.02,bays=(),win=None,ivy=1,sides=(1,1),back=1,skip=(),ch=(.12,.88),seed=0,c=BK,lod=0,dorm=0):
    # the house stands at x 0..L, z -D..0 and looks to +z
    rr=random.Random(seed*13+1);H_=pl+fl_*fh+.35;rise=D/2*sl;gl=lambda:rr.choice([.5,.7,.85,1.,1.15])
    for ax,az,ry,l in((0,0,0,L_),(L_,0,pi/2,D),(L_,-D,pi,L_),(0,-D,-pi/2,D)):
        with g.push(ax,0,az,ry):
            g.quad('brick',(0,-1.2,0),(l,-1.2,0),(l,H_,0),(0,H_,0),c,uv=(0,-.96,l/1.25,H_/1.25),sub=1.3);g.box('stone',l/2,-1.2,.05,l,pl+1.05,.16,CO2,skip='bu',sub=1.2);g.box('stone',l/2,pl-.15,.07,l,.16,.24,CO,skip='b',sub=1.4)
            for f in range(1,fl_): g.box('stone',l/2,pl+f*fh-.22,.05,l,.20,.16,CO,skip='b',sub=1.4)
            g.box('stone',l/2,H_-.30,.08,l,.30,.26,CO,skip='b',sub=1.4)
    # windows
    n=max(2,round(L_/4.6));bw=L_/n
    for f in range(fl_):
        for i in range(n):
            x=(i+.5)*bw;y=pl+f*fh+.55
            if not any(abs(x-b[0])<b[1]/2+.9 for b in bays): lancets(x,y,2.35,fh-1.35,3,0,gl(),lod=lod)
            if back:
                with g.push(L_,0,-D,pi): lancets(x,y,2.35,fh-1.35,3,0,gl(),lod=1)
        for k,(ax,az,ry) in enumerate(((L_,0,pi/2),(0,-D,-pi/2))):
            if sides[k]:
                with g.push(ax,0,az,ry): [lancets(D*q,pl+f*fh+.55,2.35,fh-1.35,3,0,gl(),lod=1) for q in((.5,) if D<9.5 else (.27,.73))]
    # the roof
    o=.30;y0=H_-o*sl
    slope('slate',(0,y0,o),(L_,y0,o),(L_,H_+rise,-D/2),(0,H_+rise,-D/2),SL);slope('slate',(L_,y0,-D-o),(0,y0,-D-o),(0,H_+rise,-D/2),(L_,H_+rise,-D/2),SL)
    g.tube('plain',[(0,H_+rise+.02,-D/2),(L_,H_+rise+.02,-D/2)],.12,6,'#5c5a62')
    for x,s in((0,-1),(L_,1)):
        gable(x,H_,D,rise,c,s)
        with g.push(x+s*.02,0,-D/2,s*pi/2): lancets(0,H_+rise*.30,.62,1.25,1,0,.9,lod=1)
        for z in(.06,-D-.06): buttr(x+s*-.10,z,0,H_-.25,0,.72)
    for q in ch: chimney(L_*q,H_+rise*.45,-D/2,rise*.55+1.5,c)
    # parts of the front with their own gable: (x, width, out, door)
    for x,w,out,dr in bays:
        yt=H_+w/2*1.16;z=out;g.quad('brick',(x-w/2,-1.2,z),(x+w/2,-1.2,z),(x+w/2,H_,z),(x-w/2,H_,z),c,uv=(0,-.96,w/1.25,H_/1.25),sub=1.3);P=[(x-w/2,H_,z),(x+w/2,H_,z),(x,yt,z)];g.tri('brick',*P,c,uv=[(p[0]/1.25,p[1]/1.25) for p in P])
        for s in(-1,1):
            q=[(x+s*w/2,-1.2,0),(x+s*w/2,-1.2,z),(x+s*w/2,H_,z),(x+s*w/2,H_,0)];g.quad('brick',*(q if s<0 else [q[1],q[0],q[3],q[2]]),c,sub=1.3);buttr(x+s*(w/2-.05),z+.02,0,H_+.2,0,.74);pinn(x+s*(w/2-.05),H_+.2,z+.02,.95);g.bar('stone',(x+s*(w/2-.05),H_+.02,z+.04),(x,yt+.18,z+.04),.42,.24,CO)
            zb=-(yt-H_)/sl;slope('slate',*([(x-w/2,H_,z),(x,yt,z),(x,yt,zb),(x-w/2,H_,.0)] if s<0 else [(x+w/2,H_,.0),(x,yt,zb),(x,yt,z),(x+w/2,H_,z)]),SL,under=0)
        pinn(x,yt+.1,z,.95)
        with g.push(0,0,z,0):
            g.box('stone',x,-1.2,.05,w,pl+1.05,.16,CO2,skip='bu',sub=1.2)
            if dr: door(x,pl,.04,2.3,1.75);lancets(x,pl+fh+.55,2.9,fh+.35,3,0,1.05,big=1);lancets(x,H_+.75,.95,1.35,2,0,.8,lod=1);[wlamp(x+s*1.98,pl+1.55,.04) for s in(-1,1)];g.box('stone',x,pl+fh-.10,.06,w-.5,.18,.20,CO,skip='b',sub=2)
            else: [lancets(x,pl+f*fh+.55,2.9,fh-1.2,3,0,gl(),lod=lod) for f in range(fl_)];lancets(x,H_+.75,.95,1.35,2,0,.8,lod=1)
    if ivy:
        for k in range(ivy):
            x=rr.choice([.9,1.4,L_-1.,L_-1.6]) if k else 1.0;climber(g,[(x,.4),(x+.2,2.6),(x-.1,5.),(x+rr.uniform(-.3,1.4),7.4)],.10,rr,(4,4,15,5),150 if not lod else 40,1.35)
        with g.push(L_,0,0,pi/2): climber(g,[(1.,.4),(.9,3.),(1.4,5.6),(1.0,7.4)],.10,rr,(5,4,1),90 if not lod else 30,1.1)
    return H_,rise
def steps(x,z,y,n,w,ry,c=CO2,run=.36,rise=.2,deep=1.):   # goes down to +z in its own frame
    with g.push(x,0,z,ry):
        for i in range(n): g.box('stone',0,y-rise*(i+1)-deep,run*(i+.5),w,deep+rise-.0 if 0 else deep,run,c,skip='ub',sub=1.1)
def rail2(a,b): rail(g,[a,b],.95,.17)
def W3(x,z,ry,p): return (x+p[0]*cos(ry)+p[2]*sin(ry),p[1],z-p[0]*sin(ry)+p[2]*cos(ry))
# ================= the ground: lawns, the way, the edge of brick beside it
def lawn(f0,f1,za,zb): ground('grass',f0,f1,za,zb,'#d2ea9c',dz=1.,dt=1.,lift=-.01)
lawn(lambda z:0*z+XW,lambda z:cr(z)-WP-.1,66,-58);lawn(lambda z:cr(z)+WP+.1,lambda z:0*z+XE,66,-58)
ground('slabs',lambda z:cr(z)-WP+.55,lambda z:cr(z)+WP-.55,66,-58.2,'#f0d8c4')
for s in(-1,1):
    ground('brick',lambda z:cr(z)+s*(WP-.34)-.24,lambda z:cr(z)+s*(WP-.34)+.24,66,-58.2,'#f0a98c',lift=.006);zz=np.linspace(66,-58,63)
    for a,b in zip(zz,zz[1:]): g.bar('stone',(C0(a)+s*WP,float(Hz(a))-.03,a),(C0(b)+s*WP,float(Hz(b))-.03,b),.24,.26,CO)
zs=np.arange(66,-58.5,-1.);fl.append(dict(k='strip',z0=66.,st=-1.,x0=[XW]*len(zs),x1=[XE]*len(zs),y=[round(float(Hz(z)),3) for z in zs]))
B(XW-.4,4,.5,64,0,-9,9)
# ================= the hall by the way
HX,HZ0,HZ1=-12.6,40.,14.
with g.push(HX,0,HZ0,pi/2): h0,ri=college(HZ0-HZ1,12.,2,bays=[(13.,5.4,.7,1)],ivy=2,seed=1)
B(HX-6,(HZ0+HZ1)/2,6.0,13.1,0,-3,h0);B(HX+.35,27.,.36,2.75,0,-3,h0)
ZD=27.;xd=HX+.7;nS=6
g.box('stone',xd+.9,-.6,ZD,1.8,1.9,4.6,CO2,skip='u',sub=1.);floor('flat',[(xd-.1,ZD+2.3),(xd+1.8,ZD+2.3),(xd+1.8,ZD-2.3),(xd-.1,ZD-2.3)],1.3)
for i in range(nS): g.box('stone',xd+1.8+.36*(i+.5),-.6,ZD,.36,1.9-.2167*(i+1)*1.,4.6+.0*i,CO2,skip='u',sub=1.)
floor('rampx',[(xd+1.75,ZD+2.3),(xd+1.8+nS*.36,ZD+2.3),(xd+1.8+nS*.36,ZD-2.3),(xd+1.75,ZD-2.3)],0,x0=xd+1.8,x1=xd+1.8+nS*.36,y0=1.3,y1=0)
for s in(-1,1): rail(g,[(xd+.1,1.3,ZD+s*2.1),(xd+1.8,1.3,ZD+s*2.1),(xd+1.8+nS*.36,.0,ZD+s*2.1)],.95,.2);B(xd+1.9,ZD+s*2.2,1.95,.1,0,-1,2.2)
xe=xd+1.8+nS*.36
def flagway(xa,f,za,zb): ground('slabs',lambda z:0*z+xa,f,za,zb,'#f0d8c4',lift=.012)
flagway(xe-.1,lambda z:cr(z)-WP+.1,ZD+1.9,ZD-1.9);marks['hall']=[xd+1.2,1.3,ZD]
# ================= the gate with the clock
ZG=-10.;gx=C0(ZG)
def gatehouse():
    AW=5.6;TW=3.3;T_=8.2;D=3.0;x1=AW/2+.5;tx=x1+TW/2
    with g.push(gx,0,ZG):
        for s in(-1,1):
            X=s*tx
            for k in range(4):
                with g.push(X,0,0,k*pi/2):
                    q=TW/2;g.quad('brick',(-q,-1,q),(q,-1,q),(q,T_,q),(-q,T_,q),BK,uv=(0,-.8,TW/1.25,T_/1.25),sub=1.1);g.box('stone',0,-1,q+.03,TW,2.0,.14,CO2,skip='bu',sub=1.2);g.box('stone',0,4.15,q+.04,TW,.2,.18,CO,skip='b',sub=1.4);g.box('stone',0,T_-.35,q+.06,TW+.2,.35,.24,CO,skip='b',sub=1.4);buttr(q-.08,q-.08,0,T_,0,.66);pinn(q-.08,T_,q-.08,.66)
                    if k in(0,2) or (k==1 and s>0) or (k==3 and s<0): lancets(0,1.55,.95,2.05,1,q,.95);lancets(0,4.95,.95,2.05,1,q,1.05)
                    a=TW/2+.12;slope('slate',(-a,T_+.05,a),(a,T_+.05,a),(0,T_+2.5,0),(0,T_+2.5,0),SL,sub=.9,under=0);g.bar('stone',(a,T_+.05,a),(0,T_+2.55,0),.14,.12,'#8e8c92')
            pinn(X,T_+2.35,0,.80);B(gx+X,ZG,TW/2+.25,TW/2+.25,0,-2,T_)
            [wlamp(s*(AW/2+.32),3.1,.9) for _ in(0,)]
        # the arch between them
        hs=2.15;P=pp(0,0,AW,hs,10,.72);top=max(p[1] for p in P);yb=6.55
        for sg in(1,-1):
            with g.push(0,0,0,0 if sg>0 else pi):
                z=.92;V=[];U=[];F=[];n=len(P)
                for p in P[1:-1]: V+=[(p[0],p[1],z),(p[0],yb,z)];U+=[(p[0]/2.6,p[1]/2.6),(p[0]/2.6,yb/2.6)]
                for i in range(n-3): k=2*i;F+=[(k,k+2,k+3),(k,k+3,k+1)]
                g.add('stone',V,[(0,0,1)]*len(V),U,F,CO);[g.quad('stone',(s*AW/2 if s>0 else -x1,-.5,z),(x1 if s>0 else -AW/2,-.5,z),(x1 if s>0 else -AW/2,yb,z),(s*AW/2 if s>0 else -x1,yb,z),CO,sub=1.) for s in(-1,1)]
                for t0,tt,zz,cc in((0,.22,1.10,CO),(.22,.20,1.02,CO2)): pring('stone',0,0,AW+t0*2,hs,tt,.9,zz,cc,n=10,k=.72)
                for s in(-1,1):   # four leaves in a ring
                    qx,qy=s*2.2,5.75;g.lathe('stone',0,0,0,[(.001,0)],3) if 0 else None
                    with g.push(qx,qy,z,0,ax=((1,0,0),(0,0,1),(0,-1,0))) if 0 else g.push(qx,qy,z): [g.tube('stone',[(a_+.15*cos(t),b_+.15*sin(t),.03) for t in np.linspace(0,2*pi,11)],.035,5,CO2) for a_,b_ in((.17,0),(-.17,0),(0,.17),(0,-.17))];g.tube('stone',[(.42*cos(t),.42*sin(t),.03) for t in np.linspace(0,2*pi,17)],.05,5,CO)
                g.box('stone',0,yb,z-.02,2*x1,.26,.30,CO,skip='b',sub=1.4);y0=yb+.26;w=2.65;yt=y0+3.3
                Q=[(-w,y0,z),(w,y0,z),(0,yt,z)];g.tri('brick',*Q,BK,uv=[(p[0]/1.25,p[1]/1.25) for p in Q]);[g.bar('stone',(s*(w+.1),y0-.02,z+.03),(0,yt+.14,z+.03),.42,.24,CO) for s in(-1,1)]
                [slope('slate',*((q_) if s<0 else [q_[1],q_[0],q_[3],q_[2]]),SL,under=0) for s in(-1,) for q_ in([(-w,y0,0),(-w,y0,z),(0,yt,z),(0,yt,0)],)];[slope('slate',(w,y0,z),(w,y0,0),(0,yt,0),(0,yt,z),SL,under=0)]
                if sg>0:
                    c=(0,y0+1.30);g.quad('clock',(-.92,c[1]-.92,z+.09),(.92,c[1]-.92,z+.09),(.92,c[1]+.92,z+.09),(-.92,c[1]+.92,z+.09),uv=(.03,.03,.97,.97),sub=1) if 0 else None
                    m=28;V=[(0,c[1],z+.10)]+[(.98*cos(t),c[1]+.98*sin(t),z+.10) for t in np.linspace(0,2*pi,m+1)];U=[(.495,.502)]+[(.495+.478*cos(t),.502+.478*sin(t)) for t in np.linspace(0,2*pi,m+1)];g.add('clock',V,[(0,0,1)]*len(V),U,[(0,i,i+1) for i in range(1,m+1)],'#ffffff',Q=[(0,c[1],z+.5)]*len(V));g.tube('metal',[(1.0*cos(t),c[1]+1.0*sin(t),z+.10) for t in np.linspace(0,2*pi,m+1)],.075,7,'#8a6236')
                else: lancets(0,y0+.7,1.0,1.4,2,z,.5,lod=1)
                for s in(-1,1): xx=s*(w+(x1-w)/2+.0);g.quad('slate',(xx-.55,y0,z),(xx+.55,y0,z),(xx+.55,y0+1.0,0),(xx-.55,y0+1.0,0),SL,sub=1)
        pinn(0,yb+3.5,0,1.05)
        # under the arch
        for a,b in zip(P,P[1:]): g.quad('stone',(a[0],a[1],.92),(a[0],a[1],-.92),(b[0],b[1],-.92),(b[0],b[1],.92),CO2,sub=1.)
        for s in(-1,1):   # the iron gate stands open
            hx=s*(AW/2-.05);ry=s*1.95 if s>0 else pi-1.95+0
            with g.push(hx,0,.6,-pi/2+.42*s if 1 else ry):
                n=11
                for i in range(n+1): x=i*2.5/n;h_=2.9+.55*(x/2.5 if 0 else 1-x/2.5);g.box('metal',x,.12,0,.045,h_,.045,DK,sub=9);g.lathe('metal',x,.12+h_,0,[(.02,0),(.045,.06),(.001,.2)],4,DK,sm=0)
                [g.box('metal',1.25,yy,0,2.5,.07,.06,DK,sub=9) for yy in(.2,1.25,2.75)]
        for s in(-1,1):
            climber(g,[(s*(tx+.7),.5),(s*(tx+.5),2.8),(s*(tx+.9),4.8),(s*(tx+.3),7.)],TW/2+.12,r,(4,4,5,15),120,1.0);[climber(g,[(s*(tx-.2),.4),(s*(tx+.3),1.6)],TW/2+.12,r,(5,1,4),30,1.0)]
gatehouse()
def pwall(pts,y=0,h=.85,deep=-2.4,cap=1,ends=1,w=.46,c='#f2e2c6',coll=1):   # a low wall of blocks with pillars
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        a,b=np.array([a[0],0,a[1]],float),np.array([b[0],0,b[1]],float);l=float(np.linalg.norm(b-a));m=(a+b)/2;ry=float(np.arctan2(-(b-a)[2],(b-a)[0]))
        with g.push(m[0],y,m[2],ry): g.box('rough',0,deep,0,l,h-deep,w,c,skip='u',sub=1.);g.box('stone',0,h,0,l,.13,w+.16,CO,sub=1.2)
        if coll: B(float(m[0]),float(m[2]),l/2,w/2,ry,y+deep,y+h)
    for p in pts[(0 if ends else 1):(None if ends else -1)]: g.box('rough',p[0],y+deep,p[1],.95,h+.42-deep,.95,c,skip='u',sub=1.);g.box('stone',p[0],y+h+.42,p[1],1.18,.16,1.18,CO,sub=1.4);[g.quad('stone',*[(p[0]+a*cos(t)-b*sin(t),yy,p[1]+a*sin(t)+b*cos(t)) for a,yy,b in((.50,y+h+.58,-.50),(-.50,y+h+.58,-.50),(-.08,y+h+.80,-.08),(.08,y+h+.80,-.08))],CO,sub=9) for t in np.arange(4)*pi/2];coll and B(p[0],p[1],.5,.5,0,y+deep,y+h+.5)
g_e=gx+7.9;pwall([(gx-7.6,ZG),(-15,ZG),(-23,ZG),(-30,ZG),(XW+.3,ZG)],0,1.5,-1,ends=0);pwall([(gx+7.6,ZG),(13.4,ZG),(XE-.2,ZG)],0,1.5,-1,ends=0)
# ================= the wall over the field, two ways down
ST=[(25.4,21.2),(3.4,-.8)]
pwall([(XE,65.),(XE,56),(XE,47),(XE,38),(XE,31.6),(XE,ST[0][0])],0);pwall([(XE,ST[0][1]),(XE,15),(XE,9.2),(XE,ST[1][0])],0);pwall([(XE,ST[1][1]),(XE,-5.4),(XE,-10.),(XE,-16)],0);zz=[-16,-22,-28,-34,-40,-46,-52,-58]
for a,b in zip(zz,zz[1:]): y=max(float(Hz(a)),float(Hz(b)));pwall([(XE,a),(XE,b)],y,.85,-9 if y>1.5 else -5)
for za,zb in ST:
    zc=(za+zb)/2;n=9;x0=XE-.3
    for i in range(n): g.box('stone',x0+.36*(i+.5),-3,zc,.36,3-.2*(i+1),za-zb-.9,CO2,skip='u',sub=1.)
    g.quad('slabs',(XE-1.6,.004,za-.4),(XE-.28,.004,za-.4),(XE-.28,.004,zb+.4),(XE-1.6,.004,zb+.4),'#f0d8c4',sub=.8);g.p[-1]['k']=2;floor('rampx',[(x0-.1,za-.4),(x0+n*.36+.1,za-.4),(x0+n*.36+.1,zb+.4),(x0-.1,zb+.4)],0,x0=x0,x1=x0+n*.36,y0=0,y1=YF)
    for z,s in((za,-1),(zb,1)): g.box('rough',x0+1.7,-3,z,3.0,3.05,.5,'#f2e2c6',skip='u',sub=1.);g.bar('stone',(x0+.2,.92,z),(x0+3.3,-.78,z),.62,.14,CO);q=[(x0+.2,.05,z),(x0+3.2,.05,z),(x0+3.2,-.80,z),(x0+.2,.88,z)];[g.tri('rough',*(t if k>0 else t[::-1]),'#f2e2c6') for k in(1,-1) for t in([(x0+.2,.0,z+k*.25),(x0+1.75,.0,z+k*.25),(x0+.2,.88,z+k*.25)],)];B(x0+1.7,z,1.6,.27,0,-4,.5);g.box('rough',x0+3.3,-3,z,.8,2.0,.8,'#f2e2c6',skip='u',sub=1.);g.box('stone',x0+3.3,-1.0,z,1.0,.14,1.0,CO)
# ================= down there: the field
XF1=104.;g.quad('grass',(XE,YF-.012,66),(XF1,YF-.012,66),(XF1,YF-.012,-48),(XE,YF-.012,-48),'#d2ea9c',sub=1.3);g.p[-1]['k']=2;floor('flat',[(XE-.2,66),(XF1,66),(XF1,-48),(XE-.2,-48)],YF);g.quad('grass',(XE,YF-.012,-48),(48,YF-.012,-48),(48,YF-.012,-58),(XE,YF-.012,-58),'#d2ea9c',sub=1.3);g.p[-1]['k']=2;floor('flat',[(XE-.2,-47.9),(47,-47.9),(47,-58),(XE-.2,-58)],YF)
FX0,FX1,FZ0,FZ1=27.,87.,-33.,-7.;EZ=6.;ns=12;sw=(FX1-FX0)/ns
for i in range(ns): x=FX0+i*sw;g.quad('grass',(x,YF+.004,FZ1),(x+sw,YF+.004,FZ1),(x+sw,YF+.004,FZ0),(x,YF+.004,FZ0),'#ffffff' if i%2 else '#a8cc70',sub=1.);g.p[-1]['k']=2
Yl=YF+.022;[line([a,b],Yl,.16) for a,b in(((FX0,FZ0),(FX1,FZ0)),((FX1,FZ0),(FX1,FZ1)),((FX1,FZ1),(FX0,FZ1)),((FX0,FZ1),(FX0,FZ0)))]
for x in np.linspace(FX0+EZ,FX1-EZ,11): line([(x,FZ0),(x,FZ1)],Yl,.11)
for x in np.linspace(FX0+EZ,FX1-EZ,41): [line([(x,a),(x,a+s*.7)],Yl,.08) for a,s in((FZ0+.3,1),(FZ1-.3,-1),(-24,1),(-16,-1))]
def goalpost(x,s):
    z=(FZ0+FZ1)/2;Y='#f6c812';X=x-s*2.0;g.lathe('plain',X,YF,z,[(.24,0),(.24,1.7),(.001,1.7)],12,'#1d3158');g.tube('plain',[(X,YF+1.6,z)]+[(X+s*1.1*(1-cos(t)),YF+2.0+1.05*sin(t),z) for t in np.linspace(0,pi/2,7)]+[(x-s*.35,YF+3.05,z)],.10,9,Y);X2=x-s*.35;g.tube('plain',[(X2,YF+3.05,z-2.8),(X2,YF+3.05,z+2.8)],.085,9,Y);[g.tube('plain',[(X2,YF+3.0,z+k*2.8),(X2,YF+8.6,z+k*2.8)],.07,8,Y) for k in(-1,1)];[g.quad('plain',*q,'#e8402a',sub=9) for k in(-1,1) for q in(((X2,YF+8.2,z+k*2.8),(X2,YF+8.2,z+k*2.8+.5),(X2,YF+8.45,z+k*2.8+.5),(X2,YF+8.45,z+k*2.8)),((X2,YF+8.2,z+k*2.8+.5),(X2,YF+8.2,z+k*2.8),(X2,YF+8.45,z+k*2.8),(X2,YF+8.45,z+k*2.8+.5)))];C((X,z,.3,YF-1,YF+3))
goalpost(FX0,1);goalpost(FX1,-1)
for x in(FX0,FX0+EZ,FX1-EZ,FX1): [g.box('plain',x,YF,z,.14,.5,.14,'#f2641c',sub=9) for z in(FZ0-.2,FZ1+.2)]
marks['ff']=dict(x0=FX0,x1=FX1,z0=FZ0,z1=FZ1,y=YF,e=EZ)
def bleach(x0,x1,z,ry,rows=6,stair=None):   # rows of light metal benches, going up to -z in its own frame
    L_=x1-x0;AL='#e6eaee';AD='#a9b2ba';ds,hs=.78,.40
    with g.push((x0+x1)/2,YF,z,ry):
        a,b=-L_/2,L_/2;S=stair
        for i in range(rows):
            y=.35+i*hs;zz=-(i+.5)*ds
            for p,q in(((a,b),) if S is None else ((a,S-.8),(S+.8,b))): g.box('metal',(p+q)/2,y,zz+.12,q-p,.05,.46,AD,sub=2.4);g.box('metal',(p+q)/2,y+.40,zz-.16,q-p,.06,.30,AL,sub=2.4);g.quad('metal',(p,y-.35 if i else .02,zz+.36),(q,y-.35 if i else .02,zz+.36),(q,y,zz+.36),(p,y,zz+.36),'#8d969e',sub=2.4)
        if S is not None:
            for i in range(rows*2): g.box('metal',S,.10+i*hs/2,-(i+.5)*ds/2,1.5,.06,ds/2,'#c2cad0',sub=2)
            [(g.bar('metal',(S+s*.78,1.0,0),(S+s*.78,.95+rows*hs,-rows*ds),.05,.05,AL),[g.box('metal',S+s*.78,.1+i*hs*1.5,-i*ds*1.5-.05,.05,.95,.05,AL,sub=9) for i in range(int(rows/1.5)+1)]) for s in(-1,1)]
        top=.35+(rows-1)*hs;zb=-rows*ds;n=max(2,round(L_/2.4))
        for i in range(n+1):
            x=a+L_*i/n;g.box('metal',x,0,zb,.10,top+1.35,.10,AD,sub=9);g.box('metal',x,0,-.1,.10,.4,.10,AD,sub=9);g.bar('metal',(x,.0,zb+.1),(x,.35,-.2),.07,.07,AD);g.bar('metal',(x,.25,-.2),(x,top-.02,zb),.08,.10,AD)
            if i<n: x2=a+L_*(i+1)/n;g.bar('metal',(x,.1,zb),(x2,top,zb),.06,.06,AD);g.bar('metal',(x2,.1,zb),(x,top,zb),.06,.06,AD)
        for yy in(.55,.95,1.35): g.bar('metal',(a,top+yy,zb),(b,top+yy,zb),.05,.05,AL)
        for s in(a,b): [g.bar('metal',(s,.5+yy,-.1),(s,top+yy+.0,zb),.05,.05,AL) for yy in(.45,.95)];[g.box('metal',s,.3+i*hs,-(i+.4)*ds,.06,1.15,.06,AL,sub=9) for i in range(rows)]
    c,s_=cos(ry),sin(ry);d=1 if abs(ry)<1 else -1;xm=(x0+x1)/2;zt=z-d*rows*ds;floor('ramp',[(x0,z),(x1,z),(x1,zt),(x0,zt)],0,z0=z,z1=zt,y0=YF+.12,y1=YF+.35+(rows-1)*hs+.18);B(xm,zt-d*.1,L_/2,.1,0,YF-1,YF+4.2);[B(xx,(z+zt)/2,.08,abs(z-zt)/2,0,YF-1,YF+3.6) for xx in(x0,x1)]
ZN=FZ0-3.4;bleach(36,49.6,ZN,0);bleach(64.4,78,ZN,0);bleach(43,71,FZ1+3.6,pi,5,stair=0.)
def press(x,z):   # the brick house in the middle of the stand, with the board
    W,D,h=13.6,7.,6.9
    with g.push(x,YF,z):
        for k,(l,dd) in enumerate(((W,D),(D,W),(W,D),(D,W))):
            with g.push(0,0,0,k*pi/2):
                q=dd/2;g.quad('brick',(-l/2,-1,q),(l/2,-1,q),(l/2,h,q),(-l/2,h,q),BK,uv=(0,-.8,l/1.25,h/1.25),sub=1.2);g.box('stone',0,-1,q+.04,l,1.7,.15,CO2,skip='bu',sub=1.2);g.box('stone',0,h-.36,q+.07,l+.2,.36,.28,CO,skip='b',sub=1.4)
                if k==0:
                    g.box('stone',0,3.95,q+.05,l-1.2,.2,.24,CO,skip='b',sub=1.4);n=7;ww=(l-1.8)/n
                    for i in range(n): xx=-l/2+.9+(i+.5)*ww;g.quad('plain',(xx-ww/2+.05,4.2,q+.05),(xx+ww/2-.05,4.2,q+.05),(xx+ww/2-.05,6.2,q+.05),(xx-ww/2+.05,6.2,q+.05),'#1f3134',sub=1);g.quad('glass',(xx-ww/2+.05,4.2,q+.07),(xx+ww/2-.05,4.2,q+.07),(xx+ww/2-.05,6.2,q+.07),(xx-ww/2+.05,6.2,q+.07),sub=9)
                    for i in range(n+1): g.box('metal',-l/2+.9+i*ww,4.15,q+.08,.10,2.1,.12,DK,sub=9)
                    [g.box('metal',0,yy,q+.08,l-1.8,.10,.12,DK,sub=9) for yy in(4.15,6.2)];g.box('plain',0,1.35,q+.06,9.4,2.4,.14,'#101418',sub=2);[g.box('stone',0,yy,q+.07,9.8,.16,.2,CO,skip='b',sub=2) for yy in(1.2,3.75)]
                elif k%2: [lancets(xx,yy,1.5,2.0,2,q,.9,lod=1) for xx in(-1.6,1.6) for yy in(1.5,4.4)][:0];lancets(0,4.3,1.5,1.7,2,q,.95,lod=1)
                buttr(l/2-.05,q-.05,0,h-.1,0,.74);pinn(l/2-.05,h-.1,q-.05,.8)
        a,b=W/2+.35,D/2+.35;rd_=(W-D)/2+.3;hy=h+2.6
        for s in(1,-1):
            with g.push(0,0,0,0 if s>0 else pi): slope('slate',(-a,h-.02,b),(a,h-.02,b),(rd_,hy,0),(-rd_,hy,0),SL);slope('slate',(a,h-.02,b),(a,h-.02,-b),(rd_,hy,0),(rd_,hy,0),SL)
            for t in(-1,1): g.bar('stone',(s*a,h,t*b),(s*rd_,hy+.03,0),.14,.12,'#8e8c92')
        g.bar('stone',(-rd_,hy+.03,0),(rd_,hy+.03,0),.16,.14,'#8e8c92')
        with g.push(0,0,-D/2,pi): g.quad('cdoor',(-.6,.0,.03),(.6,.0,.03),(.6,2.3,.03),(-.6,2.3,.03),uv=(0,0,1,.9),sub=1)
    B(x,z,W/2+.1,D/2+.1,0,YF-1,YF+h)
PX,PZ=57.,ZN-3.0;press(PX,PZ);marks['board']=[PX,YF+2.55,PZ+3.5+.15]
# a way of slabs around the field, benches, the throwing place
def way(pts,w=2.4,y=YF,c='#f0d8c4'):
    P=np.array(pts,float);n=60;t=np.linspace(0,1,n);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];d/=d[-1];Q=np.stack([np.interp(t,d,P[:,0]),np.interp(t,d,P[:,1])],1)
    for _ in range(8): Q[1:-1]=(Q[:-2]+Q[1:-1]*2+Q[2:])/4
    T=np.gradient(Q,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];S=np.stack([-T[:,1],T[:,0]],1)*w/2
    for i in range(n-1):
        a,b=Q[i],Q[i+1];q=[(a-S[i]),(a+S[i]),(b+S[i+1]),(b-S[i+1])];q=[(p[0],y+.008,p[1]) for p in q];nn=np.cross(np.subtract(q[1],q[0]),np.subtract(q[2],q[0]));q=q if nn[1]>0 else q[::-1];g.add('slabs',q,[(0,1,0)]*4,[(p[0]/2.4,-p[2]/2.4) for p in q],[(0,1,2),(0,2,3)],c,2)
        for s in(-1,1): g.bar('brick',(*(a+S[i]*s*1.06),)[:1]+(y,)+((a+S[i]*s*1.06)[1],),(b+S[i+1]*s*1.06)[:1].tolist()+[y]+[(b+S[i+1]*s*1.06)[1]],.16,.07,'#f0a98c')
way([(21.8,23.3),(27,23),(34,18),(40,11),(48,6.5),(57,5.2),(70,6),(84,4),(93,-6),(95,-20),(93,-36)]);way([(21.8,1.3),(24,1),(27,3),(31,9),(34,17)])
g.quad('slabs',(23,YF+.012,47),(28.4,YF+.012,47),(28.4,YF+.012,41),(23,YF+.012,41),'#f0d8c4',sub=.9);g.p[-1]['k']=2;marks['throw']=[26.8,YF,44.]
marks['tar']=[]
for i,(x,z,h) in enumerate(((37.,41.4,1.9),(44.,46.6,2.2),(51.,41.6,2.6),(58.,46.2,3.0))):   # rings with a net to throw through
    col_=['#e8402a','#f2b428','#2f7fd0','#1fa39a'][i];R=.95-.07*i
    with g.push(x,YF,z,-pi/2): g.tube('plain',[(R*cos(t),h+R*sin(t),0) for t in np.linspace(0,2*pi,29)],.09,8,col_);[(g.bar('metal',(s*.75,0,-.5),(s*R*.8,h-R*.55,0),.08,.08,DK),g.bar('metal',(s*.75,0,.5),(s*R*.8,h-R*.55,0),.08,.08,DK)) for s in(-1,1)];g.box('metal',0,0,-.5,1.6,.08,.08,DK,sub=9);g.box('metal',0,0,.5,1.6,.08,.08,DK,sub=9)
    m=22;V=[(x+.0,YF+h,z)]+[(x,YF+h+R*sin(t),z+R*cos(t)) for t in np.linspace(0,2*pi,m+1)]
    for sg in(1,-1): V2=[(p[0]+(.35 if k==0 else 0),p[1],p[2]) for k,p in enumerate(V)];g.add('mesh',V2,[(-sg,0,0)]*len(V2),[((p[2]-z)*2.4,(p[1])*2.4) for p in V2],[((0,i,i+1) if sg>0 else (0,i+1,i)) for i in range(1,m+1)],'#ffffff')
    marks['tar'].append([x,YF+h,z,R]);C((x,z,.8,YF-1,YF+1))
# ================= up the hill: the square, the old hall with its tower
QX0,QX1,QZ0,QZ1=XW,46.,-58.,-80.
g.quad('grass',(QX0,YQ-.012,QZ0),(QX1,YQ-.012,QZ0),(QX1,YQ-.012,QZ1),(QX0,YQ-.012,QZ1),'#d2ea9c',sub=1.2);g.p[-1]['k']=2;floor('flat',[(QX0,QZ0+.6),(QX1,QZ0+.6),(QX1,QZ1),(QX0,QZ1)],YQ)
cq=C0(-58);n=44;V=[(cq,YQ+.01,-66.)]+[(cq+9.2*cos(t),YQ+.01,-66.+7.6*sin(t)) for t in np.linspace(0,2*pi,n+1)];g.add('slabs',V,[(0,1,0)]*len(V),[(p[0]/2.4,-p[2]/2.4) for p in V],[(0,i+1,i) for i in range(1,n+1)],'#f0d8c4',2);[g.bar('brick',(cq+9.3*cos(a),YQ+.01,-66+7.7*sin(a)),(cq+9.3*cos(b),YQ+.01,-66+7.7*sin(b)),.4,.05,'#f0a98c') for a,b in zip(np.linspace(0,2*pi,n+1),np.linspace(0,2*pi,n+1)[1:]) if not(sin((a+b)/2)>.86)]
g.quad('slabs',(cq-3,YQ+.006,-70),(cq+3,YQ+.006,-70),(cq+3,YQ+.006,-82),(cq-3,YQ+.006,-82),'#f0d8c4',sub=1.);g.p[-1]['k']=2;way([(cq+9.3,-66),(cq+16,-66),(30,-67.5),(43.6,-70)],3.,YQ+.0);way([(cq-9.3,-66),(cq-14,-65.4),(-24,-67.5),(-32.4,-68.9)],3.,YQ+.0)
# in the middle a stone with a ball of bronze
g.lathe('stone',cq,YQ,-66,[(1.7,0),(1.7,.35),(1.25,.36),(1.2,.7),(.75,.8),(.62,1.9),(.85,2.0),(.85,2.15),(.001,2.15)],16,CO);C((cq,-66,1.75,YQ-1,YQ+3))
P=[(.001,-.62)]+[(.36*cos(t)**.8 if cos(t)>0 else 0.001,.62*sin(t)) for t in np.linspace(-1.35,1.35,11)]+[(.001,.62)]
with g.push(cq,YQ+2.7,-66,0): 
    with g.push(0,0,0,.5,ax=(np.array([.8,.0,.6]),np.array([-.48,.6,.64]),np.array([-.36,-.8,.48]))): g.lathe('metal',0,0,0,P,18,'#b5813c');[g.lathe('metal',0,y,0,[(a,0),(a,.05)],18,'#e8c98a') for y,a in((-.36,.31),(.31,.33))]
OX=cq-17.;OZ=-81.;W_=33.
with g.push(OX,YQ,OZ): h1,ri1=college(W_,13.,2,fh=4.2,bays=[(17.,6.2,.9,1),(4.2,5.2,.6,0)],ivy=1,seed=3,sides=(0,1),ch=(.3,.72))
B(OX+W_/2,OZ-6.5,W_/2+.2,6.6,0,0,YQ+h1);B(OX+17,OZ+.45,3.2,.5,0,0,YQ+h1);marks['old']=[OX+17,YQ+1.3,OZ+2.2]
with g.push(OX+17,0,OZ+.9):
    g.box('stone',0,YQ-.6,.9,5.6,1.9,1.8,CO2,skip='u',sub=1.);[g.box('stone',0,YQ-.6,1.8+.36*(i+.5),5.6,1.9-.2167*(i+1),.36,CO2,skip='u',sub=1.) for i in range(6)]
x_,z_=OX+17,OZ+.9;floor('flat',[(x_-2.8,z_+1.85),(x_+2.8,z_+1.85),(x_+2.8,z_),(x_-2.8,z_)],YQ+1.3);floor('ramp',[(x_-2.8,z_+3.96),(x_+2.8,z_+3.96),(x_+2.8,z_+1.75),(x_-2.8,z_+1.75)],0,z0=z_+3.96,z1=z_+1.8,y0=YQ,y1=YQ+1.3)
for s in(-1,1): rail(g,[(x_+s*2.6,YQ+1.3,z_+.1),(x_+s*2.6,YQ+1.3,z_+1.8),(x_+s*2.6,YQ,z_+3.96)],.95,.2);B(x_+s*2.7,z_+2.,.1,1.95,0,YQ-1,YQ+2.2)
TX_,TZ_=OX+W_+3.1,OZ-3.2;TH=22.;TW=6.2
def tower(x,z,y):
    with g.push(x,y,z):
        q=TW/2;yb=TH-.0
        for k in range(4):
            with g.push(0,0,0,k*pi/2):
                g.quad('brick',(-q,-1.2,q),(q,-1.2,q),(q,TH,q),(-q,TH,q),BK,uv=(0,-.96,TW/1.25,TH/1.25),sub=1.4);g.box('stone',0,-1.2,q+.05,TW,2.4,.16,CO2,skip='bu',sub=1.2);[g.box('stone',0,yy,q+.05,TW,.24,.2,CO,skip='b',sub=1.4) for yy in(5.2,11.,16.6,TH-.3)]
                if k==0: door(0,0,q+.04,2.,2.3)
                else: lancets(0,1.7,1.6,2.8,2,q,.9,lod=1)
                lancets(0,6.3,1.7,3.8,2,q,1.,lod=1);lancets(0,12.,1.7,3.6,2,q,1.,lod=1);m=24;c1=18.95;V=[(0,c1,q+.10)]+[(1.25*cos(t),c1+1.25*sin(t),q+.10) for t in np.linspace(0,2*pi,m+1)];U=[(.495,.502)]+[(.495+.478*cos(t),.502+.478*sin(t)) for t in np.linspace(0,2*pi,m+1)];g.add('clock',V,[(0,0,1)]*len(V),U,[(0,i,i+1) for i in range(1,m+1)],'#ffffff',Q=[(0,c1,q+.5)]*len(V));g.tube('stone',[(1.34*cos(t),c1+1.34*sin(t),q+.10) for t in np.linspace(0,2*pi,m+1)],.12,6,CO)
                buttr(q-.06,q-.06,0,TH+.4,0,.95)
                # open top: two tall arches, a low wall
                g.box('stone',0,TH,q-.2,TW,1.0,.4,CO,sub=1.2);g.box('brick',q-.45,TH,q-.45,.9,6.4,.9,BK,skip='u',sub=1.2);g.box('stone',0,TH+1.0,q-.22,.50,5.4,.42,CO,sub=1.4)
                for s in(-1,1):
                    c_=s*1.22;w=1.95;PP=pp(c_,TH+1.,w,2.4,6);V=[];U=[]
                    for sg in(1,-1):
                        V=[];U=[];yy=TH+6.4;zz=q-.02 if sg>0 else q-.42
                        for p in PP[1:-1]: V+=[(p[0],p[1],zz),(p[0],yy,zz)];U+=[(p[0]/2.6,p[1]/2.6),(p[0]/2.6,yy/2.6)]
                        F=[f for i in range(len(PP)-3) for f in((2*i,2*i+2,2*i+3),(2*i,2*i+3,2*i+1))];g.add('stone',V,[(0,0,sg)]*len(V),U,F if sg>0 else [f[::-1] for f in F],CO)
                    pring('stone',c_,TH+1.,w,2.4,.10,q-.45,q+.05,CO2,out=0)
                g.box('stone',0,TH+6.4,q-.1,TW+.4,.5,.55,CO,sub=1.4)
                for i in range(5): g.box('stone',-q+.62+i*(TW-1.24)/4,TH+6.9,q+.0,.62,.62,.35,CO,skip='u',sub=2)
                pinn(q-.05,TH+6.8,q-.05,1.5);a=q-.35;slope('slate',(-a,TH+6.9,a),(a,TH+6.9,a),(0,TH+12.6,0),(0,TH+12.6,0),SL,sub=1.2,under=0);g.bar('stone',(a,TH+6.9,a),(0,TH+12.65,0),.16,.14,'#8e8c92')
        g.quad('slabs',(-q,TH+.02,q),(q,TH+.02,q),(q,TH+.02,-q),(-q,TH+.02,-q),'#e0ccb0',sub=.9);g.quad('wood',(-q,TH+6.4,-q),(q,TH+6.4,-q),(q,TH+6.4,q),(-q,TH+6.4,q),'#8a6238',sub=1.2);pinn(0,TH+12.3,0,1.2)
        [g.bar('wood',(-q+.5,TH+5.7,zz),(q-.5,TH+5.7,zz),.26,.3,'#7a5230') for zz in(-.45,.45)]
    B(x,z,q+.25,q+.25,0,y-2,y+TH-.5);yf=y+TH+.02;floor('flat',[(x-q+.3,z+q-.3),(x+q-.3,z+q-.3),(x+q-.3,z-q+.3),(x-q+.3,z-q+.3)],yf);[B(x+a*(q-.2),z+b*(q-.2),.2 if a else q,q if a else .2,0,yf-.6,yf+1.1) for a,b in((1,0),(-1,0),(0,1),(0,-1))];marks['tower']=[x,yf,z];marks['tdoor']=[x,y,z+q+1.3]
tower(TX_,TZ_,YQ);g.quad('slabs',(TX_-1.6,YQ+.006,-74),(TX_+1.6,YQ+.006,-74),(TX_+1.6,YQ+.006,TZ_+3.1),(TX_-1.6,YQ+.006,TZ_+3.1),'#f0d8c4',sub=1.);g.p[-1]['k']=2;way([(cq+8.4,-69.8),(cq+13,-72),(TX_,-74.4)],2.6,YQ+.002)
# two more houses on the square
with g.push(46.4,YQ,-80.,-pi/2): h2,_=college(20.,11.,2,bays=[(10.,5.2,.6,1)],ivy=1,seed=5,lod=1,c=BK2)
B(46.4+5.5,-70,5.6,10.2,0,-9,YQ+h2)
with g.push(XW+1.,YQ,-60.4,pi/2): h3,_=college(17.,10.,2,bays=[(8.5,5.2,.6,1)],ivy=1,seed=6,lod=1,c=BK2)
B(XW-4.,-69,5.1,8.7,0,-3,YQ+h3)
for x,z,ry in((45.4,-70,pi/2),(XW+2.,-68.9,-pi/2)): 
    s=-1 if x>0 else 1;[g.box('stone',x+s*(.36*(i+.5)-.4),YQ-.6,z,.36,1.9-.2167*(i+1),4.2,CO2,skip='u',sub=1.1) for i in range(6)]
pwall([(XE,-58),(26,-58),(33,-58),(40,-58),(46,-58)],YQ,.85,-9)
# ================= the land around
rs=np.random.RandomState(8);Kn=[(rs.uniform(.008,.03),rs.uniform(0,6.28),rs.uniform(0,6.28),rs.uniform(.5,1)) for _ in range(9)]
def fn(x,z): return sum(a*np.sin(f*(x*np.cos(t)+z*np.sin(t))+p)*(.02/f)**.7 for f,t,p,a in Kn)
def hh(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);x,z=np.broadcast_arrays(x,z);base=np.where(x<XE,Hz(z),np.where(z<-58,YQ,YF));base=np.where((x>=XE)&(z<-47)&(z>=-58),YF+(YQ-YF)*ss(-48,-57,z)*ss(46,60,x)+0*z,base)
    dw=np.maximum(XW-x,0);de=np.maximum(x-np.where(z<-58,60,XF1),0);dn=np.maximum(-96-z,0);ds=np.maximum(z-68,0);d=np.sqrt(dw**2+de**2+dn**2+ds**2);far=ss(120,520,d)
    y=base-.10+d*.10*(1+.4*fn(x*1.5,z*1.5))*ss(0,12,d)+ss(20,60,d)*2.2*fn(x*2,z*2)+far*(20+17*np.clip(fn(x*.5+80,z*.5),-1,1.6)+9*np.sin(x*.013+1)*np.sin(z*.011))*(.5+.5*ss(100,-200,z))*(1+1.1*ss(500,1000,d));return y
def grid(x0,x1,z0,z1,st,core,mat,c):
    X,Z=np.meshgrid(np.arange(x0,x1+.01,st),np.arange(z0,z1+.01,st));Y=hh(X,Z)-(0 if st<5 else .5);n,m=X.shape;e=1.;N=np.stack([hh(X-e,Z)-hh(X+e,Z),np.full_like(X,2*e),hh(X,Z-e)-hh(X,Z+e)],-1).reshape(-1,3);N/=np.linalg.norm(N,axis=1)[:,None];P=np.stack([X,Y,Z],-1).reshape(-1,3);i=(np.arange(n-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([i,i+m,i+m+1],1),np.stack([i,i+m+1,i+1],1)]);ce=P[F].mean(1);F=F[~core(ce[:,0],ce[:,2])];u=np.unique(F);mp=np.zeros(len(P),int);mp[u]=np.arange(len(u));p=P[u];S=SIZE[mat]
    if mat=='forest': k=ss(260,900,np.hypot(p[:,0],p[:,2]))[:,None];w=ss(-.2,.7,np.sin(p[:,0]*.05)*np.sin(p[:,2]*.043+1)+.5*np.sin(p[:,0]*.13+p[:,2]*.11))[:,None]*ss(420,150,np.hypot(p[:,0],p[:,2]))[:,None];cc=lin(hexc('#cfe0a4'))*(1-w)+lin(hexc('#ffb45a'))*w;cc=cc*(1-k*.5)+lin(hexc('#a9c4dc'))*k*.5
    else: cc=lin(hexc(c))
    g.add(mat,p,N[u],np.stack([p[:,0]/S,-p[:,2]/S],1),mp[F],cc,2 if st<5 else 0)
core1=lambda x,z:((x>XE-1)&(x<45.4)&(z>-60)&(z<-45))|((x>XW+1)&(x<XE-1)&(z>-81)&(z<65))|((x>=XE-1)&(x<XF1-1)&(z>-47)&(z<65))|((x>XW+1)&(x<45)&(z>-79)&(z<-57))
grid(-60,124,-110,82,3.,core1,'grass','#c6e08c');grid(-330,390,-380,340,12.,lambda x,z:(x>-52)&(x<116)&(z>-102)&(z<74),'forest','');grid(-1100,1200,-1300,900,50.,lambda x,z:(x>-280)&(x<340)&(z>-330)&(z<290),'forest','')
B(XF1-1.,8,.4,58,0,-9,9);B(75.6,-46.6,29,.4,0,-9,3);B(46.7,-52,.4,5.6,0,-9,3);B(33,-58.,14,.5,0,YQ-9,YQ+2);B(60,65.6,46,.5,0,-9,9);B(-1,-80.6,36,.4,0,0,YQ+3)
for i in range(9): climber(g,[(0,0)]*2,0,r,(4,),0) if 0 else None
with g.push(0,YF,-57.75,0):
    for x in(22.,27.4,35.,43.4): climber(g,[(x,.4),(x+.4,2.4),(x-.5,4.4),(x+.8,6.4)],.05,r,(4,4,5,15),70,1.5)
for i in range(16): bush(g,XE+1.8+i*1.7,YF+.55,-56.8,.85,.65,.6,[[10,2],[14,10],[6,6],[10]][i%4],14,r,(.5,.8))
for x0,x1,z in((XE+.6,XF1-1.5,63.),(47.5,XF1-1.5,-45.)):
    for i in range(int((x1-x0)/1.5)): x=x0+i*1.5;bush(g,x,float(hh(x,z))+.75,z,.95,.85,.7,[[10,2],[2],[10]][i%3],15,r,(.55,.9))
for i in range(int(106/1.5)): z=62-i*1.5;bush(g,XF1-1.6,YF+.75,z,.7,.85,.95,[10,2],14,r,(.55,.9));bush(g,XW-.4,float(Hz(z))+.75 if z>-58 else YQ+.7,z,.7,.85,.95,[10,2],14,r,(.55,.9))
# ================= trees in their autumn colours
TI=[[1,1,11],[0,0,1],[15,15,11],[0,1],[11,1],[15]]
def maple(x,z,h,k,y=None,n=None,coll=1,big=0):
    y=float(hh(x,z)) if y is None else y;R=h*(.40 if not big else .46);leaftree(g,x,y-.1,z,h,R,TI[k%6],r,n or int(150+R*22),trunk='#8a6a50');coll and C((x,z,.22+h*.03,y-2,y+5))
    m=int(R*8);
    for i in range(m):   # its leaves on the grass
        a=r.uniform(0,6.28);q=math.sqrt(r.random())*R*1.7;X,Z=x+cos(a)*q,z+sin(a)*q
        if X>XE-.6 and x<XE or X<XE+.8 and x>XE or X>XF1-2 or X<XW+.5: continue
        Y=(float(Hz(Z)) if Z>-58 else YQ) if X<XE else(YQ if Z<-57 else YF);g.card(X,Y+.035+i%5*.004,Z,1.5,1.5,r.uniform(0,6.28),pi/2,9,lin(hexc('#ffffff'))[None]*r.uniform(.75,1.),nrm=(0,1,0))
G_=lambda x,z:(float(Hz(z)) if z>-58 else YQ) if x<XE else(YQ if z<-57.9 else YF)
T_=[(-9.2,52.4,13.5,1,1),(11.5,57,10.5,2,0),(-20,53,11,0,0),(-30,46,10,1,0),(13.6,38,9.5,4,0),(12.4,13.6,10.5,0,0),(-17.5,7.4,11.5,2,0),(-27,3,10.5,1,0),(-9.8,-3.,8.6,4,0),(13.4,-3.6,8.6,1,0),(-10.6,-18.4,10.,2,0),(10.4,-20,10.4,0,0),(-18.6,-25,11,1,0),(-28,-18,10,0,0),(-17,-38,10.5,4,0),(-27.6,-33,11,2,0),(12.6,-33.4,10.5,1,0),(6.6,-46,10,4,0),(-22,-49,10.,1,0),(-31,-46,9.5,0,0),(14.2,-52,9.6,2,0),(-27.5,-75.,9.6,1,0),(28,-61.4,9.4,1,0),(40,-62,9,0,0),(35.6,-76,10.5,2,0),
 (24.,33.,10.5,0,0),(34,27,10.,1,0),(46,23,11,2,0),(60,18,10.4,1,0),(74,24,11,0,0),(88,16,10.5,4,0),(68,36,10.5,1,0),(84,40,11.4,2,0),(40,55,10.6,4,0),(56,56,11,0,0),(72,54,10.4,1,0),(92,56,10,0,0),(98,2,9.6,1,0),(99.6,-28,10.4,2,0),(24,-40,10,1,0),(31,-41.8,9.4,4,0),(86,-41,10,0,0),(95,-41.5,10.6,1,0),(22.6,56,9.8,2,0)]
for x,z,h,k,b in T_: maple(x,z,h,k,G_(x,z),big=b,n=420 if b else None)
for x,z,h in((-32,56,9),(16,48,7.5),(-14.4,-55,7.5),(-33.4,9,8),(16.2,-42,7.5),(9.6,-76.4,7),(25.4,-74,8.5),(41.6,-76.6,8),(102,-10,9),(101.6,30,9)): leaftree(g,x,G_(x,z),z,h,h*.24,[3],r,150,shape='cypress');C((x,z,.5,G_(x,z)-1,G_(x,z)+4))
rt=random.Random(41);cnt_=0
for _ in range(900):   # the woods around
    x,z=rt.uniform(-115,185),rt.uniform(-170,125)
    if core1(np.array(x),np.array(z)) or (-50<x<62 and -98<z<-55) or (XF1-3<x<XF1+3 and z>-50) or (XE<x<62 and -58<z<-46): continue
    d=math.hypot(x-15,z+20);cnt_+=1
    if rt.random()<.22: leaftree(g,x,float(hh(x,z))-.4,z,rt.uniform(7,12),2.3,[3],rt,34,shape='cypress')
    else: leaftree(g,x,float(hh(x,z))-.4,z,rt.uniform(8,13),rt.uniform(3.0,4.4),TI[rt.randrange(6)],rt,46)
# beds of flowers
def hyd(x,z,rx,rz,ti,y=None,h=.55): y=G_(x,z) if y is None else y;bush(g,x,y+h*.75,z,rx,h,rz,ti,int(26*rx*rz+16),r,(.34,.58))
for z in(38.4,36.,33.4,30.9): hyd(HX+1.2,z,.95,1.15,[[14,14,8],[8,8,14],[14,10],[8,10]][int(z)%4]);
for z in(22.9,20.6,18.2,15.6): hyd(HX+1.2,z,.95,1.1,[[8,8,14],[14,14,10],[6,1],[8,14]][int(z)%4])
for x,z,t in((gx-9.4,ZG+1.6,[14,14,10]),(gx-11.8,ZG+1.5,[14,10]),(gx-14.4,ZG+1.6,[8,14]),(gx+9.4,ZG+1.5,[14,14,10]),(gx+11.6,ZG+1.4,[8,8,10])): hyd(x,z,1.35,.8,t)
for i in range(22):
    z=52-i*2.9
    if ST[0][1]-1.4<z<ST[0][0]+1.4 or ST[1][1]-1.4<z<ST[1][0]+1.4: continue
    [g.card(XE+1.0+r.uniform(-.3,.4),YF+.42,z+r.uniform(-1.2,1.2),.8,.95,r.uniform(-.6,.6)+pi/2,.1,13,lin(hexc('#ffffff'))[None]*r.uniform(.8,1.),nrm=(.5,.6,0)) for _ in range(8)] if i%2 else hyd(XE+1.05,z,.55,1.3,[[14,10],[14,14,8],[6,1]][i%3],YF)
for x,z in((C0(60)-6.4,61.),(-15.5,58.6),(15.6,60.6),(XE-1.6,40.8),(XE-1.4,31),(XE-1.6,14.6)): hyd(x,z,1.2,1.1,[6,6,15],h=.75)
for a in np.linspace(0,2*pi,13)[:-1]: hyd(cq+2.5*cos(a),-66+2.5*sin(a),.55,.55,[[14,8],[8,8],[7,10]][int(a*5)%3],YQ,.35)
# piles of leaves to run through
marks['piles']=[]
for x,z in((-15.4,47),(9.6,46),(12.8,28.4),(-22.4,-14.6),(9.6,-28.4),(-14.8,-31.6),(28.4,29.6),(42,30),(66,27),(80,49),(30,-64.6),(-22,-70)): marks['piles'].append([x,G_(x,z),z])
# ================= lamps, benches
def lam(x,z,y,k=1.05,post=0):
    if post: g.box('rough',x,y-.3,z,1.,1.2,1.,'#f2e2c6',skip='u',sub=1);g.box('stone',x,y+.9,z,1.2,.16,1.2,CO);y+=1.06;B(x,z,.5,.5,0,y-3,y)
    C(lantern(g,x,y,z,k))
for z,s in((47,1),(33.6,1),(17.6,-1),(9.6,1),(-1.4,-1),(-2.4,1),(-21,-1),(-31,1),(-41,-1),(-52,1)): x=C0(z)+s*(WP+.75);lam(x,z,float(Hz(z)))
for x,z in((29.6,24.6),(41.6,13.4),(62,8.2),(82,7.6),(97.4,-14),(92,-39)): lam(x,z,YF)
for x,z in((cq-8.4,-60.6),(cq+8.4,-60.6),(cq-6,-77.2),(cq+7.4,-77.),(36,-68.6),(-25,-63)): lam(x,z,YQ)
for x,z,ry in((C0(42)+WP+1.,42,-pi/2),(C0(52)+WP+1.,51,-pi/2),(C0(6)-WP-1.,5,pi/2),(C0(-28)-WP-1.,-28,pi/2),(C0(-44)+WP+1.,-46,-pi/2)): bench(g,x,float(Hz(z)),z,ry);B(x,z,.4,.9)
for a in(.25,.75,1.25,1.75): x,z=cq+7.6*cos(a*pi),-66+6.1*sin(a*pi);bench(g,x,YQ,z,pi/2-a*pi+pi);C((x,z,.8,YQ-1,YQ+1))
for x,z in((52,11.),(36,20.6),(77,9.4)): bench(g,x,YF,z,pi);B(x,z,.9,.4,0,YF-1,YF+1)
def picnic(x,z,ry):
    with g.push(x,YF,z,ry): g.box('wood',0,.72,0,2.,.07,.85,'#c08a50',sub=1);[g.box('wood',0,.42,s*.78,2.,.06,.30,'#c08a50',sub=1) for s in(-1,1)];[g.bar('wood',(a*.75,0,-.85*s),(a*.75,.72,.2*s),.09,.09,'#9a6c3c') for a in(-1,1) for s in(-1,1)];[g.box('wood',a*.75,.36,0,.09,.09,1.8,'#9a6c3c',sub=9) for a in(-1,1)]
    C((x,z,1.1,YF-1,YF+.9))
for x,z,ry in((64,44,.3),(76,42,-.4),(90,28,.9),(52,36,1.2)): picnic(x,z,ry)
gate(0,65.6,0,24,pi,2);marks['gates']=[[0,0,63.1,'Stadium Heights','heights']]
# ================= far houses of the college, and the tower of the dojo on its hill
def farhouse(x,z,L_,D,ry,fl_=2,y=None):
    y=float(hh(x,z))-.6 if y is None else y;h=fl_*4.+.6
    with g.push(x,y,z,ry):
        for k,(l,d) in enumerate(((L_,D),(D,L_),(L_,D),(D,L_))):
            with g.push(0,0,0,k*pi/2): n=max(1,round(l/4));g.quad('cwing',(-l/2,0,d/2),(l/2,0,d/2),(l/2,h,d/2),(-l/2,h,d/2),'#ffffff',uv=(0,0,n/2,fl_/2),sub=6);k%2 and g.tri('brick',(-l/2,h,d/2),(l/2,h,d/2),(0,h+l/2,d/2),BK)
        for s in(1,-1):
            with g.push(0,0,0,0 if s>0 else pi): g.quad('slate',(-L_/2-.3,h-.3,D/2+.4),(L_/2+.3,h-.3,D/2+.4),(L_/2+.3,h+D/2,0),(-L_/2-.3,h+D/2,0),SL,sub=6)
        [g.box('brick',s*L_*.3,h+D*.2,0,1.2,D*.3+2,.9,BK,sub=9) for s in(-1,1)]
for q in((78,-86,26,12,-.5),(104,-74,24,12,-1.1),(-62,-44,24,12,pi/2-.2),(-62,-6,22,12,pi/2),(-58,34,24,12,pi/2+.1),(124,-34,24,12,-pi/2),(126,10,26,12,-pi/2-.1),(44,-112,30,13,0),(-30,-116,28,13,.2),(6,-122,30,13,-.1,3),(120,50,22,12,-pi/2-.3)): farhouse(*q)
def pagoda(x,z,k):
    y=float(hh(x,z))-3
    with g.push(x,y,z,.3,k):
        for i in range(5):
            w=5.6-i*.8;yy=i*4.2+2
            for j in range(4):
                with g.push(0,yy,0,j*pi/2): g.quad('plain',(-w/2,0,w/2),(w/2,0,w/2),(w/2,2.6,w/2),(-w/2,2.6,w/2),'#a8442c',sub=9);a=w/2+1.7;b=w/2-.5;g.quad('plain',(-a,2.4,a),(a,2.4,a),(b,4.2,b),(-b,4.2,b),'#3c4a58',sub=9);g.quad('plain',(a,2.4,a),(-a,2.4,a),(-b,2.6,b),(b,2.6,b),'#7a3020',sub=9)
        g.lathe('plain',0,23,0,[(.5,0),(.3,2),(.001,6)],6,'#c8a040')
pagoda(170,-560,3.0)
SUNRECT=(-38.,106.,-84.,67.,12)
def top(x,z):
    y=np.where(x<XE,np.where(z>-58,Hz(z),YQ),np.where(z<-57.5,YQ,YF));return np.where((x>XF1)|(x<XW)|((x>46)&(z<-48)),hh(x,z),y)
# the bell in the tower is made in the game
print('woods',cnt_)
