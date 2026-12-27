# From the pictures of a field: what stands round it (ring_*), its colours, and the ice under the skates (ice_*)
import cv2,numpy as np,json
D='/home/claude/gameplan/in/';K=1536/829.5
S=dict(base=('baseball/baseball-0%d.png',dict(park=(1,221),school=(2,227),sunset=(3,232),night=(4,228),stadium=(5,235)),'/home/claude/base/public/t/'),
 flag=('flag/flag-0%d.png',dict(park=(1,197),school=(2,196),sunset=(3,200),night=(4,215),stadium=(5,228)),'/home/claude/flag/public/t/'),
 ice=('hockey/hockey-0%d.png',dict(pond=(1,222),town=(2,241),night=(3,248),city=(4,261),arena=(5,295)),'/home/claude/ice/public/t/'))
import os
for s,(pat,L,O) in S.items():
    os.makedirs(O,exist_ok=True);prev=[];info={}
    for n,(k,y) in L.items():
        m=cv2.imread(D+pat%k);H,W=m.shape[:2];y=round(y*W/829.5);t=m[:y];t=cv2.resize(t,(2048,round(2048*y/W)),interpolation=cv2.INTER_LANCZOS4);t=cv2.addWeighted(t,1.35,cv2.GaussianBlur(t,(0,0),1.5),-.35,0);cv2.imwrite(O+f'ring_{n}.webp',t,[cv2.IMWRITE_WEBP_QUALITY,82])
        c=lambda a:'#%02x%02x%02x'%tuple(int(v) for v in np.median(a.reshape(-1,3),0)[::-1])
        info[n]=dict(size=[W,H],k=round(len(t)/2048,4),top=c(m[:int(.03*H)]),low=c(m[y-int(.10*H):y-int(.05*H)]),gr=[c(m[int(.60*H):int(.63*H),int(a*W):int((a+.04)*W)]) for a in (.36,.44,.5,.56,.62)],near=c(m[int(.9*H):]))
        prev.append(cv2.resize(t,(900,300)))
        if n=='pond':
            h=.40;z=lambda v:1/(v-h);n0,n1=z(1.),z(.66);w2=1024;h2=round(w2*(n1-n0)/(n0/.9));Y=np.linspace(n1,n0,h2);X=np.linspace(-.5,.5,w2)[None]*n0/.9;U=(X/Y[:,None]*.9+.5)*W;V=np.repeat((h+1/Y)[:,None],w2,1)*H-1
            q=cv2.remap(m,U.astype(np.float32),V.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT).astype(np.float32);lo=cv2.GaussianBlur(q,(0,0),h2*.05,borderType=cv2.BORDER_REFLECT);q=np.clip(q-lo+128,0,255).mean(2);q=np.clip((q-128)*1.6+128,0,255).astype(np.uint8);cv2.imwrite(O+f'ice_{n}.webp',q,[cv2.IMWRITE_WEBP_QUALITY,82]);print(q.shape,end=' ')
    json.dump(info,open(f'/tmp/ring_{s}.json','w'));print(s,json.dumps(info));cv2.imwrite(f'/tmp/ring_{s}.jpg',np.vstack(prev))
