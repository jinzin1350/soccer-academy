import sys,time; sys.path.insert(0,'/home/claude/world/tools'); t0=time.time()
import importlib; ZN_=sys.argv[1]; Z=importlib.import_module({'central':'far'}.get(ZN_,ZN_)); from geo import *; g,col,fl,marks=Z.g,Z.col,Z.fl,Z.marks; import trimesh, cv2, embreex
from embreex import rtcore_scene as rc; from embreex.mesh_construction import TriangleMesh
ALB=dict(plain=.8,stone=.62,rough=.50,brick=.30,plaster=.75,cobble=.42,pave=.42,slabs=.42,roof=.32,window=.2,winB=.2,shutter=.2,door=.2,shopA=.3,inside=.3,clay=.5,wood=.5,copper=.45,forest=.12,grass=.18,metal=.5,clock=.8,screen=.05,wing=.8,sand=.5,mural=.35,court=.3,pitch=.2,clad=.12,seat=.15,trainA=.3,trainB=.3,stadA=.2,sedum=.2,gtile=.18,shoji=.6,pdoor=.12,moss=.28,lwin=.2,steel=.09,conc=.42,hwood=.42,seam=.08,seatb=.12,hmural=.3,hfloor=.2,snow=.82,cliff=.16,ice=.40,fstone=.24,psnow=.62,ptile=.7,bmetal=.2,slate=.12,lead=.15,cdoor=.15,cwing=.3,rooms=.3,rooms2=.3,bdoor=.15,rwin=.3,cwin=.3,view=.4,lap=.5,bark=.16,cstone=.42,wdoor=.1,cwins=.3,ddoor=.2,cend=.4,corr=.5,rroof=.14,nwing=.1,seatw=.45,st1=.25,st2=.25,st3=.25,st4=.25,st5=.3,st6=.3,sfloor=.7)
RAT=dict(clad=(.4,1.3,.8),seat=(.4,1.3,.8),sedum=(.9,1.2,.4),mural=(1.2,.9,.7),roof=(1.4,.8,.55),brick=(1.4,.75,.6),forest=(.7,1.2,.6),grass=(.7,1.2,.5),copper=(1.5,.9,.6))
SUN=np.array(getattr(Z,'SUN',[-.52,.78,.42]));SUN/=np.linalg.norm(SUN); SKY=np.array(getattr(Z,'SKY',[.62,.80,1.05]));HOR=np.array(getattr(Z,'HOR',[.95,.97,1.0])); SUNC=np.array(getattr(Z,'SUNC',[1.,.93,.80]))*2.6
V=[];Fc=[];A=[];o=0; ra=np.random.default_rng(1)
for p in g.p:
    if p['m'] in('glass','lamp','mesh') and not p.get('occ'): continue
    if p['m']=='leaf':
        a,b,d=p['P'][0],p['P'][1],p['P'][3]; k=7; u=ra.uniform(.05,.8,(k,2)); s=.24; q0=a+(b-a)*u[:,:1]+(d-a)*u[:,1:]; v=np.stack([q0,q0+(b-a)*s,q0+(d-a)*s*.9+(b-a)*s*.4],1).reshape(-1,3); f=np.arange(3*k).reshape(-1,3); al=np.tile([[.10,.20,.05]],(k,1))
    else: v=p['P'];f=p['F'];al=p['C'][f].mean(1)*ALB[p['m']]*np.array(RAT.get(p['m'],(1,1,1)))
    V.append(v);Fc.append(f+o);A.append(al);o+=len(v)
V=np.concatenate(V).astype(np.float32);Fc=np.concatenate(Fc);A=np.concatenate(A); tri=V[Fc]; TN=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);TN/=np.linalg.norm(TN,axis=1,keepdims=True)+1e-12
dev=rc.EmbreeScene(); TriangleMesh(dev,tri.astype(np.float32)); print('tris',len(Fc),'patches',len(g.p),round(time.time()-t0,1))
def hit(O,D,far=1e30,occ=1):
    r=np.empty(len(O),np.int32)
    for i in range(0,len(O),400000): r[i:i+400000]=dev.run(O[i:i+400000].astype(np.float32),D[i:i+400000].astype(np.float32),query='OCCLUDED' if occ else 'INTERSECT') if occ else dev.run(O[i:i+400000].astype(np.float32),D[i:i+400000].astype(np.float32))
    return r
def sunv(O,n=12,sp=.022):
    s=np.zeros(len(O),np.float32)
    for k in range(n): s+= hit(O,SUN+ra.normal(0,sp,(len(O),3)))<0
    return s/n
test=hit(np.array([[0,200,0],[0,200,0.]]),np.array([[0,-1,0],[0,1,0.]]));print('occl test',test)
Q=np.concatenate([p['Q'] for p in g.p]);N=np.concatenate([p['N'] for p in g.p]); print('verts',len(Q))
sv=sunv(Q)
TS=sunv(tri.mean(1)+TN*.03,3)*np.clip(TN@SUN,0,1)   # how bright every piece is in the sun
R=int(sys.argv[2]) if len(sys.argv)>2 else 48; ind=np.zeros((len(Q),3),np.float32)
t=np.where(abs(N[:,1:2])<.9,[[0,1,0]],[[1,0,0]]);X=np.cross(t,N);X/=np.linalg.norm(X,axis=1,keepdims=True)+1e-9;Y=np.cross(N,X)
AMB=np.array(getattr(Z,'AMB',[.42,.44,.46]));GND=np.array(getattr(Z,'GND',[.30,.33,.30]))
for k in range(R):
    u=(k+ra.random(len(Q)))/R;ph=2*pi*ra.random(len(Q));rr=np.sqrt(u);d=X*(rr*np.cos(ph))[:,None]+Y*(rr*np.sin(ph))[:,None]+N*np.sqrt(1-u)[:,None]; h=hit(Q,d,occ=0); m=h<0; y=np.clip(d[:,1:2],0,1); sky=HOR*(1-y**.6)+SKY*y**.6; gnd=GND; L=np.where(d[:,1:2]>0,sky,gnd)
    ind+=np.where(m[:,None],L,A[h]*(TS[h][:,None]*SUNC/pi*1.6+AMB))
ind/=R
for bx in getattr(Z,'BOX',[]):
    if len(bx)==2: ind+=bx[0](Q)[:,None]*np.array(bx[1]);continue
    x0,x1,y0,y1,z0,z1,c=bx;ind+=((Q[:,0]>x0)&(Q[:,0]<x1)&(Q[:,1]>y0)&(Q[:,1]<y1)&(Q[:,2]>z0)&(Q[:,2]<z1))[:,None]*np.array(c)   # rooms with the lights on
for lx,ly,lz,cr_,cg_,cb_,LR in getattr(Z,'LIGHTS',[]):   # lamps: near ones, with shade
    D=np.array([lx,ly,lz])-Q;d=np.linalg.norm(D,axis=1);k=np.where(d<LR)[0];k=k[(D[k]*N[k]).sum(1)>0];dd=D[k]/d[k][:,None];co=(dd*N[k]).sum(1);a=((1-(d[k]/LR)**2)**2)/(1+.10*d[k]**2)*co;m=a>.004;k,dd,a,dk=k[m],dd[m],a[m],d[k[m]] if 0 else d[k][m]
    if not len(k): continue
    sh=dev.run(Q[k].astype(np.float32),dd.astype(np.float32),dists=(dk-.30).clip(.02).astype(np.float32),query='OCCLUDED');ind[k]+=(a*(sh<0))[:,None]*np.array([cr_,cg_,cb_])
print('light',round(time.time()-t0,1))
i=0
for p in g.p: n=len(p['Q']);p['S']=sv[i:i+n];p['I']=ind[i:i+n];i+=n
# the sun on the ground, fine enough for the shade of leaves
x0,x1,z0,z1,S=Z.SUNRECT; w,h=int((x1-x0)*S),int((z1-z0)*S); gx,gz=np.meshgrid(x0+(np.arange(w)+.5)/S,z0+(np.arange(h)+.5)/S)
gy=Z.top(gx,gz)
O=np.stack([gx,gy+.05,gz],-1).reshape(-1,3); s=sunv(O,8,.012).reshape(h,w); s=cv2.GaussianBlur(s,(0,0),.7); cv2.imwrite('/home/claude/world/public/t/sun-'+ZN_+'.webp',(s*255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,72]); print('ground',w,h,round(time.time()-t0,1))
import pickle; pickle.dump(dict(p=g.p,col=col,fl=fl,marks=marks,sun=[x0,z0,x1-x0,z1-z0],lay=LAY),open('/home/claude/world/out/'+ZN_+'.pkl','wb'),protocol=5)
