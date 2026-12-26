# Bolt in his basketball kit, painted over the football picture: the head and the ball become basketballs, the kit navy and orange, flat soles and socks.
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
# a leather football seen from the side: half height r, length k*r, axis tilted by t, laces at angle la around the axis (0 = to us, + up)
def ball(cx,cy,r,t,k=1.3,la=None,lw=.02,s0_=.655,s1_=.775,ex=.74):
    c0,s0=np.cos(t),np.sin(t); x=(X-cx)/r; y=-(Y-cy)/r; u=x*c0+y*s0; v=-x*s0+y*c0; q=np.clip(1-(u/k)**2,1e-6,1); rad=q**ex; dr=ex*q**(ex-1)*(-2*u/k**2); dr=np.clip(dr,-3,3); e=v/np.maximum(rad,1e-3); z=np.sqrt(np.clip(1-e*e,0,1)); nl=np.sqrt(1+dr*dr); nu,nv,nz=-dr/nl,e/nl,z/nl; n=np.stack([nu*c0-nv*s0,nu*s0+nv*c0,nz],-1)
    L=np.array([-.45,.62,.64]); L/=np.linalg.norm(L); g=n@L; df=np.clip(g+NZ*.035,0,1); H=L+[0,0,1]; H/=np.linalg.norm(H); sp=np.clip(n@H+NZ*.004,0,1)**26*.30
    col=np.zeros(x.shape+(3,))+np.array([.66,.33,.17]); sh=(.40+.72*df)[...,None]; c=col*sh
    ub=u+.05*z*np.sign(u)
    m=np.clip((np.abs(ub)-k*s0_)/.012+.5,0,1)*np.clip((k*s1_-np.abs(ub))/.012+.5,0,1); c=c*(1-m[...,None])+np.array([.98,.97,.94])*(.55+.52*df)[...,None]*m[...,None]
    ph=np.arctan2(e,z)
    for a in (-1.0,.95): sm=np.clip(1-np.abs(ph-a)*rad/lw,0,1)*(np.abs(u)<k*.985); c=c*(1-.55*sm[...,None])
    if la is not None:
        d=(ph-la)*rad; w1=np.array([1,1,.97])*(.60+.45*df)[...,None]; lc=np.clip((.018-np.abs(d))/.012+.5,0,1)*np.clip((.40-np.abs(u))/.012+.5,0,1)
        for uu in np.linspace(-.34,.34,7): lc=np.maximum(lc,np.clip((.021-np.abs(u-uu))/.012+.5,0,1)*np.clip((.105-np.abs(d))/.012+.5,0,1))
        sd=G(lc,3); c=c*(1-.35*sd[...,None]); c=c*(1-lc[...,None])+w1*lc[...,None]
    c=c+np.array([1,.9,.8])*sp[...,None]; rim=np.clip(1-z,0,1)**3*.30; c=c*(1-rim[...,None]*.6)+np.array([.55,.42,.55])*(rim*np.clip(x*.6+.3,0,1)*.8)[...,None]
    d=(rad-np.abs(v))/np.sqrt(1+dr*dr)*r; d=np.where(np.abs(u)<k,d,-9.); return np.clip(c,0,1),np.clip(d+.5,0,1)
# kit colours: dark green to navy, lime to red. His hair and his eyes stay green
mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/np.maximum(mx,1e-4); r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]; hue=np.where(mx==g_,120+60*(b_-r_)/np.maximum(mx-mn,1e-4),np.where(mx==r_,60*(g_-b_)/np.maximum(mx-mn,1e-4),240+60*(r_-g_)/np.maximum(mx-mn,1e-4)))
green=np.clip((hue-46)/10,0,1)*np.clip((185-hue)/10,0,1)*np.clip((sat-.10)/.18,0,1); lime=np.clip((112-hue)/26,0,1)
navy=np.stack([mx*.68,mx*.30,np.minimum(1,mx*1.28+.03)],-1); org=np.stack([np.minimum(1,mx*1.02),mx*.76,mx*.14],-1); kit=navy*(1-lime[...,None])+org*lime[...,None]
hair=poly([(-140,520),(-60,-60),(420,-140),(1010,-60),(1014,150),(1000,196),(850,199),(700,218),(560,240),(430,274),(330,314),(250,345),(180,395),(128,440),(60,500),(-10,520)],HO,1.5)*(1-ball(Hx,Hy,Hr,.20,1.005,ex=.5)[1]); keep=np.clip(hair+eyeL+eyeR,0,1); k=green*(1-keep); out=rgb*(1-k[...,None])+kit*k[...,None]
# the head
hb,hm=ball(Hx,Hy,Hr,.20,1.005,ex=.5,lw=.012,s0_=.76,s1_=.87); hm=hm*(1-face)*(1-fist)*(1-np.clip(band,0,1)); sh=1-.38*np.clip(G(np.clip(band,0,1),9)*1.4*(Y>200),0,1)-.22*np.clip(G(face,7)*(1-face)*1.2,0,1); hb=hb*sh[...,None]; out=out*(1-hm[...,None])+hb*hm[...,None]
# socks instead of shin pads
def sock(p,a0,a1,wd):
    global out
    m=poly(p,FO,1.0); a0=np.array(a0)/2+FO; a1=np.array(a1)/2+FO; d=a1-a0; L=np.linalg.norm(d); d/=L; px,py=X-a0[0],Y-a0[1]; t=(px*d[0]+py*d[1])/L; s=(px*-d[1]+py*d[0])/wd; sh=np.clip(.62+.38*np.sqrt(np.clip(1-s*s,0,1))-.16*s,.3,1.1); c=np.array([.27,.12,.50])*sh[...,None]*1.15
    for t0,t1,cc in ((.13,.21,(1,.76,.14)),(.27,.35,(1,1,1))): q=np.clip((t-t0)*L,0,1)*np.clip((t1-t)*L,0,1); c=c*(1-q[...,None])+np.array(cc)*sh[...,None]*q[...,None]
    c*=(1+.05*np.sin(s*22))[...,None]; out=out*(1-m[...,None])+np.clip(c,0,1)*m[...,None]
sock([(395,300),(560,330),(572,345),(572,515),(480,740),(462,770),(400,738),(330,712),(282,706),(300,500),(305,400),(350,340)],(478,310),(365,730),78); sock([(1186,14),(1400,22),(1404,60),(1392,130),(1345,268),(1300,268),(1230,286),(1180,318),(1130,318),(1150,120),(1160,60)],(1290,10),(1235,300),66)
from scipy.ndimage import binary_closing as CL,binary_opening as OP
st2=(poly([(1030,500),(1380,500),(1620,480),(1620,590),(1030,590)],FO,.5)>.5)&(sat>.45)&(((lime>.35)&(mx>.35))|((Y-FO[1])*2<532)&(mx<.5)); st2=OP(CL(st2,iterations=2),iterations=2); st2&=~((sat<.45)&(mx>.42)); st2&=al>.6; st2=OP(st2,iterations=1); st2=G(st2.astype(np.float32),.8)
bb,bm=ball(Bx,By,Br,.10,1.40,.42,.016); shoe=poly([(1000,480),(1040,500),(1100,512),(1200,512),(1300,508),(1400,512),(1560,500),(1660,440),(1000,300)],FO); bm=bm*(1-np.maximum(shoe,st2)); cs=1-.45*np.clip(1-((Y-FO[1])*2-505)/80,0,1)*np.clip(1-np.abs((X-FO[0])*2-1320)/330,0,1); bb=bb*cs[...,None]; out=out*(1-bm[...,None])+bb*bm[...,None]; al=np.maximum(al,bm)
left=np.clip((400-X)/60,0,1)*np.clip((1375-Y)/8,0,1); keepb=np.clip(np.maximum(bm,left),0,1); g=(Y>1290)*1.; al=np.where(g>0,np.minimum(al,keepb),al)
sd=np.zeros_like(al)
for cx,cy,rx,ry,k in ((215,1346,170,16,.42),(725,1362,150,14,.46)): sd=np.maximum(sd,k*np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)*1.6))
na=al+sd*(1-al); out=np.where(na[...,None]>1e-3,(out*al[...,None]+np.array([.05,.07,.14])*(sd*(1-al))[...,None])/np.maximum(na,1e-3)[...,None],0); al=na
R=Image.fromarray((np.clip(np.concatenate([out,al[...,None]],-1),0,1)*255).round().astype(np.uint8)); R.save('bolt-flag.png')
W=Image.new('RGBA',R.size,'#e8edf5'); W.alpha_composite(R); W.convert('RGB').save('/tmp/bba.jpg',quality=92)
