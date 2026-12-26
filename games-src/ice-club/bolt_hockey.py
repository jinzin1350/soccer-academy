# Bolt on the ice: his head is a puck, the kit red and ice blue, skates on his feet, one of them on a pile of pucks.
import numpy as np; from PIL import Image,ImageDraw,ImageFilter; from scipy.ndimage import gaussian_filter as G
A=Image.open('/home/claude/bolt2/bolt-full.png').convert('RGBA'); w,h=A.size; a=np.asarray(A).astype(np.float32)/255; al=a[...,3].copy(); rgb=a[...,:3].copy(); Y,X=np.mgrid[0:h,0:w].astype(np.float32); S=4
def poly(p,o,blur=.8):
    m=Image.new('L',(w*S,h*S),0); ImageDraw.Draw(m).polygon([((x/2+o[0])*S,(y/2+o[1])*S) for x,y in p],fill=255); m=np.asarray(m.resize((w,h),Image.BOX)).astype(np.float32)/255; return G(m,blur)
def smooth(p,n=3):
    p=np.array(p,float)
    for _ in range(n): q=np.roll(p,-1,0); p=np.stack([.75*p+.25*q,.25*p+.75*q],1).reshape(-1,2)
    return p
HO=(120,60); FO=(80,790)
band=poly([(20,690),(38,620),(80,520),(130,440),(180,395),(250,345),(330,314),(430,274),(560,240),(700,218),(850,199),(1000,195),(1060,200),(1120,222),(1180,267),(1232,340),(1274,440),(1270,492),(1240,455),(1160,415),(1050,407),(900,410),(760,430),(600,461),(460,498),(320,533),(150,600),(75,652),(80,700),(62,790),(50,750)],HO)
eyeL=poly(smooth([(446,700),(448,650),(468,607),(510,580),(560,571),(620,576),(690,610),(728,660),(744,720),(738,775),(722,800),(640,800),(560,787),(490,792),(462,765)]),HO); eyeR=poly(smooth([(920,700),(928,650),(958,592),(1000,552),(1060,530),(1112,542),(1143,590),(1152,650),(1142,712),(1117,760),(1040,768),(980,798),(940,798),(922,765)]),HO)
brL=poly(smooth([(410,572),(423,528),(460,494),(510,484),(590,502),(680,547),(748,592),(764,624),(750,637),(700,614),(600,569),(530,549),(470,553)]),HO); brR=poly(smooth([(924,552),(932,518),(980,462),(1030,417),(1075,400),(1112,412),(1138,448),(1148,478),(1110,468),(1060,470),(1000,509),(950,564),(932,565)]),HO)
mouth=poly(smooth([(618,830),(700,843),(800,867),(900,861),(1012,842),(1008,870),(990,935),(950,1002),(890,1042),(820,1060),(750,1047),(690,1007),(650,932),(630,880)],2),HO)
face=np.clip(eyeL+eyeR+brL+brR+mouth,0,1); fist=poly([(90,1215),(170,1185),(230,1166),(300,1172),(368,1215),(388,1290),(360,1345),(340,1420),(60,1420)],HO)
YA,PI,RO=1.57,1.3,.15
Hx,Hy,Hr=462,413.5,312; Bx,By,Br=725,1190.5,169
NZ=G(np.random.default_rng(4).normal(size=(h,w)),1.5); NZ/=NZ.std()
# a round puck seen from the front: a flat dark face, a ribbed rim
def disc(cx,cy,r):
    x=(X-cx)/r; y=(Y-cy)/r; d=np.hypot(x,y); an=np.arctan2(y,x); L=(-.45*x-.62*y)
    base=.205+.10*np.clip(.55-.5*y-.35*x,0,1)+NZ*.006; c=np.stack([base*.98,base*1.02,base*1.18],-1)
    hl=np.exp(-(((x+.42)/.34)**2+((y+.50)/.20)**2))*.13; c+=hl[...,None]
    rim=np.clip((d-.90)/.012+.5,0,1); rb=.5+.5*np.sign(np.sin(an*84)); rb=G(rb,.9); rl=np.clip(.55+.75*L,.12,1.25); rc=(.13+.20*rb)*rl[...]+.05; c=c*(1-rim[...,None])+np.stack([rc,rc*1.03,rc*1.16],-1)*rim[...,None]
    e=np.exp(-((d-.895)/.012)**2)*np.clip(.35+.9*L,.05,1)*.42; c+=e[...,None]; e2=np.exp(-((d-.985)/.014)**2)*np.clip(.5-.9*L,0,1)*.22; c+=np.stack([e2*.8,e2*.95,e2*1.1],-1)
    return np.clip(c,0,1),np.clip((1-d)*r+.5,0,1)
# kit colours: dark green to navy, lime to red. His hair and his eyes stay green
mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/np.maximum(mx,1e-4); r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]; hue=np.where(mx==g_,120+60*(b_-r_)/np.maximum(mx-mn,1e-4),np.where(mx==r_,60*(g_-b_)/np.maximum(mx-mn,1e-4),240+60*(r_-g_)/np.maximum(mx-mn,1e-4)))
green=np.clip((hue-46)/10,0,1)*np.clip((185-hue)/10,0,1)*np.clip((sat-.10)/.18,0,1); lime=np.clip((112-hue)/26,0,1)
navy=np.stack([np.minimum(1,mx*2.05+.05),mx*.12,mx*.28],-1); org=np.stack([mx*.78,np.minimum(1,mx*.95),np.minimum(1,mx*1.05)],-1); kit=navy*(1-lime[...,None])+org*lime[...,None]
hair=poly([(-140,520),(-60,-60),(420,-140),(1010,-60),(1014,150),(1000,196),(850,199),(700,218),(560,240),(430,274),(330,314),(250,345),(180,395),(128,440),(60,500),(-10,520)],HO,1.5)*(1-disc(Hx,Hy,Hr)[1]); keep=np.clip(hair+eyeL+eyeR,0,1); k=green*(1-keep); out=rgb*(1-k[...,None])+kit*k[...,None]
# the head
hb,hm=disc(Hx,Hy,Hr); hm=hm*(1-face)*(1-fist)*(1-np.clip(band,0,1)); sh=1-.38*np.clip(G(np.clip(band,0,1),9)*1.4*(Y>200),0,1)-.22*np.clip(G(face,7)*(1-face)*1.2,0,1); hb=hb*sh[...,None]; out=out*(1-hm[...,None])+hb*hm[...,None]
br=np.clip(brL+brR,0,1)[...,None]; lum=out.mean(-1,keepdims=True); out=out*(1-br)+np.clip(np.array([.72,.90,1.0])*(.62+lum*1.1),0,1)*br
# socks instead of shin pads
def sock(p,a0,a1,wd):
    global out
    m=poly(p,FO,1.0); a0=np.array(a0)/2+FO; a1=np.array(a1)/2+FO; d=a1-a0; L=np.linalg.norm(d); d/=L; px,py=X-a0[0],Y-a0[1]; t=(px*d[0]+py*d[1])/L; s=(px*-d[1]+py*d[0])/wd; sh=np.clip(.62+.38*np.sqrt(np.clip(1-s*s,0,1))-.16*s,.3,1.1); c=np.array([.74,.05,.14])*sh[...,None]*1.15
    for t0,t1,cc in ((.13,.21,(1,1,1)),(.27,.33,(.62,.86,1))): q=np.clip((t-t0)*L,0,1)*np.clip((t1-t)*L,0,1); c=c*(1-q[...,None])+np.array(cc)*sh[...,None]*q[...,None]
    c*=(1+.05*np.sin(s*22))[...,None]; out=out*(1-m[...,None])+np.clip(c,0,1)*m[...,None]
sock([(395,300),(560,330),(572,345),(572,515),(480,740),(462,770),(400,738),(330,712),(282,706),(300,500),(305,400),(350,340)],(478,310),(365,730),78); sock([(1186,14),(1400,22),(1404,60),(1392,130),(1345,268),(1300,268),(1230,286),(1180,318),(1130,318),(1150,120),(1160,60)],(1290,10),(1235,300),66)
# skates: the studs go, a white holder and a steel blade come. o: sole from (x0,y0) to (x1,y1), toe on the side of t
def pm(p,blur=.6):
    m=Image.new('L',(w*S,h*S),0); ImageDraw.Draw(m).polygon([(a*S,b*S) for a,b in p],fill=255); return G(np.asarray(m.resize((w,h),Image.BOX)).astype(np.float32)/255,blur)
def skate(x0,y0,x1,y1,t,cut):
    global out,al
    k=pm(cut,.5); al*=1-k
    L=lambda u,v:(x0+(x1-x0)*u,y0+(y1-y0)*u+v)
    def lay(m,c): 
        global out,al
        out=out*(1-m[...,None])+c*m[...,None]; al=np.maximum(al,m)
    gy=np.clip((Y-min(y0,y1))/52,0,1)[...,None]
    hold=[L(.02,-6),L(.98,-6),L(.94,14),L(.80,30),L(.97,30),L(.97,38),L(.03,38),L(.03,30),L(.20,30),L(.06,14)]
    lay(pm(hold),np.array([.97,.98,1.])*(1.02-.30*gy)); hole=pm([L(.36,8),L(.64,8),L(.72,28),L(.28,28)]); al*=1-hole*.0; lay(hole,np.array([.30,.05,.09])*np.ones((h,w,1)))
    bl=[L(-.04,36),L(1.04,36),L(1.05,44),L(1.0,51),L(.0,51),L(-.05,44)]
    lay(pm(bl),np.array([.72,.78,.84])*(1.25-.55*gy)); lay(pm([L(-.03,37),L(1.03,37),L(1.03,40),L(-.03,40)]),np.array([1.,1.,1.])*np.ones((h,w,1)))
# the pile of pucks under his raised foot
PX,RX,RY,TH=733,172,40,58
def pile():
    global out,al
    for i in range(4):
        cy=1318-i*TH; side=np.abs(X-PX)<RX; bot=cy+RY*np.sqrt(np.clip(1-((X-PX)/RX)**2,0,1)); top=cy-TH+RY*np.sqrt(np.clip(1-((X-PX)/RX)**2,0,1)); m=np.clip(bot-Y+.5,0,1)*np.clip(Y-(cy-TH)+.5,0,1)*side; an=np.arcsin(np.clip((X-PX)/RX,-1,1)); rb=G(.5+.5*np.sign(np.sin(an*52)),.7)*np.clip((.34-np.abs((Y-(cy-TH)-RY*np.sqrt(np.clip(1-((X-PX)/RX)**2,0,1)))/TH-.5))/.04+.5,0,1); sh=np.clip(.95-.55*np.sin(an)-.25*np.sin(an)**2,.25,1.3); v=np.clip((Y-top)/TH,0,1); band=np.clip((.18-np.abs(v-.5))/.03+.5,0,1); c=(.17+.085*rb)*sh; col=np.stack([c*.98,c*1.02,c*1.2],-1)
        col+=(np.exp(-((v-.07)/.05)**2)*.17*sh)[...,None]; col*=(1-.75*np.exp(-((v-1.)/.07)**2))[...,None]
        out=out*(1-m[...,None])+np.clip(col,0,1)*m[...,None]; al=np.maximum(al,m)
        e=((X-PX)/RX)**2+((Y-(cy-TH))/RY)**2; m=np.clip((1-e)*RY*.6+.5,0,1); f=.235+.10*np.clip(-(X-PX)/RX*.6+.3,0,1); col=np.stack([f*.98,f*1.02,f*1.18],-1)+(np.exp(-((e-.80)/.05)**2)*.10)[...,None]; out=out*(1-m[...,None])+np.clip(col,0,1)*m[...,None]; al=np.maximum(al,m)
shoeR=pm([(590,900),(905,900),(905,1040),(880,1044),(600,1052),(590,1040)],.6); keepc,keepa=out.copy(),al*shoeR
al*=1-pm([(480,1046),(985,1040),(985,1389),(480,1389)],.5)*(1-0); pile()
sh_=np.exp(-(((X-742)/120)**2+((Y-1100)/16)**2))*.55*(al>0); out=out*(1-sh_[...,None])
out=out*(1-keepa[...,None])+keepc*keepa[...,None]; al=np.maximum(al,keepa)
skate(618,1040,868,1040,1,[(0,0),(1,0),(1,1)]); al*=1-pm([(0,1312),(66,1314),(352,1304),(480,1240),(560,1240),(560,1389),(0,1389)],.5)*(X<PX-RX-1); skate(96,1306,334,1300,0,[(60,1316),(360,1304),(375,1389),(50,1389)])
sd=np.zeros_like(al)
for cx,cy,rx,ry,k in ((215,1356,170,13,.42),(PX,1362,175,13,.46)): sd=np.maximum(sd,k*np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)*1.6))
na=al+sd*(1-al); out=np.where(na[...,None]>1e-3,(out*al[...,None]+np.array([.05,.07,.14])*(sd*(1-al))[...,None])/np.maximum(na,1e-3)[...,None],0); al=na
R=Image.fromarray((np.clip(np.concatenate([out,al[...,None]],-1),0,1)*255).round().astype(np.uint8)); R.save('bolt-hockey.png')
W=Image.new('RGBA',R.size,'#e8edf5'); W.alpha_composite(R); W.convert('RGB').save('/tmp/bbh.jpg',quality=92)
