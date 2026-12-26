# Pictures for the city: from the free library, from the drawings of this city, and painted here.
import numpy as np, cairocffi as cairo, cv2, math, random
from math import sin,cos,pi
A='/home/claude/city/pub/'; P='/home/claude/cityplan/pics/'; O='/home/claude/world/public/t/'
import os; os.makedirs(O,exist_ok=True)
def rd(f): return cv2.imread(f,cv2.IMREAD_COLOR)
def wr(n,im,q=84): cv2.imwrite(O+n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
def norm(h,s): gx=cv2.Sobel(np.pad(h,8,mode='wrap'),cv2.CV_32F,1,0,ksize=3)[8:-8,8:-8]*s;gy=cv2.Sobel(np.pad(h,8,mode='wrap'),cv2.CV_32F,0,1,ksize=3)[8:-8,8:-8]*s; z=np.ones_like(h);l=np.sqrt(gx*gx+gy*gy+1); return (np.dstack([z/l,gy/l,-gx/l])*127.5+127.5).clip(0,255).astype(np.uint8)
rng=np.random.default_rng(5)
def noise(n,cells,seed=0):  # tiling soft noise
    g=np.random.default_rng(seed).random((cells,cells),dtype=np.float32); b=np.tile(g,(3,3)); return cv2.resize(b,(n*3,n*3),interpolation=cv2.INTER_CUBIC)[n:2*n,n:2*n]
for a,b in dict(stone='ashlar',rough='rough',brick='brick',plaster='plaster',cobble='walk',pave='walk',slabs='slabs',clay='clay',wood='plank',sand='sandy').items():
    if a in('pave','cobble'): continue
    im=rd(A+b+'.webp'); wr(a,im,80); nn=rd(A+b+'_n.webp'); wr(a+'_n',nn,80)
# ---- roof tiles: rows of round clay tiles that overlap
n=768;R,Cn=6,8; yy,xx=np.mgrid[0:n,0:n].astype(np.float32)/n; u=xx*Cn; col=np.floor(u); fx=u-col; v=yy*R; row=np.floor(v); fy=v-row
top=np.sqrt(np.clip(1-((fx-.5)/.36)**2,0,1)); gut=.18*(1-np.clip(np.abs(((fx+.5)%1)-.5)/.2,0,1)); h=np.maximum(top,gut)*.75+fy*.30; edge=np.exp(-((1-fy)/.03)**2)
idc=((row*31+col*17)%97).astype(int); base=np.array([[86,120,205],[70,104,190],[98,140,214],[60,92,176],[110,150,216]],np.float32); pick=np.random.default_rng(3).integers(0,5,97); c=base[pick[idc]]
lum=(.50+.50*np.maximum(top,gut*1.3))*(1-.28*edge)*(1-.35*np.exp(-(fy/.10)**2))*(.90+.20*noise(n,24,2))*(.92+.16*noise(n,90,4)); wr('roof',(c*lum[...,None]).clip(0,255).astype(np.uint8)); wr('roof_n',norm(h.astype(np.float32),2.2))
# ---- woods seen from above, grass, copper
def blobs(n,cnt,r0,r1,cols,seed):
    r=np.random.default_rng(seed); im=np.zeros((n,n,3),np.float32)+np.array(cols[0])*.35; H=np.zeros((n,n),np.float32)
    for i in range(cnt):
        x,y,q=r.integers(0,n),r.integers(0,n),r.uniform(r0,r1); c=np.array(cols[r.integers(0,len(cols))])*r.uniform(.8,1.15); R=int(q)+1; gy,gx=np.mgrid[-R:R+1,-R:R+1]; d=np.hypot(gx,gy)/q; m=d<1; k=np.sqrt(np.clip(1-d*d,0,1)); lt=(.42+.62*k-.30*(gx+gy)/q*.7).clip(.2,1.4); Y=(y+gy)%n;X=(x+gx)%n; im[Y[m],X[m]]=(c*lt[...,None])[m]; H[Y[m],X[m]]=k[m]*q/r1
    return im.clip(0,255).astype(np.uint8),H
f,H=blobs(768,2600,16,38,[(48,96,62),(40,112,74),(56,128,92),(36,86,52),(60,140,112)],1); f2,_=blobs(768,9000,3,8,[(48,96,62),(40,112,74),(56,128,92),(36,86,52),(60,140,112)],2); wr('forest',cv2.addWeighted(f,.72,f2,.28,0)); wr('forest_n',norm(H,1.6))
n=768; rs=np.random.default_rng(17); im=np.zeros((n,n,3),np.float32)+np.array([92,104,112]); hg=np.zeros((n,n),np.float32); rows=14; pal=np.array([[150,166,178],[160,172,180],[138,154,170],[168,180,188],[150,160,166],[140,150,156],[172,190,204],[128,142,154]],np.float32)
for i in range(rows):
    y0,y1=int(i*n/rows),int((i+1)*n/rows); xs=[0]; 
    while xs[-1]<n-60: xs.append(xs[-1]+int(rs.uniform(60,104)))
    xs=np.array(xs[:-1]+[n]) if n-xs[-1]<44 else np.array(xs+[n]); of=int(rs.uniform(0,n))
    for a,b in zip(xs,xs[1:]):
        w,h=b-a,y1-y0; yy,xx=np.mgrid[0:h,0:w].astype(np.float32); g0=2.6; dx=np.minimum(xx,w-1-xx)-g0; dy=np.minimum(yy,h-1-yy)-g0; rr=7.; q=np.where((dx<rr)&(dy<rr),rr-np.hypot(np.clip(rr-dx,0,None),np.clip(rr-dy,0,None)),np.minimum(dx,dy)); k=np.clip(q/5.,0,1); k=k*k*(3-2*k); c=pal[rs.integers(0,8)]*rs.uniform(.90,1.08); X=(np.arange(a,b)+of)%n
        im[np.ix_(range(y0,y1),X)]=im[np.ix_(range(y0,y1),X)]*(1-k[...,None])+c*k[...,None]; hg[np.ix_(range(y0,y1),X)]=k*.8+rs.uniform(-.06,.06)
sp=np.random.default_rng(2).normal(0,1,(n,n)).astype(np.float32); sp=cv2.GaussianBlur(sp,(0,0),1.1)*1.6; im*=(1+.045*sp+.16*(noise(n,9,31)-.5)+.12*(noise(n,37,32)-.5))[...,None]; wr('cobble',im.clip(0,255).astype(np.uint8),86); wr('cobble_n',norm((hg+sp*.02).astype(np.float32),2.0))
n=512; g=np.zeros((n,n,3),np.float32)+np.array([52,124,92]); t=noise(n,7,8)*.5+noise(n,40,9)*.5; g*=(.72+.55*t)[...,None]; r=np.random.default_rng(4)
for i in range(16000):
    x,y=r.integers(0,n,2);L=r.integers(3,9);c=np.array([40,130,92])*r.uniform(.6,1.5)
    for k in range(L): g[(y-k)%n,(x+int(k*r.uniform(-.4,.4)))%n]=g[(y-k)%n,(x)%n]*.4+c*.6
wr('grass',g.clip(0,255).astype(np.uint8)); wr('grass_n',norm(cv2.cvtColor(g.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)/255,1.2))
n=512; xx=np.mgrid[0:n,0:n][1]/n; s=np.exp(-(((xx*4)%1-.5)/.05)**2); k=(.82+.3*noise(n,9,12)); wr('copper',(np.array([84,128,214])*(k*(1+.18*s))[...,None]).clip(0,255).astype(np.uint8)); wr('copper_n',norm(s.astype(np.float32),2))
# ---- pieces out of the pictures of this city
f=rd(P+'c-shop-f.png'); T=rd(P+'c-tower-f.png')
def cut(im,q,w,h):  # q: corners tl tr br bl
    M=cv2.getPerspectiveTransform(np.float32(q),np.float32([[0,0],[w,0],[w,h],[0,h]])); big=cv2.warpPerspective(im,M,(w*2,h*2),flags=cv2.INTER_CUBIC) if 0 else cv2.warpPerspective(im,M,(w,h),flags=cv2.INTER_CUBIC); return cv2.addWeighted(big,1.35,cv2.GaussianBlur(big,(0,0),2),-.35,0)
w=cut(f,[(533,573),(661,573),(661,684),(533,684)],512,444); # window without its railing: upper part
w2=cut(f,[(281,592),(353,602),(353,735),(281,735)],512,768); wr('window',cut(f,[(279,592),(354,592),(354,736),(279,736)],512,1024),86)
wr('winB',cut(f,[(533,572),(661,572),(661,738),(533,738)],640,830),86)
wr('shutter',cut(f,[(476,328),(524,340),(524,482),(476,490)],256,768),86); wr('door',cut(f,[(862,908),(942,908),(942,1184),(862,1188)],384,1200),86)
wr('shopA',cut(f,[(238,906),(822,906),(822,1110),(238,1108)],1536,560),86)
wr('clock',cut(T,[(506,446),(675,446),(675,630),(506,630)],512,512),86); wr('inside',rd(A+'inside.webp'),82)
# houses far away: a wall with windows, white, painted later
n=512; w=np.full((n,n,3),236,np.uint8)
for i in range(4):
    for j in range(4):
        x,y=i*128+40,j*128+30; cv2.rectangle(w,(x-7,y-7),(x+55,y+78),(214,222,228),-1);cv2.rectangle(w,(x,y),(x+48,y+70),(74,62,52),-1);cv2.rectangle(w,(x+3,y+3),(x+21,y+67),(110,98,84),-1);cv2.rectangle(w,(x+27,y+3),(x+45,y+67),(110,98,84),-1);cv2.rectangle(w,(x-22,y-2),(x-8,y+72),(90,116,84),-1);cv2.rectangle(w,(x+56,y-2),(x+70,y+72),(90,116,84),-1)
wr('wing',w)
# ---- leaves and flowers with clear background: 16 pictures of 256
N=1024;su=cairo.ImageSurface(cairo.FORMAT_ARGB32,N,N);c=cairo.Context(su); rr=random.Random(7)
def leaf(x,y,l,a,col,k=.45):
    c.save();c.translate(x,y);c.rotate(a);c.move_to(0,0);c.curve_to(l*.25,-l*k,l*.75,-l*k,l,0);c.curve_to(l*.75,l*k,l*.25,l*k,0,0);c.set_source_rgb(*[min(1,max(0,q)) for q in col]);c.fill_preserve();c.set_source_rgba(0,0,0,.10);c.set_line_width(.8);c.stroke();c.move_to(l*.05,0);c.line_to(l*.92,0);c.set_source_rgba(1,1,.8,.20);c.set_line_width(1);c.stroke();c.restore()
def maple(x,y,l,a,col):
    c.save();c.translate(x,y);c.rotate(a);pts=[(0,.5),(.35,.35),(.5,.42),(.45,.1),(.62,-.12),(.36,-.16),(.3,-.42),(.12,-.28),(0,-.62)];c.move_to(0,.5*l)
    for p in pts[1:]:c.line_to(p[0]*l,p[1]*l)
    for p in pts[-2::-1]:c.line_to(-p[0]*l,p[1]*l)
    c.close_path();c.set_line_join(cairo.LINE_JOIN_ROUND);c.set_source_rgb(*[min(1,max(0,q)) for q in col]);c.set_line_width(2);c.stroke_preserve();c.fill()
    for q in((0,-.6),(.5,-.1),(-.5,-.1)): c.move_to(0,.45*l);c.line_to(q[0]*l*.9,q[1]*l*.9)
    c.set_source_rgba(1,1,.7,.28);c.set_line_width(1);c.stroke();c.restore()
def petal(x,y,l,col,n=5):
    a0=rr.random()*6
    for i in range(n):
        a=a0+i*2*pi/n;c.save();c.translate(x+cos(a)*l*.45,y+sin(a)*l*.45);c.rotate(a);c.scale(1,.75);c.arc(0,0,l*.5,0,2*pi);k=rr.uniform(.80,1.1);c.restore();c.set_source_rgb(*[min(1,q*k) for q in col]);c.fill()
    c.arc(x,y,l*.16,0,2*pi);c.set_source_rgb(1,.92,.6);c.fill()
def tile(i,fn):
    c.save();c.rectangle(i%4*256,i//4*256,256,256);c.clip();c.translate(i%4*256+128,i//4*256+128);fn();c.restore()
def disc(R=112): a=rr.random()*2*pi;q=math.sqrt(rr.random())*R;return cos(a)*q,sin(a)*q
G=lambda a,b,cc:[a+(b-a)*rr.random() for a,b in cc]
def tree(cc,kind,n=120,l=(34,58),R=100):
    def f():
        for i in range(n):
            x,y=disc(R);k=.55+.45*i/n;col=[q*k for q in G(0,0,cc)];(maple if kind else leaf)(x,y,rr.uniform(*l),rr.random()*6.3,col)
    return f
def flow(gc,fc,ng=80,nf=70,l=17,R=108,pn=5,dn=0):
    def f():
        for i in range(ng): x,y=disc(R);k=.5+.5*i/ng;leaf(x,y,rr.uniform(20,36),rr.random()*6.3,[q*k for q in G(0,0,gc)])
        for i in range(nf): x,y=disc(R*.96);k=.66+.34*i/nf;petal(x,y,rr.uniform(.8,1.2)*l,[q*k for q in fc[rr.randrange(len(fc))]],pn)
    return f
g1=[(.30,.52),(.50,.70),(.10,.20)];g2=[(.16,.34),(.36,.56),(.12,.22)];g3=[(.10,.20),(.27,.40),(.12,.20)]
tile(0,tree(g1,1,330,(15,27),106));tile(1,tree(g1,1,260,(18,31),104));tile(2,tree(g2,0,330,(16,28),106));tile(3,tree(g3,0,320,(16,34),108))
mag=[(.84,.16,.70),(.92,.28,.78),(.72,.10,.60)];tile(4,flow(g2,mag,50,120,19));tile(5,flow(g2,mag,110,40,18));tile(6,flow(g2,[(.90,.10,.08),(.98,.22,.14)],70,60,21));tile(7,flow(g2,[(1,.98,.92),(.96,.94,.84)],80,60,17))
tile(8,flow(g2,[(.62,.48,.86),(.72,.60,.94),(.50,.40,.80)],50,110,15));tile(9,flow(g2,[(.98,.80,.22),(1,.62,.2)],80,50,17));tile(10,tree([(.22,.42),(.44,.66),(.10,.20)],0,300,(16,29),106));tile(11,tree([(.62,.90),(.30,.52),(.08,.16)],1,300,(16,28),106))
def grassy():
    for i in range(110): x=rr.uniform(-105,105);l=rr.uniform(70,190);c.move_to(x-4,120);c.curve_to(x,120-l*.5,x+rr.uniform(-20,20),120-l*.8,x+rr.uniform(-45,45),120-l);c.line_to(x+4,120);c.set_source_rgb(*G(0,0,g1));c.fill()
tile(12,grassy)
def bam():
    for i in range(26):
        x,y=disc(70);a0=rr.uniform(-.5,.5)+pi/2
        for k in range(rr.randrange(4,8)): a=a0+rr.uniform(-1.1,1.1);cc=rr.uniform(.55,1.1);leaf(x+rr.uniform(-8,8),y-20+k*7,rr.uniform(48,78),a,(.42*cc,.66*cc,.16*cc),.13)
tile(13,bam);tile(14,flow(g2,[(1,.62,.76),(1,.76,.85)],50,120,18));tile(15,tree([(.62,.86),(.10,.22),(.08,.16)],1,320,(15,26),106))
a=np.frombuffer(su.get_data(),np.uint8).reshape(N,N,4).astype(np.float32).copy(); al=a[...,3:]/255; rgb=np.where(al>0,a[...,:3]/np.maximum(al,1e-3),0)
for y in range(4):
    for x in range(4): # colour runs out under the edge
        s=np.s_[y*256:y*256+256,x*256:x*256+256]; q=rgb[s];m=(al[s]>.5).astype(np.float32);b=q*m;w=m
        for k in(3,7,15,31,63): bb=cv2.blur(b,(k,k));ww=cv2.blur(w,(k,k));ww=ww if ww.ndim==3 else ww[...,None];f0=(w<.5)&(ww>1e-3);b=np.where(f0,bb/np.maximum(ww,1e-4),b);w=np.maximum(w,(ww>1e-3).astype(np.float32))
        rgb[s]=b
cv2.imwrite(O+'leaf.webp',np.dstack([rgb.clip(0,255),al*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
sk=rd(A+'sky_day.webp');wr('sky',sk,86)
