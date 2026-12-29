# Bolt in other moods, made from his own picture: strong (bigger arms, cape, medal), just starting (slim arms), asleep.
import numpy as np, cv2, cairocffi as C, math
from PIL import Image
M='/home/claude/soccer-academy/app/src/main/assets/media/'
def load(n):
    im=Image.open(M+n).convert('RGBA');k=880/im.height;im=im.resize((round(im.width*k),880),Image.LANCZOS)
    W=Image.new('RGBA',(960,1010),(0,0,0,0));W.paste(im,(160,120));return np.array(W)
def prem(a): f=a.astype(np.float32)/255;f[...,:3]*=f[...,3:];return f
def bulge(a,spots):
    h,w=a.shape[:2];X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));mx,my=X.copy(),Y.copy()
    for x,y,r,s in spots:
        dx,dy=X-x,Y-y;d=np.sqrt(dx*dx+dy*dy)/r;f=np.where(d<1,(1-d*d)**2,0)*s;mx-=dx*f;my-=dy*f
    return cv2.remap(a,mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT)
def over(b,t): t=np.clip(t,0,1);return t+b*(1-t[...,3:])
def layer(fn,blur=0):
    s=C.ImageSurface(C.FORMAT_ARGB32,960,1010);c=C.Context(s);fn(c);s.flush();a=np.frombuffer(bytes(s.get_data()),np.uint8).reshape(1010,960,4).astype(np.float32)/255;a=a[...,[2,1,0,3]].copy()
    return cv2.GaussianBlur(a,(0,0),blur) if blur else a
def hexc(h,a=1): return tuple(int(h[i:i+2],16)/255 for i in(1,3,5))+(a,)
def lin(x0,y0,x1,y1,*st):
    g=C.LinearGradient(x0,y0,x1,y1)
    for p,h in st:g.add_color_stop_rgba(p,*hexc(h))
    return g
def rad(x,y,r,*st):
    g=C.RadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r)
    for p,h in st:g.add_color_stop_rgba(p,*hexc(h))
    return g
def cape(c):
    c.move_to(330,470);c.curve_to(170,560,70,700,40,900);c.curve_to(90,880,120,930,170,905);c.curve_to(230,880,270,950,340,915);c.curve_to(410,885,450,945,530,915);c.curve_to(610,880,650,935,720,900);c.curve_to(780,870,830,900,890,850);c.curve_to(850,700,760,560,600,470);c.close_path()
    c.set_source(lin(0,450,0,930,(0,'#8f1020'),(.5,'#e0263a'),(1,'#ff5a4a')));c.fill()
def folds(c):
    for x0,x1,w in((330,150,60),(400,320,60),(480,520,56),(560,730,60)):
        c.move_to(x0,470);c.curve_to(x0-10,650,x1-w*.4,780,x1-w*.5,930);c.line_to(x1+w*.5,930);c.curve_to(x1,780,x0+10,650,x0,470);c.close_path();c.set_source_rgba(.28,0,.05,.55);c.fill()
def medal(x,y,r):
    def f(c):
        c.set_line_join(1)
        for s in(-1,1):
            c.move_to(x+s*168,y-150);c.curve_to(x+s*120,y-105,x+s*75,y-75,x+s*34,y-r*.72);c.line_to(x-s*6,y-r*.72);c.curve_to(x+s*40,y-100,x+s*95,y-135,x+s*140,y-182);c.close_path();c.set_source(lin(x-150,0,x+150,0,(0,'#1a56d6'),(.5,'#3f86ff'),(1,'#1a56d6')));c.fill()
            c.move_to(x+s*154,y-166);c.curve_to(x+s*108,y-120,x+s*58,y-88,x+s*14,y-r*.72);c.set_line_width(9);c.set_source_rgba(1,1,1,.95);c.stroke()
        c.arc(x,y,r,0,7);c.set_source(lin(x-r,y-r,x+r,y+r,(0,'#fff0a0'),(.45,'#f5b81e'),(1,'#a86406')));c.fill()
        c.arc(x,y,r*.82,0,7);c.set_source(rad(x,y,r*.9,(0,'#ffe680'),(.7,'#f2ab14'),(1,'#d98a08')));c.fill();c.arc(x,y,r*.82,0,7);c.set_line_width(4);c.set_source_rgba(*hexc('#9a5c05',.7));c.stroke()
        for i in range(10):
            a=-math.pi/2+i*math.pi/5;q=r*(.56 if i%2==0 else .25);(c.line_to if i else c.move_to)(x+q*math.cos(a),y+q*math.sin(a))
        c.close_path();c.set_source(lin(x,y-r*.5,x,y+r*.5,(0,'#ffffff'),(1,'#ffe9a0')));c.fill_preserve();c.set_line_width(4);c.set_source_rgba(*hexc('#a86406',.8));c.stroke()
        c.arc(x-r*.1,y-r*.1,r*.9,3.5,4.6);c.set_line_width(7);c.set_source_rgba(1,1,1,.75);c.set_line_cap(1);c.stroke()
    return f
def out(a,name,h=520):
    a=np.clip(a,0,1);al=a[...,3:];rgb=np.where(al>1e-3,a[...,:3]/np.maximum(al,1e-3),0);u=(np.dstack([rgb,al])*255+.5).clip(0,255).astype(np.uint8);im=Image.fromarray(u);im=im.crop(im.getchannel('A').point(lambda v:255*(v>12)).getbbox());im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS);im.save(M+name,quality=86,method=6);print(name,im.size);return im
def sleep(src,tag,h,E):
    a=prem(load(src))
    for i,(x,y,rx,ry,t) in enumerate(E):
        x+=160;y+=120;sx=int(x+(rx*.2)*(1 if i==0 else -1));p=a[int(y+ry*1.35),int(x)][:3];q=a[int(y),int((E[0][0]+E[1][0])/2+160)][:3];c0=q*.96
        def lid(c,grow=0):
            c.save();c.translate(x,y);c.rotate(t);c.scale(rx,ry);c.arc(0,0,1,0,7);c.restore();c.set_source_rgba(1,1,1,1);c.fill()
        m=layer(lid,2.5)[...,3:];yy=np.arange(1010,dtype=np.float32)[:,None,None];sh=np.clip(1.03-.13*(yy-(y-ry))/(2*ry),.86,1.05)
        a[...,:3]=a[...,:3]*(1-m)+np.clip(c0*sh,0,1)*m*a[...,3:]
        def arc(c):
            c.save();c.translate(x,y+ry*.15);c.rotate(t);c.scale(rx*.86,ry*.62);c.arc(0,0,1,.12,math.pi-.12);c.restore();c.set_line_width(9);c.set_line_cap(1);c.set_source_rgba(.06,.1,.09,1);c.stroke()
        a=over(a,layer(arc))
    return out(a,f'bolt{tag}-sleep.webp',h)
def make(src,tag,h,sw=False):
    a=prem(load(src));o=(160,120)
    P=lambda x,y,r,s:(x+o[0],y+o[1],r,s)
    big=[P(560,290,125,.42),P(520,335,95,.30),P(85,375,115,.50),P(135,470,100,.34)] if not sw else [P(520,300,120,.3),P(80,400,110,.3)]
    slim=[(x,y,r,-s*.6) for x,y,r,s in big]
    S=bulge(a,big);glow=np.zeros_like(a);m=cv2.GaussianBlur(np.maximum(S[...,3],layer(cape)[...,3]),(0,0),20);glow[...]=m[...,None]*np.array([1,.86,.2,1],np.float32)*.8
    K=layer(cape);r=over(glow,K);r=over(r,layer(folds,7)*K[...,3:]);r=over(r,S);mx,my=(325,548) if not sw else (300,548)
    sh=layer(lambda c:(c.arc(mx+o[0]+8,my+o[1]+14,66,0,7),c.set_source_rgba(0,0,0,.4),c.fill()),9)*S[...,3:];r=over(r,sh);r=over(r,layer(medal(mx+o[0],my+o[1],64)))
    A=out(r,f'bolt{tag}-strong.webp',h)
    B=out(bulge(a,slim),f'bolt{tag}-start.webp',h)
    return A,B
if __name__=='__main__':
    E=[(272,254,56,52,.12),(391,249,50,50,-.1)]
    L=list(make('bolt-880.webp','',560))+[sleep('bolt-880.webp','',400,E)]
    for n in 'swim hoops karate baseball flag-football hockey'.split(): L+=[*make(f'bolt-{n}-300.webp','-'+n,360,n=='swim'),sleep(f'bolt-{n}-300.webp','-'+n,300,E if n!='swim' else [(228,258,52,48,.1),(345,255,48,46,-.1)])]
    T=Image.new('RGB',(2300,1200),(12,34,28));x=0;y=0
    for i,m in enumerate(L):
        m=m.resize((m.width*(520 if i<3 else 210)//m.height,520 if i<3 else 210))
        if x+m.width>2300:x=0;y+=215
        if i==3:x=0;y=530
        T.paste(m,(x,y),m);x+=m.width+6
    T.save('/tmp/poses.png')
