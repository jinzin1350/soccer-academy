# The four strokes as recorded from a real swimmer (CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, subject 126) -> clean loops for our skeleton.
import sys,json,base64,numpy as np; sys.path.insert(0,'/home/claude/mocap'); from loops import prep; from scipy.ndimage import gaussian_filter1d as G; from scipy.spatial.transform import Rotation as Ro
M=json.load(open('../src/swimmer.json'))['who']['man']['bones']; M={k:np.array(v) for k,v in M.items()}
MAP=dict(hips='Hips',spine='Spine',chest='Spine1',neck='Neck1',head='Head'); 
for s,S in (('L','Left'),('R','Right')): MAP.update({'clav'+s:S+'Shoulder','arm'+s:S+'Arm','fore'+s:S+'ForeArm','hand'+s:S+'Hand','thigh'+s:S+'UpLeg','shin'+s:S+'Leg','foot'+s:S+'Foot'})
BN=list(MAP); F=96
def align(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def mean(R): u,_,v=np.linalg.svd(R.sum(0)); d=np.sign(np.linalg.det(np.einsum('...ij,...jk->...ik',u,v))); u[...,:,2]*=d[...,None]; return np.einsum('...ij,...jk->...ik',u,v)
def smooth(R,s): q=np.stack([G(R[:,:,i,j],s,axis=0,mode='wrap') for i in range(3) for j in range(3)],-1).reshape(R.shape); return np.array([mean(x[None]) for x in q])
SW=[BN.index(k[:-1]+('R' if k[-1]=='L' else 'L')) if k[-1] in 'LR' else BN.index(k) for k in BN]; MX=np.diag([-1.,1,1])
def tidy(R,both_):        # level in the water, straight down the lane, and as good on the left as on the right
    ax=R[:,BN.index('spine')].mean(0)@(M['neck']-M['hips']); yaw=np.arctan2(ax[0],ax[2]); R=Ro.from_euler('y',-yaw).as_matrix()@R; ax=R[:,BN.index('spine')].mean(0)@(M['neck']-M['hips']); pit=np.arctan2(ax[1],ax[2]); R=Ro.from_euler('x',pit-np.radians(LEVEL)).as_matrix()@R
    m=MX@R[:,SW]@MX; m=m if both_ else np.roll(m,F//2,0); return np.array([mean(np.stack([a,b])) for a,b in zip(R,m)])
LEVEL=5
def stroke(f,per,both_=False,t0=None,t1=None):
    n,p,I,P,D,dt,T=prep(f'/home/claude/mocap/swim/{f}.bvh'); A={k:np.eye(3) for k in BN}
    for s,S in (('L','Left'),('R','Right')):
        for a,b,c,d in (('arm1','fore1','Arm','ForeArm'),('fore1','hand','ForeArm','Hand'),('thigh','shin','UpLeg','Leg'),('shin','foot','Leg','Foot')): A[a.replace('1','')+s]=align(M[b+s]-M[a+s],T[I[S+d]]-T[I[S+c]])
        A['hand'+s]=A['fore'+s]; A['clav'+s]=np.eye(3)
    W=np.stack([D[:,I[MAP[k]]]@A[k] for k in BN],1); W=np.array([mean(G(W,1.5,axis=0)[i][None]) for i in range(len(W))])
    x=np.concatenate([W[:,BN.index(k)].reshape(len(W),9) for k in('armL','armR','foreL','foreR')],1); L=int(round(per/dt)); a=int((t0 or 1)/dt); b=min(len(W)-L-2,int((t1 or 99)/dt)); 
    # the cycle that looks most like all the others is the model
    st=list(range(a,b-L,max(6,L//12))); c=np.array([[np.abs(x[i:i+L:8]-x[j:j+L:8]).mean() for j in st] for i in st]); ref=st[int(np.sort(c,1)[:,:max(3,len(st)//6)].mean(1).argmin())]
    cyc=[]; t=ref
    for sg in (1,-1):
        t=ref
        while True:
            lo,hi=t+sg*int(L*1.15),t+sg*int(L*.85); rng=[q for q in range(min(lo,hi),max(lo,hi),2) if a<=q<b]
            if not rng: break
            e=[np.abs(x[q:q+L:6]-x[ref:ref+L:6]).mean() for q in rng]; k=int(np.argmin(e)); t=rng[k]
            if e[k]<.13: cyc.append(t)
            if len(cyc)>12: break
    cyc=sorted(set(cyc+[ref])); R=[]
    for t in cyc:
        nx=[q for q in cyc if .8*L<q-t<1.2*L]; l=nx[0]-t if nx else L; i=np.round(t+np.arange(F)/F*l).astype(int); R.append(W[i])
    R=mean(np.array(R)) if len(R)>1 else R[0]; 
    # close the loop: the last tenth flows into the first frame
    k=F//8; 
    for j in range(k): 
        u=(j+1)/(k+1)*.5; i=F-k+j; R[i]=mean(np.stack([R[i]*(1-u),R[(i+1)%F if j==k-1 else 0]*u*0+R[i]*u])) 
    R=smooth(R,1.6); R=tidy(R,both_); print(f,'cycles',len(cyc),'length',round(L*dt,2),'jump',np.abs(R[0]-R[-1]).max().round(2)); return R
if __name__=='__main__':
    out={}
    for k,(f,per) in dict(free=('126_11',2.25),back=('126_02',2.5),breast=('126_05',1.74),fly=('126_08',1.84)).items():
        R=stroke(f,per,k in('breast','fly')); q=Ro.from_matrix(R.reshape(-1,3,3)).as_quat().reshape(F,len(BN),4)
        for i in range(1,F): s=np.sign((q[i]*q[i-1]).sum(1)); q[i]*=np.where(s==0,1,s)[:,None]
        out[k]=dict(T=per,d=base64.b64encode(np.round(q*32000).astype('<i2').tobytes()).decode())
    json.dump(dict(F=F,bones=BN,strokes=out),open('../src/strokes.json','w')); print({k:len(v['d']) for k,v in out.items()})
