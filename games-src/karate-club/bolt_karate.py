# Bolt in a karate gi: a red head, a black headband, white trousers, a black belt, bare feet, one foot on a stack of boards.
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
Hx,Hy,Hr=462,413.5,312; Bx,By,Br=725,1190.5,169
def ball(cx,cy,r,yaw,pitch,roll,lw=.020,peb=1):
    x=(X-cx)/r; y=-(Y-cy)/r; d2=x*x+y*y; z=np.sqrt(np.clip(1-d2,0,1)); n=np.stack([x,y,z],-1); L=np.array([-.45,.62,.64]); L/=np.linalg.norm(L); df=np.clip(n@L,0,1)
    def R(ax,t): c,s=np.cos(t),np.sin(t); i,j=[(1,2),(2,0),(0,1)][ax]; M=np.eye(3); M[i,i]=c;M[j,j]=c;M[i,j]=-s;M[j,i]=s; return M
    b=n@(R(2,roll)@R(0,pitch)@R(1,yaw)); q=np.hypot(np.abs(b[...,0])-1.28,b[...,2]); d=np.minimum(np.minimum(np.abs(b[...,0]),np.abs(b[...,1])),np.abs(q-.86)); e=np.maximum(z,.16); s=1-np.clip((d-lw*.7)/(lw*.6),0,1); s=s*np.clip(z*5,0,1)
    s=s*0; col=np.array([1.0,1.0,1.0]); sh=.60+.52*df; c=col*sh[...,None]; c=c+np.array([1,1,1])*(np.clip(n@((L+[0,0,1])/np.linalg.norm(L+[0,0,1])),0,1)**38*.30)[...,None]; c[...,2]+=.05*(1-z)
    rim=np.clip(1-z,0,1)**3*.35; c=c*(1-rim[...,None]*.6)+np.array([.75,.80,.9])*(rim*np.clip(x*.6+.3,0,1)*.7)[...,None]
    u=np.arctan2(b[...,2],b[...,0])*30; v=b[...,1]*48; g=np.cos(u*3.14)*np.cos(v*3.14); c*=1+.030*g[...,None]*peb*np.clip(z*2-.3,0,1)[...,None]; ink=np.array([.10,.06,.05]); c=c*(1-s[...,None])+ink*s[...,None]; hl=np.roll(s,(2,2),(0,1))*(1-s)*.18; c+=hl[...,None]; return np.clip(c,0,1),np.clip((1-np.sqrt(d2))*r+.5,0,1)
# kit colours: dark green to navy, lime to orange. His hair and his eyes stay green
mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/np.maximum(mx,1e-4); r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]; hue=np.where(mx==g_,120+60*(b_-r_)/np.maximum(mx-mn,1e-4),np.where(mx==r_,60*(g_-b_)/np.maximum(mx-mn,1e-4),240+60*(r_-g_)/np.maximum(mx-mn,1e-4)))
green=np.clip((hue-46)/10,0,1)*np.clip((185-hue)/10,0,1)*np.clip((sat-.10)/.18,0,1); lime=np.clip((112-hue)/26,0,1)
navy=np.stack([mx*.34,mx*.35,mx*.38],-1); org=np.stack([np.minimum(1,mx*1.0),mx*.14,mx*.17],-1); kit=navy*(1-lime[...,None])+org*lime[...,None]
hair=poly([(-140,520),(-60,-60),(420,-140),(1010,-60),(1014,150),(1000,196),(850,199),(700,218),(560,240),(430,274),(330,314),(250,345),(180,395),(128,440),(60,500),(-10,520)],HO,1.5)*(1-ball(Hx,Hy,Hr,0,0,0)[1]); keep=np.clip(hair+eyeL+eyeR,0,1); k=green*(1-keep); out=rgb*(1-k[...,None])+kit*k[...,None]
# the head
hb,hm=ball(Hx,Hy,Hr,-.30,.52,.10,.016); hm=hm*(1-face)*(1-fist)*(1-np.clip(band,0,1)); sh=1-.38*np.clip(G(np.clip(band,0,1),9)*1.4*(Y>200),0,1)-.22*np.clip(G(face,7)*(1-face)*1.2,0,1); hb=hb*sh[...,None]; out=out*(1-hm[...,None])+hb*hm[...,None]

from scipy.ndimage import distance_transform_edt as DT
def soft(p,n=2,o=(0,0)): return poly(smooth([(x*2,y*2) for x,y in p],n),o,.7)
# a flat shape gets a round body: height from the distance to its edge, light from the upper left
def puff(m,col,r=60,amb=.62,dif=.46,bump=None,rim=.10,lim=1):
    global out,al
    d=DT(m>.5); u=np.clip(d/r,0,1); z=np.sqrt(1-(1-u)**2)*r*.9
    if bump is not None: z=z+bump
    z=G(z,1.6); gy,gx=np.gradient(z); n=np.stack([-gx,-gy,np.ones_like(z)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True); L=np.array([-.42,-.62,.66]); L/=np.linalg.norm(L); df=np.clip(n@L,0,1); sh=amb+dif*df; c=np.array(col)*sh[...,None]; c+=(np.clip(-n[...,1],0,1)**2*rim)[...,None]*np.array([.9,.95,1]); c=c-np.array([.10,.08,.04])*(np.clip(n[...,1],0,1)**1.5)[...,None]
    k=np.clip(m,0,1)*lim; out=out*(1-k[...,None])+np.clip(c,0,1)*k[...,None]; al=np.maximum(al,k)
def shade(m,v,blur=8):
    global out; out=out*(1-np.clip(G(m,blur),0,1)*v)[...,None]
def line(p,wd,blur=.6):
    im=Image.new('L',(w*2,h*2),0); ImageDraw.Draw(im).line([(x*2,y*2) for x,y in smooth_open(p)],fill=255,width=int(wd*2),joint='curve'); return G(np.asarray(im.resize((w,h),Image.BOX)).astype(np.float32)/255,blur)
def smooth_open(p,n=4):
    p=np.array(p,float)
    for _ in range(n): q=np.stack([.75*p[:-1]+.25*p[1:],.25*p[:-1]+.75*p[1:]],1).reshape(-1,2); p=np.vstack([p[:1],q,p[-1:]])
    return [tuple(x) for x in p]
hands=np.clip(fist,0,1)
# everything below the head goes: shorts, socks, boots and the ball are painted new
low=((Y>640)&(hm<.5)&(fist<.5)&~((X<330)&(Y<812))&~((X>730)&(Y<690)))|((Y>812)); al[low&(hm<.5)]=0; al[(Y>640)&(X>735)&(Y<700)]=0
al[(sat>.12)&(fist<.3)&(X<345)&(Y>705)&(hm<.5)&((X>300)|(Y>812))]=0
# a stack of three boards
WD=np.array([.86,.62,.35])
for i,(x0,x1,y0,y1) in enumerate(((566,902,1226,1316),(584,886,1146,1232),(572,896,1062,1150))):
    m=poly([(x0*2+10,y0*2),(x1*2-10,y0*2),(x1*2,y0*2+10),(x1*2,y1*2-10),(x1*2-10,y1*2),(x0*2+10,y1*2),(x0*2,y1*2-10),(x0*2,y0*2+10)],(0,0),.7); gr=np.sin(Y*.42+i*2+3*np.sin(X*.012+i*3)+1.2*np.sin(X*.035+Y*.02))*.5+np.sin(Y*1.3+2*np.sin(X*.02+i))*.25; puff(m,WD*(1-.05*i%2),14,.80,.26,None,.06); k=m[...,None]*.09*gr[...,None]; out=np.clip(out*(1+k),0,1); top=np.clip(1-np.abs(Y-y0-5)/7,0,1)*m; out=out+top[...,None]*.13*np.array([1,.9,.7]); shade(poly([(x0*2,y0*2-4),(x1*2,y0*2-4),(x1*2,y0*2+14),(x0*2,y0*2+14)],(0,0))*(i<2)*m,.35,4)
crack=line([(742,1064),(728,1092),(748,1112),(734,1150)],5); out=out*(1-crack[...,None]*.75)
# feet: heel, instep and toes
SK=(.93,.925,.93)
def foot(parts,toes,r):
    for p in parts: puff(soft(p),SK,r,.60,.46,None,.10)
    for (x,y,a,b) in toes:
        m=np.clip((1-np.hypot((X-x)/a,(Y-y)/b))*min(a,b)+.5,0,1); shade(m*0+np.clip((1-np.hypot((X-x)/(a+3),(Y-y)/(b+3)))*8,0,1)*(1-m),.30,1.2); puff(m,SK,min(a,b)*.95,.60,.46,None,.10)
foot([[(242,1140),(330,1150),(352,1210),(350,1290),(318,1338),(230,1345),(140,1346),(96,1330),(104,1290),(160,1246),(214,1206)]],[(238,1326,21,19),(202,1330,22,20),(166,1332,23,21),(128,1328,27,25)],52)
foot([[(655,930),(765,925),(800,965),(850,1000),(886,1030),(880,1062),(800,1070),(690,1070),(628,1064),(612,1030),(624,980)]],[(782,1052,20,18),(812,1054,20,18),(842,1053,21,19),(874,1046,25,23)],44)
# the trousers, with folds
F1=[line(p,5,3.5) for p in ([(470,740),(420,820),(330,860)],[(500,770),(470,860),(380,930)],[(300,980),(350,1010),(400,1000)],[(268,1060),(320,1085),(372,1060)],[(262,1110),(320,1126),(360,1115)])]; F2=[line(p,5,3.5) for p in ([(560,740),(640,730),(730,760)],[(660,840),(710,850),(790,815)],[(650,890),(710,905),(785,880)],[(650,790),(720,790),(790,760)])]
WH=(1.0,1.0,.99)
puff(soft([(545,690),(640,672),(730,672),(800,715),(818,780),(806,860),(812,940),(800,962),(720,972),(642,962),(632,945),(640,870),(622,812),(596,842),(560,848)]),WH,70,.60,.47,-14*sum(F2),.05)
puff(soft([(296,735),(330,690),(560,690),(590,760),(560,842),(500,850),(440,930),(405,1030),(392,1130),(396,1168),(380,1180),(300,1180),(222,1166),(214,1150),(236,1060),(256,940),(272,830)]),WH,78,.60,.47,-14*sum(F1),.05)
for p in ([(222,1146),(300,1162),(394,1158)],[(222,1138),(300,1154),(394,1150)],[(640,948),(720,958),(806,946)],[(640,940),(720,950),(806,938)]): out=out*(1-line(p,1.6,.5)[...,None]*.28)
sh=np.clip(1-np.hypot((X-Hx)/330,(Y-Hy)/330),0,1)*0; 
shade(np.clip((np.sqrt((X-Hx)**2+(Y-Hy)**2)<Hr+34).astype(np.float32)-hm,0,1)*(Y>640),.42,10)
# the ball of his body stays in front of the trousers
out=out*(1-(hm*1.)[...,None])+(hb*hm[...,None]); 
# the belt, round the lower part of the body, with a knot and two ends
t=np.linspace(-1,1,60); up=[(462+226*x,624+62*np.sqrt(max(0,1-x*x))) for x in t]; dn=[(462+206*x,668+68*np.sqrt(max(0,1-x*x))) for x in t[::-1]]
BK=(.17,.17,.19); shade(poly([(x*2,(y+12)*2) for x,y in up+dn],(0,0)),.35,7); bm=poly([(x*2,y*2) for x,y in up+dn],(0,0),.7); puff(bm,BK,20,.62,.75,None,.10)
for q in (.33,.66): out=out*(1-line([(462+(236-31*q)*x,622+46*q+(62+6*q)*np.sqrt(max(0,1-x*x))) for x in np.linspace(-.97,.97,24)],1.3,.4)[...,None]*.45)
for p in ([(486,716),(520,722),(560,850),(576,900),(528,914),(508,850)],[(470,716),(440,722),(404,858),(396,914),(448,922),(462,850)]): shade(soft([(x+5,y+8) for x,y in p],1),.40,6); puff(soft(p,1),BK,18,.62,.75,None,.10)
G1=(.86,.68,.24)
for p in ([(562,872),(568,886),(524,898),(520,884)],[(402,880),(401,894),(452,899),(453,885)]): m=poly([(x*2,y*2) for x,y in p],(0,0),.5); out=out*(1-m[...,None])+np.array(G1)*m[...,None]
puff(soft([(440,690),(478,682),(520,690),(528,722),(510,744),(476,750),(446,742),(434,716)]),(.20,.20,.22),24,.62,.8,None,.12)
# his fist stays in front
O=np.asarray(A).astype(np.float32)/255; fk=(fist>.5)&(O[...,3]>.5)&(sat<.16)&(X<345); fk=G(fk.astype(np.float32),.6)*O[...,3]; out=out*(1-fk[...,None])+rgb*fk[...,None]; al=np.maximum(al,fk)
sd=np.zeros_like(al)
for cx,cy,rx,ry,k in ((225,1348,170,15,.42),(734,1318,210,15,.46)): sd=np.maximum(sd,k*np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)*1.6))
na=al+sd*(1-al); out=np.where(na[...,None]>1e-3,(out*al[...,None]+np.array([.05,.05,.07])*(sd*(1-al))[...,None])/np.maximum(na,1e-3)[...,None],0); al=na
R=Image.fromarray((np.clip(np.concatenate([out,al[...,None]],-1),0,1)*255).round().astype(np.uint8)); R.save('bolt-karate.png')
W=Image.new('RGBA',R.size,'#cfd4db'); W.alpha_composite(R); W.convert('RGB').save('/tmp/bk.jpg',quality=92)
