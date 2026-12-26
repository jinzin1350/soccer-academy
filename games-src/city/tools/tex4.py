# Pictures for Hoop Town: factory windows, painted steel, old concrete, court wood, the dark blue roof, seats
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
rs=np.random.default_rng(4)
def blur(a,s): return cv2.GaussianBlur(a,(0,0),s)
# a factory window with warm light behind: 4 x 6 panes
W,H=640,896; y,x=np.mgrid[0:H,0:W].astype(np.float32); im=np.zeros((H,W,3),np.float32)+np.array([20,30,38],np.float32)
glow=np.exp(-(((x-W*.42)/(W*.55))**2+((y-H*.36)/(H*.42))**2))*.95+np.exp(-(((x-W*.8)/(W*.3))**2+((y-H*.7)/(H*.25))**2))*.35; im+=glow[...,None]*np.array([30,120,205],np.float32)
for cx,cy,rr in((W*.36,H*.27,26),(W*.72,H*.33,20),(W*.55,H*.62,16)): im+=np.exp(-((x-cx)**2+(y-cy)**2)/(rr*rr*2))[...,None]*np.array([120,190,255],np.float32)
for i in range(9): bx=rs.integers(0,W-90);by=rs.integers(int(H*.5),H-60);cv2.rectangle(im,(int(bx),int(by)),(int(bx+rs.integers(40,160)),H),tuple(float(v) for v in np.array([14,40,66])*rs.uniform(.5,1.3)),-1)
im=blur(im,7); r0=np.clip((y*.7-x+W*.15)/90,0,1)*np.clip((x-y*.7+W*.18)/90,0,1); im+=r0[...,None]*np.array([44,36,28],np.float32)
for i in range(4):
    for j in range(6): k=rs.uniform(.72,1.18); im[j*H//6:(j+1)*H//6,i*W//4:(i+1)*W//4]*=k
m=np.zeros((H,W),np.float32)
for i in range(5): X=i*W//4; w=20 if i in(0,4) else(14 if i==2 else 8); cv2.rectangle(m,(X-w//2 if 0<i<4 else(0 if i==0 else W-w),0),(X+w//2 if 0<i<4 else(w if i==0 else W),H),1.,-1)
for j in range(7): Y=j*H//6; w=20 if j in(0,6) else(15 if j==2 else 8); cv2.rectangle(m,(0,Y-w//2 if 0<j<6 else(0 if j==0 else H-w)),(W,Y+w//2 if 0<j<6 else(w if j==0 else H)),1.,-1)
sh=np.roll(np.roll(m,5,0),5,1);im*=(1-.45*np.clip(sh-m,0,1))[...,None];m=m[...,None];im=im*(1-m)+np.array([44,38,34],np.float32)*m;im=im*(.94+.12*rs.random((H,W,1),np.float32));wr('lwin',im.clip(0,255).astype(np.uint8),86)
# painted steel with rows of rivets, one plate is 2.4 m
n=512;h=np.zeros((n,n),np.float32);b=np.zeros((n,n),np.float32)
for i in range(16):
    for j in(26,486):
        for a,c in((i*32+16,j),(j,i*32+16)): cv2.circle(h,(a,c),7,1.,-1,cv2.LINE_AA)
for a in(50,462): cv2.line(h,(a,40),(a,472),.35,3,cv2.LINE_AA);cv2.line(h,(40,a),(472,a),.35,3,cv2.LINE_AA)
h=blur(h,1.6);f=np.array([88,72,62],np.float32)*(.84+.24*noise(n,6,3)+.12*noise(n,40,4))[...,None];ru=np.clip((noise(n,14,8)*.6+noise(n,60,9)*.4+blur(h,6)*.35-.70)/.08,0,1)[...,None]*.7;f=f*(1-ru)+np.array([44,72,128],np.float32)*ru*(.7+.5*noise(n,80,2))[...,None];f*=(1+.35*h-.25*np.roll(h,4,0))[...,None];wr('steel',f.clip(0,255).astype(np.uint8));wr('steel_n',norm(h+.05*noise(n,60,1),5))
# old concrete with water marks
f=np.array([176,196,208],np.float32)*(.80+.22*noise(n,5,11)+.14*noise(n,30,12)+.10*noise(n,120,13))[...,None];st=noise(n,40,15)[0][None,:]*(.5+.5*noise(n,4,16));f*=(1-.34*np.clip(st-.35,0,1)*1.6)[...,None];hh=noise(n,90,17)*.4+noise(n,24,18)*.4
for a in(0,170,341): cv2.line(f,(0,a),(n,a),(96,110,120),2,cv2.LINE_AA)
for _ in range(120): p=tuple(int(v) for v in rs.integers(0,n,2));q=int(rs.integers(1,4));cv2.circle(f,p,q,(84,96,104),-1,cv2.LINE_AA);cv2.circle(hh,p,q,0.,-1)
wr('conc',f.clip(0,255).astype(np.uint8));wr('conc_n',norm(blur(hh.astype(np.float32),1.2),.8))
# the floor of a sports hall, planks run along u, 4 m
n=768;f=np.zeros((n,n,3),np.float32);rows=32
for j in range(rows):
    o=int(rs.integers(0,n));L=n//3
    for k in range(3): c=np.array([98,164,222],np.float32)*rs.uniform(.86,1.08)*np.array([rs.uniform(.92,1.05),1,1]);xs=(np.arange(L)+o+k*L)%n;f[j*n//rows:(j+1)*n//rows][:,xs]=c;f[j*n//rows:(j+1)*n//rows,(o+k*L)%n]*=.72
    f[j*n//rows]*=.80
gr=cv2.resize(rs.random((n,24),dtype=np.float32),(n,n),interpolation=cv2.INTER_CUBIC);f*=(.93+.14*gr)[...,None];wr('hwood',f.clip(0,255).astype(np.uint8));wr('hwood_n',norm(gr*.15,1.))
# dark blue metal sheets with standing seams, 2.4 m
n=512;x=np.mgrid[0:n,0:n][1].astype(np.float32);h=sum(np.exp(-((x-c)/7)**2) for c in(64,192,320,448));f=np.array([98,66,44],np.float32)*(.86+.2*noise(n,8,21)+.08*noise(n,60,22))[...,None]*(1+.5*h-.35*np.roll(h,12,1))[...,None];wr('seam',f.clip(0,255).astype(np.uint8));wr('seam_n',norm(h.astype(np.float32),7))
# seats, blue with orange ones
n=512;s,c=canvas(n,n);c.set_source_rgb(*hexx('#70757c'));c.paint();r=np.random.default_rng(3)
for j in range(4):
    for i in range(5):
        X,Y=i*n/5+8,j*n/4+14;w,q=n/5-16,n/4-22;c.rectangle(X,Y,w,q);k=(.95,.42,.10) if (i+j*2)%7==0 else(.12,.24,.48);G=cairo.LinearGradient(0,Y,0,Y+q);[G.add_color_stop_rgb(t,*[v*a for v in k]) for t,a in((0,1.1),(.55,.8),(.6,.45),(1,.95))];c.set_source(G);c.fill()
wr('seatb',arr(s))
# big soft arcs, for the wall and for the floor under the railway
C=['#e8662a','#17375f','#1f8a86','#ecd9b4','#24508c']
W,H=1536,768;s,c=canvas(W,H);c.set_source_rgb(*hexx('#a4452c'));c.paint()
def ring(cx,cy,r1,r0,col,sy=1.):
    c.save();c.translate(cx,cy);c.scale(1,sy);c.new_path();c.arc(0,0,r1,0,2*pi);c.new_sub_path();c.arc_negative(0,0,r0,2*pi,0);c.restore();c.set_source_rgb(*hexx(col));c.fill()
im0=cv2.resize(rd(O+'brick.webp'),(384,384));bg=np.tile(im0,(2,4,1))[:H,:W];c.paint()
mask=np.zeros((H,W),np.uint8)
ring(1420,H+40,760,560,C[3]);ring(1420,H+40,560,390,C[2]);ring(1420,H+40,390,0,C[1]);ring(300,H+120,620,430,C[0]);ring(300,H+120,430,300,C[3]);ring(300,H+120,300,0,C[2]);ring(880,H+210,520,360,C[1]);ring(880,H+210,360,0,C[0])
a=arr(s).astype(np.float32);bgm=np.all(np.abs(a-np.array(hexx('#a4452c'))[::-1]*255)<3,axis=2)[...,None];gb=cv2.cvtColor(bg,cv2.COLOR_BGR2GRAY).astype(np.float32);a=a*(.80+.34*(gb/gb.mean()-.55))[...,None];a=np.where(bgm,bg.astype(np.float32)*np.array([.62,.72,.98]),a);wr('hmural',a.clip(0,255).astype(np.uint8),86)
# the floor: 12.4 x 8.7 m, the basket is on the left
W,H=1536,1078;k=W/12.4;s,c=canvas(W,H);c.set_source_rgb(*hexx('#1c3c68'));c.paint()
ring(W*1.02,H*.10,9.2*k,7.9*k,C[3]);ring(W*.98,H*1.12,5.4*k,3.4*k,C[0]);ring(W*1.02,-H*.12,4.9*k,2.7*k,C[2]);ring(W*.98,H*1.12,3.4*k,2.5*k,C[1]);ring(-.2*k,H*1.15,3.6*k,2.6*k,C[2]);ring(-.2*k,H*1.15,2.6*k,2.0*k,C[3]);ring(0,-H*.16,2.9*k,2.1*k,C[0])
cy=H/2;c.arc(1.0*k,cy,5.9*k,0,2*pi);c.set_source_rgba(*hexx('#1c3c68'),.93);c.fill_preserve();c.set_source_rgb(.97,.96,.92);c.set_line_width(.09*k);c.stroke()
c.rectangle(0,cy-1.75*k,4.4*k,3.5*k);c.set_source_rgb(*hexx('#ec6a26'));c.fill_preserve();c.set_source_rgb(.97,.96,.92);c.stroke();c.arc(4.4*k,cy,1.55*k,-pi/2,pi/2);c.stroke();c.set_dash([.3*k,.24*k]);c.arc(4.4*k,cy,1.55*k,pi/2,3*pi/2);c.stroke();c.set_dash([]);c.rectangle(.05*k,.05*k,W-.1*k,H-.1*k);c.stroke()
wr('hfloor',wear(arr(s),.22,7),86)
S=np.zeros((900,1500,3),np.uint8)
for i,nm in enumerate(['lwin','steel','conc','hwood','seam','seatb','hmural','hfloor']): S[i//3*300:i//3*300+296,i%3*500:i%3*500+496]=cv2.resize(rd(O+nm+'.webp'),(496,296))
cv2.imwrite('/tmp/tx.jpg',S)
