# From the pictures of the places: what stands behind the fighters (ar_*) and the floor under them (pf_*).
import sys;import cv2,numpy as np
I='/home/claude/gameplan/in/karate/karate-%02d.jpg';O='/home/claude/karate/public/city/'
# name: picture, where the floor begins, the height of the eye in the picture, how even the light on the floor is made, floor from here on
T=dict(dojo=(1,.665,.50,.8,.71,.915),garden=(2,.672,.45,.55,.76),night=(3,.690,.48,.68,.78),hall=(4,.690,.52,.85,.715,.930),roof=(5,.668,.45,.6,.80),snow=(6,.668,.45,.6,.76),final=(7,.690,.50,.8,.905),
 castle=(11,.662,.40,.6,.74),jungle=(12,.708,.45,.5,.76),pirate=(13,.655,.42,.6,.78),cave=(14,.664,.45,.5,.78),ice=(15,.668,.45,.4,.76),arena=(16,.672,.42,.7,.76),lava=(17,.652,.42,.7,.74),moon=(18,.655,.45,.6,.76),sky=(19,.655,.45,.6,.74),throne=(20,.662,.45,.72,.76))
def web(p,m,q=84): cv2.imwrite(p,m,[cv2.IMWRITE_WEBP_QUALITY,q])
for n,V in T.items():
    k,f,h,ev,a=V[:5];e=V[5] if len(V)>5 else 1.
    if sys.argv[1:] and n not in sys.argv[1:]: continue
    m=cv2.imread(I%k);H,W=m.shape[:2];y=int(f*H);t=m[:y];w=1900;t=cv2.resize(t,(w,round(w*y/W)),interpolation=cv2.INTER_LANCZOS4);b=cv2.GaussianBlur(t,(0,0),1.4);t=cv2.addWeighted(t,1.35,b,-.35,0);web(O+f'ar_{n}.webp',t,82);print(n,t.shape,round(y/W,4),end=' ')
    # the near part of the floor, seen from straight above
    za=lambda v:1/(v-h);n0,n1=za(e),za(a);w2=1024;h2=round(w2*(n1-n0)/(n0/.9))
    Y=np.linspace(n1,n0,h2);v=h+1/Y;X=np.linspace(-.5,.5,w2)[None]*n0/.9;U=(X/Y[:,None]*.9+.5)*W;Vv=np.repeat(v[:,None],w2,1)*H-1
    q=cv2.remap(m,U.astype(np.float32),Vv.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype(np.float32)
    lo=cv2.GaussianBlur(q,(0,0),h2*.14,borderType=cv2.BORDER_REFLECT);q=q*(1-ev)+ev*np.clip(q/(lo+4)*q.mean((0,1)),0,255);q=np.clip(q,0,255).astype(np.uint8);web(O+f'pf_{n}.webp',q,84)
    g=cv2.GaussianBlur(cv2.cvtColor(q,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),1.1)/255;dx=cv2.Sobel(g,cv2.CV_32F,1,0,scale=.6);dy=cv2.Sobel(g,cv2.CV_32F,0,1,scale=.6);N=np.stack([np.ones_like(g),dy,-dx],-1);N/=np.linalg.norm(N,axis=2,keepdims=True);web(O+f'pf_{n}_n.webp',cv2.resize(((N*.5+.5)*255).astype(np.uint8),(512,h2//2)),80);print('floor',q.shape,'mean',q.mean((0,1))[::-1].astype(int))
