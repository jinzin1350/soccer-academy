# Pictures for Frost Peak: snow, cliffs, ice, field stone, a paved way under snow, and the branches of firs
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
import random; rs=np.random.default_rng(5); blur=lambda a,s:cv2.GaussianBlur(a,(0,0),s); tb=lambda a,s:blur(np.tile(a,(3,3)),s)[a.shape[0]:2*a.shape[0],a.shape[1]:2*a.shape[1]]
n=768
h=noise(n,5,1)*.5+noise(n,14,2)*.3+noise(n,48,3)*.14+noise(n,160,4)*.06;h=h.astype(np.float32);f=np.array([255,247,238],np.float32)*(.86+.16*h)[...,None];sp=(rs.random((n,n))>.9992).astype(np.float32);sp=tb(sp,.8)*5;f+=sp[...,None]*60;wr('snow',f.clip(0,255).astype(np.uint8),88);wr('snow_n',norm(h,5.))
# cliff: broken blocks, lighter faces, dark cracks
def vor(n,cnt,seed,ax=1.,ay=1.):
    r=np.random.default_rng(seed);p=r.random((cnt,2))*n;q=np.concatenate([p+[dx*n,dy*n] for dx in(-1,0,1) for dy in(-1,0,1)]).astype(np.float32);y,x=np.mgrid[0:n,0:n].astype(np.float32);wx=(noise(n,9,seed+1)-.5)*46;wy=(noise(n,9,seed+2)-.5)*46;x=x+wx;y=y+wy;d1=np.full((n,n),1e9,np.float32);d2=d1.copy();idx=np.zeros((n,n),int)
    for i,(a,b) in enumerate(q):
        d=np.sqrt(((x-a)*ax)**2+((y-b)*ay)**2);m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));idx=np.where(m,i%cnt,idx);d1=np.where(m,d,d1)
    return idx,d2-d1
i1,e1=vor(n,34,7,1.6,.75);i2,e2=vor(n,170,9,1.5,.8);t1=rs.random(34)[i1];t2=rs.random(170)[i2];g1=np.clip(e1/16,0,1);g2=np.clip(e2/8,0,1);y,x=np.mgrid[0:n,0:n]/n
hh=(t1*.55+t2*.28)*(.35+.65*g1)*(.6+.4*g2)+noise(n,60,8)*.12;hh=tb(hh.astype(np.float32),1.4);c=np.array([128,112,104],np.float32)*(.52+.62*hh+.18*noise(n,120,6))[...,None];c*=(.45+.55*g1**.6)[...,None]*(.7+.3*g2)[...,None];sn=np.clip((np.roll(hh,-7,0)-np.roll(hh,7,0)-.13)*5,0,1)*np.clip(noise(n,12,33)*1.8-.45,0,1);sn=tb(sn.astype(np.float32),1.)[...,None];c=c*(1-sn)+np.array([250,240,230])*sn;wr('cliff',c.clip(0,255).astype(np.uint8));wr('cliff_n',norm(hh,7.))
# ice with old skate marks
c=np.array([206,166,104],np.float32)*(.80+.30*noise(n,4,41)+.12*noise(n,16,42))[...,None];c=np.dstack([c[...,0]*.98,c[...,1],c[...,2]]);L=np.zeros((n,n),np.float32)
for k in range(260):
    x0,y0=rs.random(2)*n;R=rs.uniform(60,700);a=rs.random()*6.28;da=rs.uniform(.15,.9);P=np.array([(x0+R*(np.cos(a+t*da)-np.cos(a)),y0+R*(np.sin(a+t*da)-np.sin(a))) for t in np.linspace(0,1,24)]);v=float(rs.uniform(.15,.6))
    for dx in(-n,0,n):
        for dy in(-n,0,n):
            if P[:,0].max()+dx<0 or P[:,0].min()+dx>n or P[:,1].max()+dy<0 or P[:,1].min()+dy>n: continue
            cv2.polylines(L,[((P+[dx,dy])*16).astype(np.int32)],False,v,1,cv2.LINE_AA,4)
cr_=np.clip(1-e1/2.2,0,1)*(noise(n,6,44)>.52);c+=(L*.55+tb(cr_.astype(np.float32),.8)*.5+tb((noise(n,7,45)>.66).astype(np.float32),14)*.35)[...,None]*np.array([90,100,110],np.float32);wr('ice',c.clip(0,255).astype(np.uint8),88)
# field stone
i3,e3=vor(n,58,21,1.,1.35);g=np.clip(e3/11,0,1);b=np.sqrt(np.clip(e3/60,0,1));t=rs.random((58,3))[i3];base=np.array([134,136,140],np.float32)*(.62+.55*t[...,:1])+(t[...,1:2]-.5)*np.array([-24,6,34],np.float32);c=base*(.80+.24*noise(n,70,23)+.10*noise(n,200,24))[...,None];mt=np.array([112,122,130],np.float32)*(.8+.2*noise(n,90,25))[...,None];g3=(g**1.5)[...,None];c=mt*.72*(1-g3)+c*g3;wr('fstone',c.clip(0,255).astype(np.uint8));wr('fstone_n',norm(tb((b*.8+noise(n,60,26)*.10*g).astype(np.float32),1.2),7.))
# paving that shows through trodden snow
im=cv2.resize(rd(O+'slabs.webp'),(n,n)).astype(np.float32);gy=cv2.cvtColor(im.astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32);im=np.dstack([gy*1.04,gy*1.0,gy*.97])*.95;h2=noise(n,4,51)*.55+noise(n,13,52)*.3+noise(n,50,53)*.15;j=np.clip((np.median(gy)-gy)/40,0,1);m=np.clip((h2+j*.25-.43)/.10,0,1)[...,None];wr('psnow',(im*(1-m)+np.array([252,244,236])*(.88+.14*noise(n,30,54))[...,None]*m).clip(0,255).astype(np.uint8));wr('psnow_n',norm(tb((m[...,0]*.5+(1-m[...,0])*gy/255*.4).astype(np.float32),1.5),4.))
# branches: fir with snow, fir, berries with snow, dry twigs, a whole fir (two sizes), ferns of ice
N=1024;su=cairo.ImageSurface(cairo.FORMAT_ARGB32,N,N);c=cairo.Context(su);rr=random.Random(4)
def tile(i,fn): c.save();c.rectangle(i%4*256,i//4*256,256,256);c.clip();c.translate(i%4*256+128,i//4*256+128);fn();c.restore()
def needle(x,y,l,a,col,w=2.2): c.set_line_width(w);c.set_source_rgb(*[max(0,min(1,v)) for v in col]);c.move_to(x,y);c.line_to(x+math.cos(a)*l,y+math.sin(a)*l);c.stroke()
def twig(x,y,l,a,snow,k=1.):
    n_=int(l/3.2)
    for i in range(n_):
        t=i/n_;px,py=x+math.cos(a)*l*t,y+math.sin(a)*l*t;q=(1-t*.55)*21
        for s in(-1,1): v=rr.uniform(.6,1.15)*k;needle(px,py,q*rr.uniform(.75,1.1),a+s*rr.uniform(.6,.95),(.10*v,.27*v,.17*v))
    if snow:
        for i in range(int(l/5)):
            t=i/(l/5);px,py=x+math.cos(a)*l*t,y+math.sin(a)*l*t-4;c.save();c.translate(px,py);c.scale(1.35,.72);c.arc(0,0,rr.uniform(6,11)*(1.1-t*.5),0,2*pi);c.restore();v=rr.uniform(.90,1.);c.set_source_rgb(v*.96,v*.98,v);c.fill()
def branch(snow):
    def f():
        c.set_line_cap(cairo.LINE_CAP_ROUND);c.set_line_width(5);c.set_source_rgb(.25,.17,.11);c.move_to(0,-118);c.line_to(0,104);c.stroke()
        for i in range(8):
            y=-104+i*24;l=46+62*math.sin((i+1)/9*pi)**.8
            for s in(-1,1): twig(0,y,l,pi/2-s*(1.08-i*.05),snow,.8+.05*i)
        twig(0,70,46,pi/2,snow)
    return f
tile(0,branch(1));tile(1,branch(0))
def berry():
    for i in range(26): a=rr.uniform(0,6.28);d=rr.uniform(0,86);twig(math.cos(a)*d*.7,math.sin(a)*d*.7,rr.uniform(26,44),rr.random()*6.28,0,1.2)
    for i in range(20): a=rr.uniform(0,6.28);d=rr.uniform(0,88);c.save();c.translate(math.cos(a)*d,math.sin(a)*d*.8-8);c.scale(1.5,.8);c.arc(0,0,rr.uniform(8,15),0,6.29);c.restore();c.set_source_rgb(.95,.97,1);c.fill()
    for i in range(46): a=rr.uniform(0,6.28);d=rr.uniform(0,92);x,y=math.cos(a)*d,math.sin(a)*d;c.arc(x,y,8,0,6.29);c.set_source_rgb(rr.uniform(.72,.9),.07,.08);c.fill();c.arc(x-2.4,y-2.6,2.2,0,6.29);c.set_source_rgb(1,.75,.7);c.fill()
tile(2,berry)
def dry():
    def go(x,y,a,l,w):
        if l<9: return
        X,Y=x+math.cos(a)*l,y+math.sin(a)*l;c.set_line_width(w);c.set_source_rgb(.36,.26,.20);c.move_to(x,y);c.line_to(X,Y);c.stroke();c.set_line_width(w*.7);c.set_source_rgb(.95,.97,1);c.move_to(x-w*.4,y-w*.6);c.line_to(X-w*.4,Y-w*.6);c.stroke()
        for s in(-1,1): go(X,Y,a+s*rr.uniform(.2,.6),l*rr.uniform(.6,.82),w*.7)
    for x in(-24,0,22): go(x,124,-pi/2+rr.uniform(-.3,.3),58,6)
tile(3,dry)
def whole(k,sn):
    def f():
        c.rectangle(-5,96,10,30);c.set_source_rgb(.25,.17,.11);c.fill()
        for lay in range(15):
            t=lay/14;y=-116+t*204;w=(6+88*t**.86)*k
            for i in range(int(10+30*t)):
                x=rr.uniform(-1,1);px=x*w;py=y+abs(x)*w*.30+rr.uniform(-4,8);v=rr.uniform(.55,1.15)*(1.1-.35*abs(x));
                for q in range(5): needle(px,py,rr.uniform(9,18),pi/2+x*.9+rr.uniform(-.7,.7),(.10*v,.25*v,.18*v),2.4)
            for i in range(int(3+13*t)):
                x=rr.uniform(-1,1);px=x*w*.94;py=y+abs(x)*w*.30-3
                if rr.random()<sn: c.save();c.translate(px,py);c.rotate(x*.5);c.scale(1.7,.62);c.arc(0,0,rr.uniform(5,10),0,6.29);c.restore();v=rr.uniform(.86,1.);c.set_source_rgb(v*.94,v*.97,v);c.fill()
    return f
tile(4,whole(1.,.9));tile(5,whole(.72,.9));tile(6,whole(.9,.6));tile(7,whole(1.1,1.))
def tuft():
    for i in range(60): x=rr.uniform(-100,100);l=rr.uniform(40,120);needle(x,122,l,-pi/2+rr.uniform(-.35,.35),(.62,.56,.42),3);needle(x-1.5,122-l*.5,l*.5,-pi/2+rr.uniform(-.2,.2),(.95,.97,1),2.4)
tile(8,tuft)
a=np.frombuffer(su.get_data(),np.uint8).reshape(N,N,4).astype(np.float32).copy();al=a[...,3:]/255;rgb=np.where(al>0,a[...,:3]/np.maximum(al,1e-3),0)
for y in range(4):
    for x in range(4):
        s=np.s_[y*256:y*256+256,x*256:x*256+256];q=rgb[s];m=(al[s]>.5).astype(np.float32);b=q*m;w=m
        for k in(3,7,15,31,63): bb=cv2.blur(b,(k,k));ww=cv2.blur(w,(k,k));ww=ww if ww.ndim==3 else ww[...,None];f0=(w<.5)&(ww>1e-3);b=np.where(f0,bb/np.maximum(ww,1e-4),b);w=np.maximum(w,(ww>1e-3).astype(np.float32))
        rgb[s]=b
cv2.imwrite(O+'leaf-frost.webp',np.dstack([rgb.clip(0,255),al*255]).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,88])
S=np.zeros((1000,1500,3),np.uint8)
for i,nm in enumerate(['snow','cliff','ice','fstone','psnow']): S[i//3*500:i//3*500+496,i%3*500:i%3*500+496]=cv2.resize(rd(O+nm+'.webp'),(496,496))
bg=np.full((1024,1024,3),(170,140,110),np.float32);S[500:996,1000:1496]=cv2.resize((bg*(1-al)+rgb*al).clip(0,255).astype(np.uint8),(496,496));cv2.imwrite('/tmp/tx.jpg',S)
