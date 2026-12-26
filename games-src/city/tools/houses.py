# Houses, shops and things of the street
import random, numpy as np
from geo import *
STONE='#f0dcb4'; CREAM='#f7e9ca'; IRON='#23262b'; GREEN='#1f4a3c'; WOODC='#6a2f1c'; TERRA='#c8764a'
AWN=['#b3262c','#e8a93a','#2f7a55','#2f5f9a','#c4641c']
def win(g,x,y,w,h,z,style=0,r=random,shut='#ffffff',stone=STONE,bal=0,flow=0):
    # one window in a hole x..x+w, y..y+h
    d=.16; col='#d9c6a0'
    for a,b,c,e in(((x,y,z),(x,y,z-d),(x,y+h,z-d),(x,y+h,z)),((x+w,y,z-d),(x+w,y,z),(x+w,y+h,z),(x+w,y+h,z-d)),((x,y+h,z-d),(x+w,y+h,z-d),(x+w,y+h,z),(x,y+h,z))): g.quad('plain',a,b,c,e,col,sub=9)
    g.quad('window' if style==0 else 'winB',(x,y,z-d),(x+w,y,z-d),(x+w,y+h,z-d),(x,y+h,z-d),uv=(0,0,1,1),sub=1)
    # stone around: a low arch, side blocks, the sill
    cx=x+w/2; g.arch('stone',cx,y+h-w*.17,w*.52,w*.52+.24,z-.02,z+.07,a0=.42,a1=pi-.42,n=7,col=stone,ry=.62,key=.8)
    g.spandrel('stone',cx,y+h-w*.17,w*.54,y+h+.02,z+.012,8,stone,ry=.62)
    g.box('stone',cx,y-.14,z+.07,w+.34,.14,.24,stone,skip='b',sub=2)
    if shut:
        sw=w*.46
        for s in(-1,1): g.box('plain',cx+s*(w/2+sw/2+.03),y-.02,z+.04,sw,h+.02,.05,'#3f6a52',skip='bf',sub=9);xx=cx+s*(w/2+sw/2+.03);a,b=(0,1) if s<0 else(1,0);g.quad('shutter',(xx-sw/2,y-.02,z+.068),(xx+sw/2,y-.02,z+.068),(xx+sw/2,y+h,z+.068),(xx-sw/2,y+h,z+.068),shut,uv=(a,0,b,1),sub=2)
    if bal:
        bw=w+.9; g.box('stone',cx,y-.20,z+.42,bw,.16,.84,stone,sub=1)
        for s in(-1,1): g.box('stone',cx+s*(bw/2-.2),y-.5,z+.22,.18,.32,.42,stone,skip='b',sub=9)
        rail(g,[(cx-bw/2+.05,y-.04,z+.02),(cx-bw/2+.05,y-.04,z+.80),(cx+bw/2-.05,y-.04,z+.80),(cx+bw/2-.05,y-.04,z+.02)],.95,.13)
    if flow:
        yy=y+.0 if not bal else y+.98; zz=z+.2 if not bal else z+.86; g.box('clay',cx,yy-.03,zz,w*.9,.2,.2,TERRA,sub=9); bush(g,cx,yy+.26,zz+.02,w*.46,.22,.2,flow,int(9*w),r)
def rail(g,pts,h=1,step=.16,col=IRON,curl=1):
    P=[np.array(p,float) for p in pts]
    for a,b in zip(P,P[1:]):
        l=np.linalg.norm(b-a); up=np.array([0,1,0.]); g.bar('metal',a+up*h,b+up*h,.05,.04,col); g.bar('metal',a+up*.10,b+up*.10,.03,.03,col); g.bar('metal',a+up*(h-.14),b+up*(h-.14),.02,.02,col)
        n=max(1,int(l/step))
        for i in range(1,n): p=a+(b-a)*i/n; g.quad('metal',p+up*.1-(b-a)/l*.011,p+up*.1+(b-a)/l*.011,p+up*h+(b-a)/l*.011,p+up*h-(b-a)/l*.011,col,sub=9); g.quad('metal',p+up*.1+(b-a)/l*.011,p+up*.1-(b-a)/l*.011,p+up*h-(b-a)/l*.011,p+up*h+(b-a)/l*.011,col,sub=9)
    for p in P: g.box('metal',p[0],p[1],p[2],.07,h+.06,.07,col,skip='u',sub=9); g.lathe('metal',p[0],p[1]+h+.05,p[2],[(0.001,.13),(.05,.09),(.05,.04),(.02,0)][::-1],6,col)
def bush(g,x,y,z,rx,ry,rz,tiles,n,r,s=(.34,.6),col='#ffffff'):
    tiles=tiles if isinstance(tiles,(list,tuple)) else [tiles]
    for i in range(n):
        a=r.random()*2*pi;e=np.arcsin(r.uniform(-.5,1));d=np.array([cos(a)*cos(e),sin(e),sin(a)*cos(e)]);q=r.uniform(.55,1.0);w=r.uniform(*s); k=.72+.28*(e/1.5+.4)
        g.card(x+d[0]*rx*q,y+d[1]*ry*q,z+d[2]*rz*q,w,w,np.arctan2(d[0],d[2])+r.uniform(-.7,.7),r.uniform(-.5,.7),r.choice(tiles),lin(hexc(col))[None]*min(1,k),nrm=d,roll=r.uniform(-3,3))
def climber(g,pts,z,r,tiles=(4,4,5),n=60,wd=.5):
    P=np.array(pts,float)
    for i in range(n):
        u=r.random()*(len(P)-1);k=int(u);p=P[k]+(P[min(k+1,len(P)-1)]-P[k])*(u-k);w=r.uniform(.45,.85); g.card(p[0]+r.gauss(0,wd*.5),p[1]+r.gauss(0,wd*.35),z+r.uniform(.05,.32),w,w,r.uniform(-.6,.6),r.uniform(-.2,.5),r.choice(tiles),nrm=(r.uniform(-.4,.4),.35,1),roll=r.uniform(-3,3))
def pot(g,x,y,z,s=1,kind='ball',tiles=(10,2),r=random,col=TERRA):
    g.lathe('clay',x,y,z,[(.001,0),(.19*s,0),(.23*s,.12*s),(.30*s,.46*s),(.35*s,.47*s),(.35*s,.56*s),(.30*s,.56*s),(.28*s,.50*s),(.001,.50*s)],12,col)
    if kind=='ball':
        g.lathe('plain',x,y+.5*s,z,[(.035*s,0),(.03*s,.42*s)],6,'#6a4a30'); bush(g,x,y+1.16*s,z,.40*s,.38*s,.40*s,tiles,int(34),r,(.36*s,.56*s))
    else: bush(g,x,y+.72*s,z,.42*s,.36*s,.42*s,tiles,int(30),r,(.38*s,.6*s))
    return (x,z,.36*s,y,y+1.3*s)
def trough(g,x,y,z,w,tiles,r,ry=0):
    with g.push(x,y,z,ry): g.box('clay',0,0,0,w,.34,.42,TERRA,sub=2);g.box('clay',0,.30,0,w+.08,.07,.5,TERRA,sub=2);bush(g,0,.56,0,w*.5,.30,.26,tiles,int(26*w),r,(.34,.56))
def awning(g,x0,w,y,z,c,out=1.25,drop=.55,c2='#f6ead2'):
    n=max(6,round(w/.24)); 
    for i in range(n):
        a,b=x0+w*i/n,x0+w*(i+1)/n; k=c if i%2==0 else c2; Y=lambda t:y-drop*t-.05*sin(t*pi); Z=lambda t:z+.03+out*t
        for t0,t1 in((0,.5),(.5,1)): 
            q=[(a,Y(t0),Z(t0)),(a,Y(t1),Z(t1)),(b,Y(t1),Z(t1)),(b,Y(t0),Z(t0))]; g.quad('plain',*q,k,sub=9); g.quad('plain',*q[::-1],k,sub=9)
        e=[(a,Y(1),Z(1)),(a,Y(1)-.20,Z(1)+.01),(a+(b-a)*.5,Y(1)-.27,Z(1)+.012),(b,Y(1)-.20,Z(1)+.01),(b,Y(1),Z(1))]
        for q in((e[0],e[1],e[3],e[4]),): g.quad('plain',*q,k,sub=9);g.quad('plain',*q[::-1],k,sub=9)
        g.tri('plain',e[1],e[2],e[3],k);g.tri('plain',e[3],e[2],e[1],k)
    for s in(0,1): g.bar('metal',(x0+s*w,y-.95,z),(x0+s*w,y-drop,z+out),.025,col=IRON)
def lantern(g,x,y,z,k=1):
    g.lathe('metal',x,y,z,[(.24*k,0),(.26*k,.12*k),(.17*k,.2*k),(.15*k,.55*k),(.11*k,.62*k),(.07*k,.75*k),(.055*k,2.6*k),(.09*k,2.66*k),(.05*k,2.72*k),(.05*k,2.8*k),(.16*k,2.9*k)],10,IRON)
    g.lathe('lamp',x,y+2.92*k,z,[(.13*k,0),(.21*k,.42*k)],6,'#ffe9b8',sm=0); g.lathe('metal',x,y+3.34*k,z,[(.25*k,0),(.23*k,.05*k),(.10*k,.19*k),(.05*k,.25*k),(.015*k,.36*k),(.001,.40*k)],6,IRON,sm=0)
    for i in range(6): a=2*pi*i/6;g.bar('metal',(x+cos(a)*.135*k,y+2.9*k,z+sin(a)*.135*k),(x+cos(a)*.215*k,y+3.35*k,z+sin(a)*.215*k),.018*k,col=IRON)
    return (x,z,.2*k,y,y+3)
def bench(g,x,y,z,ry=0):
    with g.push(x,y,z,ry):
        for i in range(4): g.box('wood',0,.44,-.18+i*.13,1.7,.04,.10,'#b9803e',sub=9)
        for i in range(3): g.bar('wood',(-.85,.62+i*.13,-.27-i*.03),(.85,.62+i*.13,-.27-i*.03),.03,.09,'#b9803e')
        for s in(-1,1): g.box('metal',s*.68,0,0,.05,.46,.42,IRON,sub=9);g.bar('metal',(s*.68,.44,-.2),(s*.68,.95,-.36),.05,.04,IRON)
def tileroof(g,W,D,y,h,over=.45,hip=1,z0=0,col='#ffffff'):
    # body from x 0..W, z z0-D..z0
    a,b=-over,W+over;f,k=z0+over,z0-D-over;m=(f+k)/2; i=min((f-k)/2,W/2)*.95 if hip else 0; r0,r1=(a+i,y+h,m),(b-i,y+h,m); y0=y-over*h/((f-k)/2)*.0
    g.quad('roof',(a,y0,f),(b,y0,f),r1,r0,col,sub=.9); g.quad('roof',(b,y0,k),(a,y0,k),r0,r1,col,sub=.9)
    if hip: g.quad('roof',(b,y0,f),(b,y0,k),r1,r1,col,sub=.9);g.quad('roof',(a,y0,k),(a,y0,f),r0,r0,col,sub=.9)
    for p,q in([r0,r1],*( [((a,y0,f),r0),((b,y0,f),r1),((a,y0,k),r0),((b,y0,k),r1)] if hip else [])): g.tube('clay',[np.array(p)+(0,.03,0),(np.array(p)+q)/2+(0,.03,0),np.array(q)+(0,.03,0)],.11,6,'#cf7a4e')
    g.quad('plain',(a,y0-.02,k),(b,y0-.02,k),(b,y0-.02,f),(a,y0-.02,f),'#caa67a',sub=1.2)
    for z in(f,k): g.bar('plain',(a,y0-.03,z),(b,y0-.03,z),.12,.12,'#9a8c78')
    for x in(a,b): g.bar('plain',(x,y0-.03,k),(x,y0-.03,f),.12,.12,'#9a8c78')
    for j in range(int(W/.62)): g.box('stone',.3+j*.62,y0-.2,z0+.18,.14,.16,.34,STONE,skip='b',sub=9)
def house(g,W,D,fl,wall,wc,shop=0,gh=3.5,fh=3.0,seed=0,aw='#b3262c',roof=1.5,base=3,shut='#ffffff',flat=0,bal=1,front=1):
    r=random.Random(seed*7+3); H=gh+fl*fh; n=max(2,round(W/2.75)); bw=W/n; hol=[];ox=r.random(),r.random()
    ups=[]
    for f in range(fl):
        for i in range(n):
            w,h=(1.12,1.62); x=(i+.5)*bw-w/2;y=gh+.72+f*fh; ups.append((x,y,w,h,f,i)); hol.append((x,y,x+w,y+h))
    m=r.randrange(n) if n<3 else n//2
    if shop:
        dw=1.15; dx=W-dw-.55 if seed%2 else .55; sx0,sx1=(.55,dx-.25) if seed%2 else(dx+dw+.25,W-.55); hol+= [(.45,.0,W-.45,2.95)]
    else:
        for i in range(n):
            x=(i+.5)*bw
            hol.append((x-.62,0,x+.62,2.5) if i==m else (x-.55,1.0,x+.55,2.6))
    g.wall(wall,0,0,W,H,0,hol,wc,off=ox)
    for f in ups: win(g,*f[:4],0,0,r,shut,bal=bal and f[4]==0 and f[5]==m and n>2 or (bal and r.random()<.12),flow=r.choice([0,0,6,5,7,6,8]))
    if shop:
        fc=['#1f4a3c','#6a1f1c','#5a3220','#23405a','#54304f'][seed%5]
        g.box('plain',W/2,2.62,.02,W-.9,.34,.12,fc,sub=1.2);g.box('plain',W/2,2.95,.05,W-.8,.09,.22,fc,sub=1.2)
        for x in(.52,W-.52,(sx0-.12 if seed%2==0 else sx1+.12)): g.box('plain',x,0,.02,.18,2.64,.14,fc,skip='b',sub=1.4)
        g.box('plain',(sx0+sx1)/2,0,.0,sx1-sx0,.62,.10,fc,skip='bu',sub=1.2);k=max(1,round((sx1-sx0)/1.1))
        for i in range(k): xx=sx0+(i+.5)*(sx1-sx0)/k;ww=(sx1-sx0)/k-.22;g.box('plain',xx,.13,.055,ww,.36,.03,'#c79a4a',skip='b',sub=9);g.box('plain',xx,.16,.066,ww-.06,.30,.03,fc,skip='b',sub=9)
        q=seed%10; 
        if shop==2: g.quad('shopA',(sx0,.62,-.22),(sx1,.62,-.22),(sx1,2.62,-.22),(sx0,2.62,-.22),uv=(0,0,1,1),sub=.8)
        else: u0,v0=(q%5)/5+.012,1-(q//5+1)/2+.02;g.quad('inside',(sx0,.62,-.75),(sx1,.62,-.75),(sx1,2.62,-.75),(sx0,2.62,-.75),uv=(u0,v0,u0+.176,v0+.46),sub=.8);g.quad('wood',(sx0,.62,-.03),(sx1,.62,-.03),(sx1,.62,-.75),(sx0,.62,-.75),'#8a5a34',sub=.8)
        for xx in(sx0,sx1): g.quad('wood',(xx,.62,-.75),(xx,.62,0),(xx,2.62,0),(xx,2.62,-.75),'#7a4a2c',sub=.8);g.quad('wood',(xx,.62,0),(xx,.62,-.75),(xx,2.62,-.75),(xx,2.62,0),'#7a4a2c',sub=.8)
        for i in range(1,k): xx=sx0+i*(sx1-sx0)/k;g.box('plain',xx,.6,0,.07,2.05,.09,fc,sub=9)
        g.quad('glass',(sx0,.62,.0),(sx1,.62,.0),(sx1,2.62,.0),(sx0,2.62,.0),sub=9)
        g.quad('door',(dx,.06,-.12),(dx+dw,.06,-.12),(dx+dw,2.62,-.12),(dx,2.62,-.12),uv=(0,0,1,1),sub=1);g.box('stone',dx+dw/2,-.02,.16,dw+.3,.1,.5,STONE,sub=9)
        if aw: awning(g,.35,W-.7,3.18,.08,aw)
        g.bar('metal',(W-.1,3.0,.05),(W-.1,3.0,.8),.04,col=IRON) if 0 else None
    else:
        for i in range(n):
            x=(i+.5)*bw
            if i==m:
                g.quad('door',(x-.62,.05,-.2),(x+.62,.05,-.2),(x+.62,2.5,-.2),(x-.62,2.5,-.2),uv=(0,0,1,1),sub=1)
                for s in(-1,1): g.quad('stone',*[(x+s*.62,a,b) for a,b in(((0,0),(0,-.2),(2.5,-.2),(2.5,0)) if s<0 else((0,-.2),(0,0),(2.5,0),(2.5,-.2)))],STONE,sub=9)
                g.arch('stone',x,2.02,.68,.98,-.02,.09,n=9,col=STONE,ry=.72,key=1);g.spandrel('stone',x,2.02,.66,2.52,.012,8,STONE,ry=.72);g.box('stone',x,-.02,.2,1.7,.12,.5,STONE,sub=9)
                for s in(-1,1): g.box('stone',x+s*.82,0,.03,.28,2.04,.12,STONE,skip='b',sub=1.1)
            else: win(g,x-.55,1.0,1.1,1.6,0,0,r,shut,flow=r.choice([0,6,8]))
    # the body
    for x,s in((0,-1),(W,1)):
        a,b=((x,-base,-D),(x,-base,0)) if s<0 else((x,-base,0),(x,-base,-D)); g.quad(wall,a,b,(b[0],H,b[2]),(a[0],H,a[2]),wc,sub=1.1)
    g.quad(wall,(W,-base,-D),(0,-base,-D),(0,H,-D),(W,H,-D),wc,sub=1.4)
    if D>5:
        for i in range(n):  # some windows at the back
            for f in range(fl): x=(i+.5)*bw;y=gh+.75+f*fh;g.quad('window',(x+.5,y,-D-.02),(x-.5,y,-D-.02),(x-.5,y+1.5,-D-.02),(x+.5,y+1.5,-D-.02),uv=(0,0,1,1),sub=9)
    g.wall('rough',0,-base,W,.0,.02,(),'#e2cfa8'); g.box('stone',W/2,0,.05,W+.06,.40,.12,STONE,skip='bu',sub=1.2) if not shop else [g.box('stone',x,0,.06,.46,.55,.16,STONE,skip='bu',sub=9) for x in(.23,W-.23)]
    # corner stones, bands, the edge under the roof
    for x,s in((0,1),(W,-1)):
        for k in range(int(H/.42)): ww=.46 if k%2 else .30; g.box('stone',x+s*(ww/2-.03),k*.42+.01,.0,ww,.40,.10,STONE,skip='btu',sub=9)
    for y in([gh-.12]+([gh+fh*f-.05 for f in range(1,fl)] if seed%2 else [])): g.box('stone',W/2,y,.05,W+.08,.17,.20,STONE,skip='b',sub=1.1)
    g.box('stone',W/2,H-.22,.08,W+.16,.24,.30,STONE,skip='b',sub=1.1)
    if flat: return H
    tileroof(g,W,D,H+.02,roof,hip=seed%3!=1)
    if seed%3==1: 
        for x in(0,W): s=-1 if x==0 else 1;p=[(x,H,0),(x,H,-D),(x,H+roof*.9,-D/2)];g.tri(wall,*(p if s>0 else p[::-1]),wc)
    if r.random()<.75: cx=r.uniform(1,W-1);g.box(wall,cx,H+.3,-D*.55,.62,roof+.75,.5,wc,sub=9);g.box('stone',cx,H+roof+1.0,-D*.55,.8,.12,.68,STONE,sub=9);g.lathe('clay',cx,H+roof+1.12,-D*.55,[(.13,0),(.11,.34),(.001,.34)],8,TERRA)
    return H
def leaftree(g,x,y,z,h,rad,tiles,r,n=120,trunk='#7a5c40',shape='round'):
    if shape=='cypress':
        g.lathe('wood',x,y,z,[(.13,0),(.10,.8)],7,'#5a4430')
        for i in range(n):
            t=(i+.5)/n;yy=.5+t*(h-.7);R=rad*(1-t)**.6*min(1,.55+t*2.2);a=r.random()*2*pi;d=np.array([cos(a),.25,sin(a)]);w=.75*(1-t*.5)
            g.card(x+cos(a)*R*.72,y+yy,z+sin(a)*R*.72,w,w*1.5,np.arctan2(d[0],d[2])+r.uniform(-.5,.5),r.uniform(-.1,.3),3,lin(hexc('#cfe0c4'))[None]*r.uniform(.7,1.05),nrm=d,roll=r.uniform(-.3,.3))
        return
    th=h-rad*1.5; k=max(.12,h*.035); pts=[(x,y-.1,z),(x+r.uniform(-.1,.1),y+th*.5,z+r.uniform(-.1,.1)),(x+r.uniform(-.25,.25),y+th,z+r.uniform(-.25,.25))]; g.tube('wood',pts,[k*1.35,k,k*.8],9,trunk); top=np.array(pts[-1]); c=np.array([x,y+h-rad*.95,z]); lobes=[]
    for i in range(6):
        a=2*pi*i/6+r.uniform(-.4,.4);e=r.uniform(-.1,.75);q=c+np.array([cos(a)*cos(e),sin(e)*.75,sin(a)*cos(e)])*rad*.58; g.tube('wood',[top,(top+q)/2+(0,.15,0),q],[k*.62,k*.42,k*.2],6,trunk); lobes.append((q,rad*r.uniform(.42,.56)))
    lobes.append((c+(0,rad*.45,0),rad*.55));lobes.append((c,rad*.6))
    for i in range(n):
        q,R=lobes[i%len(lobes)];d=np.array([r.gauss(0,1),r.gauss(.15,.8),r.gauss(0,1)]);d/=np.linalg.norm(d);p=q+d*R*r.uniform(.7,1.05);o=p-c;o/=np.linalg.norm(o)+1e-6;w=r.uniform(.9,1.5)*rad*.40;u=(p[1]-c[1])/rad
        g.card(*p,w,w,np.arctan2(o[0],o[2])+r.uniform(-1,1),r.uniform(-.7,.9),r.choice(tiles),lin(hexc('#ffffff'))[None]*(.66+.30*min(1,max(0,u*.6+.5))),nrm=o,roll=r.uniform(-3,3))
