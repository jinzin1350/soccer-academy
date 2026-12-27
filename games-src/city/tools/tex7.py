# Pictures for College Green: blue slates, leaded windows, an oak door, a far wall, autumn leaves
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
import random; rs=np.random.default_rng(7); blur=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
# slates: rows that lap over each other
n=768;R=10;im=np.zeros((n,n,3),np.float32);h=np.zeros((n,n),np.float32);pal=np.array([[112,92,80],[124,104,92],[96,82,74],[132,110,94],[104,90,86],[118,96,90],[92,84,84]],np.float32)
for i in range(R):
    y0,y1=i*n//R,(i+1)*n//R;xs=[0]
    while xs[-1]<n-70: xs.append(xs[-1]+int(rs.uniform(52,84)))
    xs[-1]=n if n-xs[-1]<40 else xs[-1]
    if xs[-1]!=n: xs.append(n)
    of=int(rs.uniform(0,n))
    for a,b in zip(xs,xs[1:]):
        c=pal[rs.integers(0,7)]*rs.uniform(.82,1.16);X=(np.arange(a,b)+of)%n;yy=np.linspace(0,1,y1-y0)[:,None];xx=np.minimum(np.arange(b-a),b-a-1-np.arange(b-a))[None,:];k=np.clip(xx/2.2,0,1)*np.clip((1-yy)*(y1-y0)/4,0,1);hh=(.35+.65*yy)*k+rs.uniform(-.06,.06);h[np.ix_(range(y0,y1),X)]=hh;im[np.ix_(range(y0,y1),X)]=(c*(.62+.38*k*(.7+.4*yy))[...,None]*(1-.45*np.exp(-(yy/.08)**2))[...,None])
im*=(.84+.20*noise(n,18,3)+.14*noise(n,90,4))[...,None];wr('slate',im.clip(0,255).astype(np.uint8));wr('slate_n',norm(blur(h,.8),3.2))
# one leaded light, amber behind
W,H=256,640;y,x=np.mgrid[0:H,0:W].astype(np.float32);im=np.zeros((H,W,3),np.float32);d=30.
u=(x+y*.62)/d;v=(x-y*.62)/d;iu,iv=np.floor(u).astype(int)%64,np.floor(v).astype(int)%64;t=rs.random((64,64))[iu,iv];t2=rs.random((64,64))[iu,iv];gl=.50+.50*np.exp(-(((x-W*.5)/(W*.6))**2+((y-H*.62)/(H*.42))**2));c=np.array([36,132,226],np.float32)*(gl*(.62+.55*t))[...,None]+np.array([10,40,50],np.float32)*(t2>.72)[...,None];c=np.where((t2<.12)[...,None],c*np.array([.9,.72,.62]),c)
e=np.minimum(np.minimum(u%1,1-u%1),np.minimum(v%1,1-v%1));ln=np.clip((.075-e)/.035,0,1);
for yy in(H*.25,H*.5,H*.75): ln=np.maximum(ln,np.clip((5-abs(y-yy))/1.5,0,1))
ln=np.maximum(ln,np.clip((9-np.minimum(np.minimum(x,W-1-x),np.minimum(y,H-1-y)))/2,0,1));c=c*(1-ln[...,None])+np.array([34,32,34],np.float32)*ln[...,None];wr('lead',c.clip(0,255).astype(np.uint8),86)
# two oak leaves of a door with iron straps, the top is cut by the arch
W,H=512,768;y,x=np.mgrid[0:H,0:W].astype(np.float32);w=rd(A+'plank.webp');w=cv2.resize(cv2.rotate(w,cv2.ROTATE_90_CLOCKWISE),(W,H)).astype(np.float32);g=w.mean(2,keepdims=True);c=g/g.mean()*np.array([34,82,150],np.float32)*.9+w*.18
pl=(x%64);c*=(1-.55*np.exp(-(np.minimum(pl,64-pl)/2.2)**2))[...,None];c*=(1-.8*np.exp(-((x-W/2)/3.5)**2))[...,None]
S=np.zeros((H,W),np.float32)
for yy in(230,470,690):
    for s in(-1,1):
        x0=0 if s<0 else W;x1=W/2-64 if s<0 else W/2+64;cv2.line(S,(int(x0),yy),(int(x1),yy),1.,16,cv2.LINE_AA);cv2.ellipse(S,(int(x1),yy-22),(26,22),0,90 if s<0 else 90,(-40 if s<0 else 220),1.,9,cv2.LINE_AA);cv2.ellipse(S,(int(x1),yy+22),(26,22),0,270,(400 if s<0 else 140),1.,9,cv2.LINE_AA)
for s in(-1,1): cv2.circle(S,(int(W/2+s*34),500),15,1.,6,cv2.LINE_AA)
sh=np.roll(np.roll(S,5,0),4,1);c*=(1-.5*np.clip(sh-S,0,1))[...,None];c=c*(1-S[...,None])+np.array([40,36,34],np.float32)*S[...,None]
for yy in(230,470,690):
    for k in range(5): 
        for s in(0,1): cv2.circle(c,(int(20+k*42 if not s else W-20-k*42),yy),4,(92,86,84),-1,cv2.LINE_AA)
wr('cdoor',c.clip(0,255).astype(np.uint8),86)
# a brick wall far away with its stone windows
n=512;b=cv2.resize(rd(O+'brick.webp'),(128,128),interpolation=cv2.INTER_AREA).astype(np.float32);b=np.tile(b,(4,4,1));b=b*.45+b.mean((0,1))*.55;b*=np.array([.72,.86,1.30]);q=b.copy();ST=(168,198,214)
for i in range(2):
    for j in range(2):
        X,Y=i*256+128,j*256
        cv2.rectangle(q,(X-66,Y+210),(X+66,Y+222),ST,-1)
        for k in(-1,0,1):
            cx_=X+k*40
            def P(w,t): pts=[(cx_-w,Y+210),(cx_-w,Y+90)]+[(cx_-w+w*(1-math.cos(a))*1.0,Y+90-t*math.sin(a)) for a in np.linspace(0,pi/2,8)]+[(cx_+w-w*(1-math.cos(a)),Y+90-t*math.sin(a)) for a in np.linspace(pi/2,0,8)]+[(cx_+w,Y+90),(cx_+w,Y+210)];return np.array(pts,np.int32)
            cv2.fillPoly(q,[P(22,44)],ST,cv2.LINE_AA);cv2.fillPoly(q,[P(13,32)],(52,96,136),cv2.LINE_AA);cv2.line(q,(cx_,Y+62),(cx_,Y+210),(40,44,50),2);[cv2.line(q,(cx_-13,Y+z),(cx_+13,Y+z),(40,44,50),2) for z in(110,145,178)]
    
for j in range(2): cv2.rectangle(q,(0,j*256+240),(n,j*256+250),ST,-1)
wr('cwing',q.clip(0,255).astype(np.uint8),84)
# autumn: other colours for the leaves we have, and leaves that lie on the ground
L=cv2.imread(O+'leaf.webp',cv2.IMREAD_UNCHANGED).copy();src=L.copy();T=lambda i:np.s_[i//4*256:i//4*256+256,i%4*256:i%4*256+256]
def col(i,j,f):
    t=src[T(j)].astype(np.float32);hsv=cv2.cvtColor((t[...,:3]/255).astype(np.float32),cv2.COLOR_BGR2HSV);hsv=f(hsv);L[T(i)]=np.dstack([(cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR)*255).clip(0,255),t[...,3]]).astype(np.uint8)
def yel(h): h[...,0]=40+(h[...,0]-25)*.55;h[...,1]=(h[...,1]*.92).clip(0,.92);h[...,2]=(h[...,2]*1.18+.04).clip(0,1);return h
def ora(h): h[...,0]=27+(h[...,0]-22)*.7;h[...,1]=(h[...,1]).clip(0,.93);h[...,2]=(h[...,2]*1.14+.03).clip(0,1);return h
def red(h): h[...,0]=np.maximum(0,np.where(h[...,0]>180,h[...,0]-360,h[...,0])*.6+6);h[...,1]=(h[...,1]*.96).clip(0,.92);h[...,2]=(h[...,2]*1.10+.02).clip(0,1);return h
col(0,11,yel);col(1,11,ora);col(15,15,red)
def patch(seed,cs):   # ivy: some leaves red, some orange, some still green
    def f(h): nz=cv2.resize(np.random.default_rng(seed).random((7,7)).astype(np.float32),(256,256),interpolation=cv2.INTER_CUBIC);h0=h[...,0].copy();a,b,c=cs;h[...,0]=np.where(nz<.40,a+(h0-100)*.12,np.where(nz<.70,b+(h0-100)*.15,c+(h0-100)*.2));h[...,1]=np.where(nz<.7,.86,h[...,1]*.9);h[...,2]=np.where(nz<.7,(h[...,2]*1.75).clip(0,.92),(h[...,2]*1.35).clip(0,1));g_=h[...,0]>60;h[...,1]=np.where(g_,.66,h[...,1]);h[...,2]=np.where(g_,h[...,2]*.78,h[...,2]);h[...,0]%=360;return h
    return f
col(4,2,patch(3,(8,30,86)));col(5,2,patch(5,(28,96,80)))
def bur(h): h[...,0]=(352+(h[...,0]-100)*.12)%360;h[...,1]=.80;h[...,2]=(h[...,2]*1.25).clip(0,.8);return h
col(6,10,bur)
N=1024;su=cairo.ImageSurface(cairo.FORMAT_ARGB32,N,N);c=cairo.Context(su);rr=random.Random(3);ns={};exec(open('/home/claude/world/tools/tex.py').read().split('N=1024;su=')[1].split('def petal')[0].split('\n',1)[1],globals())
def tile(i,fn): c.save();c.rectangle(i%4*256,i//4*256,256,256);c.clip();c.translate(i%4*256+128,i//4*256+128);fn();c.restore()
def lie():
    for i in range(34): a=rr.uniform(0,6.28);q=math.sqrt(rr.random())*108;v=rr.uniform(.72,1.05);cc=[(.93,.56,.10),(.96,.74,.16),(.84,.24,.10),(.72,.40,.14)][rr.randrange(4)];maple(cos(a)*q,sin(a)*q,rr.uniform(15,24),rr.uniform(0,6.28),[k*v for k in cc])
tile(9,lie)
def lav():
    for i in range(34):
        x=rr.uniform(-100,100);l=rr.uniform(110,215);X=x+rr.uniform(-26,26);c.set_line_width(2.4);c.set_source_rgb(.30,.46,.22);c.move_to(x,124);c.line_to(X,124-l);c.stroke()
        for k in range(13): t=k/13;px,py=X+(x-X)*t*.42,124-l+l*t*.42;v=rr.uniform(.7,1.1);[(c.arc(px+s*rr.uniform(1,7),py,rr.uniform(3.4,5.6),0,6.29),c.set_source_rgb(.50*v,.36*v,.80*v),c.fill()) for s in(-1,1)]
    for i in range(60): x=rr.uniform(-105,105);l=rr.uniform(30,90);v=rr.uniform(.6,1.);c.set_line_width(4);c.set_source_rgb(.28*v,.48*v,.18*v);c.move_to(x,126);c.line_to(x+rr.uniform(-16,16),126-l);c.stroke()
tile(13,lav)
a=np.frombuffer(su.get_data(),np.uint8).reshape(N,N,4).astype(np.float32).copy();al=a[...,3:]/255;rgb=np.where(al>0,a[...,:3]/np.maximum(al,1e-3),0)
for i in(9,13):
    s=T(i);q=rgb[s];m=(al[s]>.5).astype(np.float32);b=q*m;w=m
    for k in(3,7,15,31,63): bb=cv2.blur(b,(k,k));ww=cv2.blur(w,(k,k));ww=ww if ww.ndim==3 else ww[...,None];f0=(w<.5)&(ww>1e-3);b=np.where(f0,bb/np.maximum(ww,1e-4),b);w=np.maximum(w,(ww>1e-3).astype(np.float32))
    L[s]=np.dstack([b.clip(0,255),al[s]*255]).astype(np.uint8)
cv2.imwrite(O+'leaf-fall.webp',L,[cv2.IMWRITE_WEBP_QUALITY,88])
A_=L[...,3:]/255.;S=np.vstack([np.hstack([cv2.resize(rd(O+k+'.webp'),(400,400)) for k in('slate','lead','cdoor','cwing')]),cv2.resize((L[...,:3]*A_+170*(1-A_)).astype(np.uint8),(1600,1600))]);cv2.imwrite('/tmp/tx7.jpg',S)
