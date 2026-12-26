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
def ball(cx,cy,r,yaw,pitch,roll,lw=.020,peb=1):
    x=(X-cx)/r; y=-(Y-cy)/r; d2=x*x+y*y; z=np.sqrt(np.clip(1-d2,0,1)); n=np.stack([x,y,z],-1); L=np.array([-.45,.62,.64]); L/=np.linalg.norm(L); df=np.clip(n@L,0,1)
    def R(ax,t): c,s=np.cos(t),np.sin(t); i,j=[(1,2),(2,0),(0,1)][ax]; M=np.eye(3); M[i,i]=c;M[j,j]=c;M[i,j]=-s;M[j,i]=s; return M
    b=n@(R(2,roll)@R(0,pitch)@R(1,yaw))
    tt=np.linspace(0,2*np.pi,720,endpoint=False); aa=.4; cu=np.stack([np.cos(tt)*(1-aa)+aa*np.cos(3*tt),np.sin(tt)*(1-aa)-aa*np.sin(3*tt),2*np.sqrt(aa*(1-aa))*np.sin(2*tt)],-1); cu/=np.linalg.norm(cu,axis=-1,keepdims=True)
    sm=d2<1.0; bs=b[sm]; dd=np.full(bs.shape[0],9.); ix=np.zeros(bs.shape[0],int)
    for a0 in range(0,bs.shape[0],20000):
        dt=bs[a0:a0+20000]@cu.T; ix[a0:a0+20000]=dt.argmax(1); dd[a0:a0+20000]=np.sqrt(np.maximum(0,2-2*dt.max(1)))
    tan=np.roll(cu,-1,0)-np.roll(cu,1,0); tan/=np.linalg.norm(tan,axis=-1,keepdims=True); arc=np.cumsum(np.linalg.norm(np.roll(cu,-1,0)-cu,axis=-1)); sd_=np.einsum('ij,ij->i',bs,np.cross(cu,tan)[ix])
    ph=(arc[ix]+(bs-cu[ix]*np.einsum('ij,ij->i',bs,cu[ix])[:,None]*0-cu[ix]).__mul__(tan[ix]).sum(1)+np.abs(sd_)*.75)/.105; fr=np.abs(ph-np.round(ph))*.105
    seam=np.clip((.0075-dd)/.004+.5,0,1)*.45; st=np.clip((.0145-fr)/.006+.5,0,1)*np.clip((.082-dd)/.008+.5,0,1)*np.clip((dd-.012)/.006,0,1)
    s=np.zeros_like(x); s[sm]=np.maximum(seam,st); s=s*np.clip(z*5,0,1)
    col=np.array([1.0,.985,.95]); sh=.62+.48*df; c=col*sh[...,None]; c=c+np.array([1,1,1])*(np.clip(n@((L+[0,0,1])/np.linalg.norm(L+[0,0,1])),0,1)**38*.16)[...,None]; c[...,2]+=.03*(1-z)
    rim=np.clip(1-z,0,1)**3*.35; c=c*(1-rim[...,None]*.6)+np.array([.85,.80,.78])*(rim*np.clip(x*.6+.3,0,1)*.7)[...,None]
    ink=np.array([.80,.10,.14])*(.55+.55*df)[...,None]; c=c*(1-s[...,None])+ink*s[...,None]; return np.clip(c,0,1),np.clip((1-np.sqrt(d2))*r+.5,0,1)
# kit colours: dark green to navy, lime to red. His hair and his eyes stay green
mx=rgb.max(-1); mn=rgb.min(-1); sat=(mx-mn)/np.maximum(mx,1e-4); r_,g_,b_=rgb[...,0],rgb[...,1],rgb[...,2]; hue=np.where(mx==g_,120+60*(b_-r_)/np.maximum(mx-mn,1e-4),np.where(mx==r_,60*(g_-b_)/np.maximum(mx-mn,1e-4),240+60*(r_-g_)/np.maximum(mx-mn,1e-4)))
green=np.clip((hue-46)/10,0,1)*np.clip((185-hue)/10,0,1)*np.clip((sat-.10)/.18,0,1); lime=np.clip((112-hue)/26,0,1)
navy=np.stack([mx*.34,mx*.52,np.minimum(1,mx*1.18+.02)],-1); org=np.stack([np.minimum(1,mx*1.0),mx*.13,mx*.18],-1); kit=navy*(1-lime[...,None])+org*lime[...,None]
hair=poly([(-140,520),(-60,-60),(420,-140),(1010,-60),(1014,150),(1000,196),(850,199),(700,218),(560,240),(430,274),(330,314),(250,345),(180,395),(128,440),(60,500),(-10,520)],HO,1.5)*(1-ball(Hx,Hy,Hr,0,0,0)[1]); keep=np.clip(hair+eyeL+eyeR,0,1); k=green*(1-keep); out=rgb*(1-k[...,None])+kit*k[...,None]
# the head
hb,hm=ball(Hx,Hy,Hr,YA,PI,RO,.016); hm=hm*(1-face)*(1-fist)*(1-np.clip(band,0,1)); sh=1-.38*np.clip(G(np.clip(band,0,1),9)*1.4*(Y>200),0,1)-.22*np.clip(G(face,7)*(1-face)*1.2,0,1); hb=hb*sh[...,None]; out=out*(1-hm[...,None])+hb*hm[...,None]
# socks instead of shin pads
def sock(p,a0,a1,wd):
    global out
    m=poly(p,FO,1.0); a0=np.array(a0)/2+FO; a1=np.array(a1)/2+FO; d=a1-a0; L=np.linalg.norm(d); d/=L; px,py=X-a0[0],Y-a0[1]; t=(px*d[0]+py*d[1])/L; s=(px*-d[1]+py*d[0])/wd; sh=np.clip(.62+.38*np.sqrt(np.clip(1-s*s,0,1))-.16*s,.3,1.1); c=np.array([.10,.19,.38])*sh[...,None]*1.15
    for t0,t1,cc in ((.13,.21,(.86,.13,.18)),(.27,.35,(1,1,1))): q=np.clip((t-t0)*L,0,1)*np.clip((t1-t)*L,0,1); c=c*(1-q[...,None])+np.array(cc)*sh[...,None]*q[...,None]
    c*=(1+.05*np.sin(s*22))[...,None]; out=out*(1-m[...,None])+np.clip(c,0,1)*m[...,None]
sock([(395,300),(560,330),(572,345),(572,515),(480,740),(462,770),(400,738),(330,712),(282,706),(300,500),(305,400),(350,340)],(478,310),(365,730),78); sock([(1186,14),(1400,22),(1404,60),(1392,130),(1345,268),(1300,268),(1230,286),(1180,318),(1130,318),(1150,120),(1160,60)],(1290,10),(1235,300),66)
# a flat rubber sole, no studs
def flat(p,low):
    global out,al
    m=poly(p,FO,.7); ys=(Y-FO[1])*2; c=np.clip(1.02-(ys-low[0])/(low[1]-low[0])*.30,.6,1)[...,None]*np.array([.97,.97,.98]); out=out*(1-m[...,None])+c*m[...,None]; al=np.maximum(al,m)
studs=(poly([(0,1080),(60,1100),(345,1098),(430,1066),(505,1056),(560,1010),(560,1170),(0,1170)],FO,.5)>.5)&(sat>.45)&(lime>.4); al[studs]=0
flat(smooth([(2,1030),(8,1078),(50,1112),(200,1122),(345,1114),(425,1084),(505,1074),(534,1030),(533,985),(500,1022),(405,1040),(340,1066),(200,1074),(60,1068)],2),(1040,1125))
bb,bm=ball(Bx,By,Br,.5,.25,-.35,.026); shoe=poly([(1000,480),(1040,500),(1100,512),(1200,512),(1300,508),(1400,512),(1560,500),(1660,440),(1000,300)],FO); bm=bm*(1-shoe); cs=1-.45*np.clip(1-((Y-FO[1])*2-505)/70,0,1)*np.clip(1-np.abs((X-FO[0])*2-1320)/330,0,1); bb=bb*cs[...,None]; out=out*(1-bm[...,None])+bb*bm[...,None]; al=np.maximum(al,bm)
st2=(poly([(1050,530),(1380,540),(1600,525),(1600,580),(1050,580)],FO,.5)>.5)&(bm<.4)&(sat>.45)&(lime>.4); al[st2]=0
flat(smooth([(1036,468),(1040,512),(1075,548),(1200,552),(1380,556),(1550,548),(1592,505),(1598,462),(1560,488),(1400,500),(1200,498),(1080,486)],2),(480,560))
soleL=poly(smooth([(2,1030),(8,1078),(50,1112),(200,1122),(345,1114),(425,1084),(505,1074),(534,1030),(533,900),(0,900)],2),FO,.7); keepb=np.clip(np.maximum(bm,soleL),0,1); g=(Y>1290)*1.; al=np.where(g>0,np.minimum(al,keepb),al)
sd=np.zeros_like(al)
for cx,cy,rx,ry,k in ((215,1346,170,16,.42),(725,1356,130,15,.46)): sd=np.maximum(sd,k*np.exp(-(((X-cx)/rx)**2+((Y-cy)/ry)**2)*1.6))
na=al+sd*(1-al); out=np.where(na[...,None]>1e-3,(out*al[...,None]+np.array([.05,.07,.14])*(sd*(1-al))[...,None])/np.maximum(na,1e-3)[...,None],0); al=na
R=Image.fromarray((np.clip(np.concatenate([out,al[...,None]],-1),0,1)*255).round().astype(np.uint8)); R.save('bolt-baseball.png')
W=Image.new('RGBA',R.size,'#e8edf5'); W.alpha_composite(R); W.convert('RGB').save('/tmp/bba.jpg',quality=92)
