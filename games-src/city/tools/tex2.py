# Pictures for Stadium Heights
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0])
from math import sin,cos,pi
def cut(im,q,w,h):
    M=cv2.getPerspectiveTransform(np.float32(q),np.float32([[0,0],[w,0],[w,h],[0,h]])); b=cv2.warpPerspective(im,M,(w,h),flags=cv2.INTER_CUBIC); return cv2.addWeighted(b,1.35,cv2.GaussianBlur(b,(0,0),2),-.35,0)
def canvas(w,h): s=cairo.ImageSurface(cairo.FORMAT_RGB24,w,h); return s,cairo.Context(s)
def arr(s): return np.frombuffer(s.get_data(),np.uint8).reshape(s.get_height(),s.get_width(),4)[...,:3].copy()
hexx=lambda h:[int(h[i:i+2],16)/255 for i in(1,3,5)]
def wear(im,k,seed,grid=0):
    h,w=im.shape[:2]; r=np.random.default_rng(seed); n=cv2.resize(r.random((h//40+2,w//40+2),dtype=np.float32),(w,h),interpolation=cv2.INTER_CUBIC)*.6+cv2.resize(r.random((h//9+2,w//9+2),dtype=np.float32),(w,h),interpolation=cv2.INTER_CUBIC)*.4; m=np.clip((n-.74)/.05,0,1)[...,None]*k; f=im.astype(np.float32)*(.90+.20*cv2.resize(r.random((h//6,w//6),dtype=np.float32),(w,h)))[...,None]; return (f*(1-m)+np.array([150,176,190])*m).clip(0,255).astype(np.uint8)
# the painted walls: big round shapes, the picture runs on at both sides
W,HH=2048,512; s,c=canvas(W,HH); C=['#f2701d','#1d4a94','#1f9a8a','#f0dcae']; c.set_source_rgb(*hexx(C[3]));c.paint()
def sweep(x,r0,r1,col,flip=0):
    for o in(-W,0,W):
        c.save();c.translate(x+o,HH if not flip else 0);c.scale(1,.82 if not flip else -.82);c.arc(0,0,r1,pi,2*pi);c.arc_negative(0,0,r0,2*pi,pi);c.close_path();c.restore();c.set_source_rgb(*hexx(col));c.fill()
for x,r0,r1,k,f in((260,330,560,0,0),(260,170,330,1,0),(260,0,170,2,0),(820,300,520,2,1),(820,150,300,3,1),(820,0,150,0,1),(1290,330,600,1,0),(1290,190,330,0,0),(1290,0,190,3,0),(1800,280,470,0,1),(1800,130,280,1,1),(1800,0,130,2,1)): sweep(x,r0,r1,C[k],f)
im=wear(arr(s),.8,3); g=np.linspace(0,1,HH)[:,None,None]**10*.35; im=(im*(1-g)+np.array([90,110,120])*g).astype(np.uint8); wr('mural',im,84)
# the court of the cage, 20 by 11 metres
W,HH=1600,880;s,c=canvas(W,HH);c.set_source_rgb(*hexx('#1f62b4'));c.paint();c.set_line_width(7)
for x in(0,W): c.save();c.translate(x,HH/2);c.scale(1,1.12);c.arc(0,0,330,0,2*pi);c.restore();c.set_source_rgb(*hexx('#e9691c'));c.fill_preserve();c.set_source_rgb(1,1,1);c.stroke()
c.rectangle(14,14,W-28,HH-28);c.stroke();c.move_to(W/2,14);c.line_to(W/2,HH-14);c.stroke();c.arc(W/2,HH/2,130,0,2*pi);c.stroke();wr('court',wear(arr(s),.35,5),86)
# grass with stripes and lines: whole pitch 46 x 30
W,HH=2048,1336;s,c=canvas(W,HH);n=12
for i in range(n): c.rectangle(i*W/n,0,W/n+1,HH);c.set_source_rgb(*hexx('#5f9a26' if i%2 else '#4a861f'));c.fill()
c.set_source_rgb(.97,1,.95);c.set_line_width(6);m=60;c.rectangle(m,m,W-2*m,HH-2*m);c.stroke();c.move_to(W/2,m);c.line_to(W/2,HH-m);c.stroke();c.arc(W/2,HH/2,190,0,2*pi);c.stroke();c.arc(W/2,HH/2,9,0,2*pi);c.fill()
for sx in(0,1):
    c.save()
    if sx: c.translate(W,0);c.scale(-1,1)
    c.rectangle(m,HH/2-330,300,660);c.stroke();c.rectangle(m,HH/2-170,120,340);c.stroke();c.arc(m+210,HH/2,8,0,2*pi);c.fill();c.arc(m+210,HH/2,180,-1.047,1.047);c.stroke();c.restore()
im=arr(s).astype(np.float32);r=np.random.default_rng(1);im*=(.86+.28*r.random((HH,W),dtype=np.float32))[...,None];im*=(.92+.16*cv2.resize(r.random((22,34),dtype=np.float32),(W,HH),interpolation=cv2.INTER_CUBIC))[...,None];wr('pitch',im.clip(0,255).astype(np.uint8),82)
# green sheets with ribs, green seats in rows
n=512;x=np.mgrid[0:n,0:n][1]/n;k=(np.sin(x*2*pi*10)*.5+.5)**.6;wr('clad',(np.array([66,104,34])*(.62+.55*k)[...,None]).clip(0,255).astype(np.uint8));wr('clad_n',norm(k.astype(np.float32),6))
n=512;s,c=canvas(n,n);c.set_source_rgb(*hexx('#7d8583'));c.paint()
for j in range(4):
    for i in range(5):
        X,Y=i*n/5+8,j*n/4+14;w,h=n/5-16,n/4-22;c.rectangle(X,Y,w,h);g=cairo.LinearGradient(0,Y,0,Y+h);g.add_color_stop_rgb(0,.10,.50,.34);g.add_color_stop_rgb(.55,.06,.36,.24);g.add_color_stop_rgb(.6,.03,.20,.13);g.add_color_stop_rgb(1,.07,.42,.28);c.set_source(g);c.fill()
wr('seat',arr(s))
# plants on a roof
n=768;r=np.random.default_rng(6);im=np.zeros((n,n,3),np.float32)+np.array([40,80,70])
for i in range(15000):
    x,y=r.integers(0,n,2);q=r.integers(2,7);z=cv2.resize(np.zeros((1,1)),(1,1));pat=np.sin(x*.016)*np.cos(y*.019);col=np.array([[52,150,110],[40,170,150],[50,120,80],[60,110,130]][int(np.clip((pat+1)*2+r.normal(0,.5),0,3))],float)*r.uniform(.7,1.25);a=np.arange(-q,q+1);X=(x+a)%n;Y=(y+a)%n;yy,xx=np.meshgrid(a,a,indexing='ij');mm=(xx*xx+yy*yy)<q*q;sub=im[np.ix_(Y,X)];sub[mm]=(col*(1-.35*((yy+q)/(2*q)))[...,None])[mm];im[np.ix_(Y,X)]=sub
wr('sedum',im.clip(0,255).astype(np.uint8));wr('sedum_n',norm(cv2.cvtColor(im.clip(0,255).astype(np.uint8),cv2.COLOR_BGR2GRAY).astype(np.float32)/255,3))
P='/home/claude/cityplan/pics/';t=rd(P+'s-train-f.png');wr('trainA',cut(t,[(238,650),(462,672),(462,797),(238,757)],768,420),86);wr('trainB',cut(t,[(276,516),(444,533),(444,620),(276,592)],768,400),86);q=rd(P+'s-stad-f.png');wr('stadA',cut(q,[(452,826),(842,826),(842,912),(452,912)],1400,460),86)
# the fence: clear between the wires
n=128;a=np.zeros((n,n,4),np.uint8);a[...,:3]=(255,255,255);w=9
for k in range(4): v=k*32;a[v:v+w,:,3]=255;a[:,v:v+w,3]=255
cv2.imwrite(O+'mesh.webp',a,[cv2.IMWRITE_WEBP_QUALITY,95])
S=np.zeros((900,1500,3),np.uint8)
for i,nm in enumerate(['mural','court','pitch','clad','seat','trainA','trainB','stadA','sedum']): S[i//3*300:i//3*300+296,i%3*500:i%3*500+496]=cv2.resize(rd(O+nm+'.webp'),(496,296))
cv2.imwrite('/tmp/tx.jpg',S)
