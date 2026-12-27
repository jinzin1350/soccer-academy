# Pictures for Home Hills: rooms behind windows, the blue door, the round window, boards that overlap, bark, a view
exec(open('/home/claude/world/tools/tex.py').read().split('# ---- roof tiles')[0]); exec(open('/home/claude/world/tools/tex2.py').read().split('# the painted walls')[0].split('\n',2)[2])
I='/home/claude/cityplan/in/homes/';blur=lambda a,s:cv2.GaussianBlur(a,(0,0),s);rs=np.random.default_rng(8)
def cut(im,q,w,h):
    k=im.shape[0]/1254;M=cv2.getPerspectiveTransform(np.float32(q)*k,np.float32([[0,0],[w,0],[w,h],[0,h]]));b=cv2.warpPerspective(im,M,(w,h),flags=cv2.INTER_CUBIC);return cv2.addWeighted(b,1.3,blur(b,1.6),-.3,0)
a,b,c=[rd(I+f+'.png') for f in('63-champion-front','64-champion-back','59-cabin-front')];d=rd(I+'60-cabin-back.png')
W,H=512,342;L=[(b,[(133,557),(417,588),(417,770),(133,738)]),(b,[(512,597),(766,623),(766,806),(512,778)]),(b,[(131,786),(417,820),(417,1020),(131,984)]),(b,[(513,829),(770,858),(770,1066),(513,1033)]),(a,[(750,823),(966,832),(966,1028),(750,1019)]),(a,[(484,531),(813,562),(813,762),(484,715)])]
R=np.zeros((1026,1024,3),np.uint8)
for i,(m,q) in enumerate(L): R[i//2*342:i//2*342+342,i%2*512:i%2*512+512]=cut(m,q,W,H)
wr('rooms',R,88)
R=np.hstack([cut(a,[(138,266),(388,272),(388,662),(138,640)],512,1024),cut(a,[(136,700),(388,714),(388,1000),(136,968)],512,1024)]);wr('rooms2',R,88)
wr('bdoor',cut(c,[(271,588),(409,588),(409,960),(271,952)],384,900),88)
k=d.shape[0]/700.;cx_,cy_,r=247.5*k,369*k,65*k;q=d[int(cy_-r*1.10):int(cy_+r*1.10),int(cx_-r*.92):int(cx_+r*.92)];wr('rwin',cv2.resize(q,(640,640),interpolation=cv2.INTER_CUBIC),88)
q=cut(c,[(960,586),(996,580),(996,756),(960,764)],192,512);wr('cwin',np.hstack([q[:,::-1],q]),88)
v=rd(I+'58-hill.png');k=v.shape[1]/1672.;v=v[int(250*k):int(560*k),int(845*k):int(1195*k)];v=cv2.resize(v,(896,794),interpolation=cv2.INTER_CUBIC);wr('view',cv2.addWeighted(v,1.25,blur(v,2),-.25,0),88)
# boards that lap over each other: 8 in 2.4 m
n=768;w=rd(A+'plank.webp');g=cv2.resize(cv2.cvtColor(w,cv2.COLOR_BGR2GRAY),(n,n)).astype(np.float32);g=g/g.mean();h=np.zeros((n,n),np.float32);im=np.zeros((n,n,3),np.float32);R=8;s=n//R
for i in range(R):
    y=np.linspace(0,1,s)[:,None];o=int(rs.integers(0,n));st=np.roll(np.roll(g,o,1),int(rs.integers(0,n)),0)[i*s:(i+1)*s];gr=np.sin((y*9+noise(n,6,i+3)[:s]*5)*2.2)*.05+noise(n,3,i+30)[:s]*.10;t=(.93+.14*rs.random());lum=(t*(.80+.22*st+gr))*(1-.55*np.exp(-(y/.07)**2))*(.90+.16*y);im[i*s:(i+1)*s]=lum[...,None]*np.array([92,168,222],np.float32);h[i*s:(i+1)*s]=y*.9
wr('lap',im.clip(0,255).astype(np.uint8));wr('lap_n',norm(blur(h,.8),3.))
# bark: long ropes that run up
n=768;y,x=np.mgrid[0:n,0:n].astype(np.float32)/n;wx=noise(n,4,5)*.16+noise(n,10,6)*.05;u=(x+wx)*9;f=np.abs((u%1)-.5)*2;f2=np.abs(((x*22+noise(n,8,7)*1.6)%1)-.5)*2;cr=np.clip((noise(n,26,8)*.6+noise(n,70,9)*.4-.40)*3,0,1);hh=(1-f**2.2)*.62+(1-f2**2)*.24+cr*.16;hh=blur(np.tile(hh.astype(np.float32),(3,3)),1.2)[n:2*n,n:2*n];ms=np.clip((noise(n,5,14)*.6+noise(n,24,15)*.4-.56)*5,0,1)[...,None];c=np.array([92,130,172],np.float32)*(.46+.80*hh)[...,None]*(.9+.2*noise(n,90,10))[...,None];c=c*(1-ms*.55)+np.array([52,112,104],np.float32)*(.4+.8*hh)[...,None]*ms*.55;wr('bark',c.clip(0,255).astype(np.uint8));wr('bark_n',norm(hh.astype(np.float32),7.))
S=[cv2.resize(rd(O+k+'.webp'),(400,400)) for k in('rooms','rooms2','bdoor','rwin','cwin','view','lap','bark')];cv2.imwrite('/tmp/tx8.jpg',np.vstack([np.hstack(S[:4]),np.hstack(S[4:])]))
# field stones, light and warm
f=rd(O+'fstone.webp').astype(np.float32);g=f.mean(2,keepdims=True);f=(g*.62+f*.38)*np.array([.90,1.02,1.12],np.float32)*1.42+14;wr('cstone',f.clip(0,255).astype(np.uint8));wr('cstone_n',rd(O+'fstone_n.webp'))
# the evening: blue above, rose and gold near the hills
s=rd(O+'sky.webp').astype(np.float32);h,w=s.shape[:2];l=(s.mean(2)/255)[...,None];t=np.linspace(1,0,h)[:,None,None];cl=np.clip((l-.62)/.30,0,1)   # t 0 low, 1 high
def mixc(v,P): return np.stack([np.interp(v,[p[0] for p in P],[p[1][i] for p in P]) for i in range(3)],-1).astype(np.float32)
base=mixc(t[...,0],[(0,(196,212,255)),(.10,(196,200,250)),(.24,(226,190,226)),(.45,(236,190,176)),(.75,(228,164,122)),(1,(216,142,98))]);cloud=mixc(t[...,0],[(0,(214,226,255)),(.2,(212,220,255)),(.5,(232,226,255)),(1,(250,240,246))])
o=base*(1-cl*.85)+cloud*cl*.85;o*=(.93+.10*(l-.7));wr('sky3',o.clip(0,255).astype(np.uint8),88);cv2.imwrite('/tmp/sk3.jpg',cv2.resize(np.vstack([s,o]).clip(0,255).astype(np.uint8),(1400,900)))
