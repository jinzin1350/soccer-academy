# Pictures for the Night Docks: containers, a rusty roof, the bent door, windows of the hideout, houses at night, the night sky
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
I='/home/claude/cityplan/in/harbour/Sports-City-';blur=lambda a,s:cv2.GaussianBlur(a,(0,0),s);rs=np.random.default_rng(9)
def cut(im,q,w,h):
    k=im.shape[0]/700.;M=cv2.getPerspectiveTransform(np.float32(q)*k,np.float32([[0,0],[w,0],[w,h],[0,h]]));b=cv2.warpPerspective(im,M,(w,h),flags=cv2.INTER_CUBIC);return cv2.addWeighted(b,1.3,blur(b,1.6),-.3,0)
wf,hf,hb=[rd(I+f+'.png') for f in('66-Warehouse-Front','68-Container-Hideout-Front','69-Container-Hideout-Back')]
wr('wdoor',cut(wf,[(124,331),(347,343),(347,522),(124,512)],768,768),88)
W,H=512,342;L=[[(171,142),(271,146),(271,218),(171,211)],[(287,148),(405,152),(405,228),(287,220)],[(90,305),(204,308),(204,381),(90,373)],[(226,315),(335,318),(335,389),(226,382)],[(86,476),(175,480),(175,546),(86,538)],[(336,497),(434,503),(434,573),(336,565)]];R=np.zeros((1026,1024,3),np.uint8)
for i,q in enumerate(L): R[i//2*342:i//2*342+342,i%2*512:i%2*512+512]=cut(hf,q,W,H)
wr('cwins',R,88);q=cut(hf,[(220,486),(299,489),(299,584),(220,577)],512,640);m_=248;q=np.hstack([q[:,8:m_],q[:,8:m_][:,::-1]]);wr('ddoor',cv2.resize(q,(512,640)),88)
e=cut(hb,[(531-0,811-700),(629,795-700),(629,961-700),(531,985-700)],640,640).astype(np.float32);g=cv2.resize(e[72:632,62:640],(640,640)).mean(2);g=g/np.percentile(g,85);wr('cend',(np.dstack([g]*3)*214).clip(0,255).astype(np.uint8),86)
# corrugated plates, white, for any colour
n=512;x=np.mgrid[0:n,0:n][1]/n*8;f=np.abs((x%1)-.5)*2;h=np.clip((f-.30)/.22,0,1);h=h*h*(3-2*h);l=(.80+.16*h)*(.90+.14*noise(n,7,3)+.06*noise(n,60,4));ru=np.clip((noise(n,11,5)*.6+noise(n,70,6)*.4-.765)/.05,0,1)[...,None]*.5;im=np.dstack([l*236]*3)*(1-ru)+np.array([52,92,160],np.float32)*ru*(.7+.4*noise(n,90,7))[...,None];sh=np.gradient(h.astype(np.float32),axis=1)*9;im*=(1+sh.clip(-.22,.12))[...,None];wr('corr',im.clip(0,255).astype(np.uint8));wr('corr_n',norm(h.astype(np.float32),5.))
# the roof of the sheds: seams, blue grey, rust that ran down (u goes around, v along)
n=768;y,x=np.mgrid[0:n,0:n].astype(np.float32)/n;b=np.array([112,96,84],np.float32)*(.72+.34*noise(n,6,11)+.16*noise(n,50,12))[...,None];st=noise(n,18,13)[:,:1]*np.ones((1,n),np.float32);ru=np.clip((st*.55+noise(n,5,14)*.45+noise(n,40,15)*.2-.62)/.14,0,1)[...,None];im=b*(1-ru)+np.array([44,92,176],np.float32)*(.55+.6*noise(n,34,16))[...,None]*ru;s=np.exp(-(((y*6)%1-.5)/.035)**2)+.5*np.exp(-(((x*2)%1-.5)/.01)**2);im*=(1+.3*s-.35*np.roll(s,7,0))[...,None];wr('rroof',im.clip(0,255).astype(np.uint8));wr('rroof_n',norm(s.astype(np.float32),5.))
# a wall at night with some lights on
n=512;q=np.full((n,n,3),(58,46,40),np.uint8)
for i in range(4):
    for j in range(4):
        X,Y=i*128+38,j*128+30;on=rs.random()<.62;c=(90,176,255) if on else (74,58,46);cv2.rectangle(q,(X-5,Y-5),(X+57,Y+75),(80,66,58),-1);cv2.rectangle(q,(X,Y),(X+52,Y+70),c,-1)
        if on: cv2.rectangle(q,(X,Y+44),(X+52,Y+70),(60,138,230),-1);cv2.circle(q,(X+26,Y+24),12,(170,226,255),-1)
        cv2.line(q,(X+26,Y),(X+26,Y+70),(50,40,34),4);cv2.line(q,(X,Y+30),(X+52,Y+30),(50,40,34),3)
wr('nwing',blur(q.astype(np.float32),.8).astype(np.uint8))
# night
s=rd(O+'sky.webp').astype(np.float32);h,w=s.shape[:2];l=s.mean(2)/255;t=np.linspace(1,0,h)[:,None];cl=np.clip((l-.60)/.32,0,1)
def mixc(v,P): return np.stack([np.interp(v,[p[0] for p in P],[p[1][i] for p in P]) for i in range(3)],-1).astype(np.float32)
B_=mixc(t[:,0],[(0,(112,74,44)),(.10,(104,62,32)),(.35,(82,42,18)),(1,(46,20,8))])[:,None,:];C_=mixc(t[:,0],[(0,(128,92,68)),(.3,(112,76,54)),(1,(74,46,32))])[:,None,:];o=B_*(1-cl[...,None]*.8)+C_*cl[...,None]*.8*(.6+.5*l[...,None])
for _ in range(1100):
    yy=int(h*(1-rs.random()**.7)*.86);xx=int(rs.integers(0,w))
    if cl[yy,xx]<.25: v=float(rs.uniform(50,170));cv2.circle(o,(xx,yy),1 if rs.random()<.97 else 2,(v,v*.95,v*.85),-1,cv2.LINE_AA)
wr('sky4',o.clip(0,255).astype(np.uint8),90)
S=[cv2.resize(rd(O+k+'.webp'),(400,400)) for k in('wdoor','cwins','ddoor','cend','corr','rroof','nwing','sky4')];cv2.imwrite('/tmp/tx9.jpg',np.vstack([np.hstack(S[:4]),np.hstack(S[4:])]))
