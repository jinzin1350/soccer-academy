# Pictures for Blue Bay: pool tiles, the blue ribbed roof, palm leaves
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
import random; rs=np.random.default_rng(6); blur=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
n=768;m=16;t=rs.random((m,m,1));base=np.array([236,232,214],np.float32)*(.90+.12*t)+np.array([10,0,-14],np.float32)*rs.random((m,m,1));im=cv2.resize(base.astype(np.float32),(n,n),interpolation=cv2.INTER_NEAREST);s=n//m;g=np.zeros((n,n),np.float32)
for i in range(m+1): p=i*s;cv2.line(g,(p,0),(p,n),1.,4);cv2.line(g,(0,p),(n,p),1.,4)
g=blur(g,1.)[...,None];im=im*(1-g*.55)+np.array([196,186,170],np.float32)*g*.55;wr('ptile',(im*(.97+.05*noise(n,20,3))[...,None]).clip(0,255).astype(np.uint8));wr('ptile_n',norm(1-g[...,0],2.2))
n=512;x=np.mgrid[0:n,0:n][1].astype(np.float32);h=sum(np.exp(-((x-c)/7)**2) for c in(64,192,320,448));f=np.array([196,120,34],np.float32)*(.88+.18*noise(n,8,21)+.08*noise(n,60,22))[...,None]*(1+.4*h-.32*np.roll(h,12,1))[...,None];wr('bmetal',f.clip(0,255).astype(np.uint8));wr('bmetal_n',norm(h.astype(np.float32),7))
# the leaves: as in the other parts, but with a palm leaf (13) and an agave (15), a hanging one (12)
L=cv2.imread(O+'leaf.webp',cv2.IMREAD_UNCHANGED).copy();N=1024;su=cairo.ImageSurface(cairo.FORMAT_ARGB32,N,N);c=cairo.Context(su);rr=random.Random(3)
def tile(i,fn): c.save();c.rectangle(i%4*256,i//4*256,256,256);c.clip();c.translate(i%4*256+128,i//4*256+128);fn();c.restore()
def palm():
    c.set_line_cap(cairo.LINE_CAP_ROUND)
    for i in range(74):
        t=i/73;y=122-t*246;w=(.30+.70*math.sin(min(1,t*1.25+.12)*pi)**.7)*104
        w*=1 if t<.72 else max(.12,1-((t-.72)/.30)**1.6)
        for s_ in(-1,1):
            v=rr.uniform(.62,1.12);col=[(.30*v,.50*v,.12*v),(.42*v,.60*v,.17*v),(.20*v,.40*v,.12*v)][rr.randrange(3)];dy=-26-36*t+rr.uniform(-6,6);c.move_to(0,y+3);c.curve_to(s_*w*.35,y+dy*.55-4,s_*w*.75,y+dy*.8,s_*w,y+dy+18);c.curve_to(s_*w*.7,y+dy*.6+8,s_*w*.3,y+dy*.3+8,0,y-3);c.close_path();c.set_source_rgb(*col);c.fill()
    c.set_line_width(5);c.set_source_rgb(.55,.58,.24);c.move_to(0,126);c.line_to(0,-116);c.stroke()
tile(13,palm)
def agave():
    for i in range(30): a=-pi/2+rr.uniform(-1.35,1.35);l=rr.uniform(96,160)*(1-.25*abs(a+pi/2));k=rr.uniform(.6,1.1);X,Y=math.cos(a)*l,118+math.sin(a)*l*1.2;nx,ny=-math.sin(a)*11,math.cos(a)*11;c.move_to(nx,118+ny);c.curve_to(X*.5+nx,118+(Y-118)*.55+ny,X*.8,118+(Y-118)*.9,X,Y+18);c.curve_to(X*.7-nx*.5,118+(Y-118)*.7-ny,X*.4-nx,118+(Y-118)*.4-ny,-nx,118-ny);c.close_path();c.set_source_rgb(.26*k,.50*k,.22*k);c.fill_preserve();c.set_source_rgb(.5*k,.68*k,.30*k);c.set_line_width(1.6);c.stroke()
tile(15,agave)
a=np.frombuffer(su.get_data(),np.uint8).reshape(N,N,4).astype(np.float32).copy();al=a[...,3:]/255;rgb=np.where(al>0,a[...,:3]/np.maximum(al,1e-3),0)
for i in(13,15):
    x,y=i%4,i//4;s=np.s_[y*256:y*256+256,x*256:x*256+256];q=rgb[s];mm=(al[s]>.5).astype(np.float32);b=q*mm;w=mm
    for k in(3,7,15,31,63): bb=cv2.blur(b,(k,k));ww=cv2.blur(w,(k,k));ww=ww if ww.ndim==3 else ww[...,None];f0=(w<.5)&(ww>1e-3);b=np.where(f0,bb/np.maximum(ww,1e-4),b);w=np.maximum(w,(ww>1e-3).astype(np.float32))
    L[s]=np.dstack([b.clip(0,255),al[s]*255]).astype(np.uint8)
cv2.imwrite(O+'leaf-bay.webp',L,[cv2.IMWRITE_WEBP_QUALITY,88])
S=np.zeros((500,1500,3),np.uint8);S[:496,:496]=cv2.resize(rd(O+'ptile.webp'),(496,496));S[:496,500:996]=cv2.resize(rd(O+'bmetal.webp'),(496,496));A=L[512:1024,:512][...,3:]/255.;S[:496,1000:1496]=cv2.resize((L[768:1024,256:512][...,:3]*(L[768:1024,256:512][...,3:]/255.)+150*(1-L[768:1024,256:512][...,3:]/255.)).astype(np.uint8),(496,496));cv2.imwrite('/tmp/tx.jpg',S)
