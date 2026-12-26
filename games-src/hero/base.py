# The people: Quaternius "Universal Base Characters" (CC0), moved into our own rest pose and skeleton. Every finger has its joints.
import numpy as np, os
from gl import load,BC,HR,U
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
A35=np.radians(35); ADIR=np.array([np.sin(A35),-np.cos(A35),0]); FW=np.array([0,0,1.]); SD=np.array([np.cos(A35),np.sin(A35),0]); Z=FW
FG=['index','middle','ring','pinky','thumb']
NAMES=['hips','spine','chest','neck','head','armL','foreL','handL','armR','foreR','handR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR']+[a+s for s in 'LR' for a in ['clav','fore2']+[f'{f}{i}' for f in FG for i in (1,2,3)]]
I={n:i for i,n in enumerate(NAMES)}
SPEC=dict(M=dict(f='Male',S=.780,sh=(.164,1.168,-.010),ua=.230,fa=.212,head=1.17,hand=1.13,foot=1.05,arm=1.04,fore=1.08,trunk=1.0,thigh=1.0,neck=1.02),
          F=dict(f='Female',S=.790,sh=(.126,1.160,-.010),ua=.226,fa=.210,head=1.17,hand=1.13,foot=1.06,arm=1.05,fore=1.06,trunk=1.0,thigh=1.0,neck=1.04))
def frame(a,b,up): y=(b-a)/np.linalg.norm(b-a); z=up-y*(up@y); z/=np.linalg.norm(z); return np.stack([np.cross(y,z),y,z],1)
def weights(d):
    W=np.zeros((len(d['p']),len(NAMES))); r=np.arange(len(W))
    for k in range(4):
        for bi,b in enumerate(d['names']):
            m=(d['j'][:,k]==bi)&(d['w'][:,k]>0)
            if not m.any(): continue
            w=d['w'][m,k]; s=b[-1].upper() if b[-2:] in('_l','_r') else ''; n=b[:-2] if s else b; i=r[m]
            if n in('root','pelvis'): W[i,I['hips']]+=w
            elif n=='spine_01': W[i,I['hips']]+=w*.5; W[i,I['spine']]+=w*.5
            elif n=='spine_02': W[i,I['spine']]+=w
            elif n=='spine_03': W[i,I['chest']]+=w
            elif n=='neck_01': W[i,I['neck']]+=w
            elif n=='Head': W[i,I['head']]+=w
            elif n=='clavicle': W[i,I['clav'+s]]+=w
            elif n=='upperarm': W[i,I['arm'+s]]+=w
            elif n=='lowerarm': W[i,I['fore'+s]]+=w
            elif n=='hand': W[i,I['hand'+s]]+=w
            elif n=='thigh': W[i,I['thigh'+s]]+=w
            elif n=='calf': W[i,I['shin'+s]]+=w
            elif n=='foot': W[i,I['foot'+s]]+=w
            elif n.startswith('ball'): W[i,I['toe'+s]]+=w
            else:
                f=n.split('_'); q=min(3,int(f[1])); W[i,I[f'{f[0]}{q}{s}']]+=w
    return W/W.sum(1,keepdims=True)
class Base:
    def __init__(s,kind):
        q=s.q=SPEC[kind]; s.kind=kind; m,jt=load(BC+f"Superhero_{q['f']}_FullBody.gltf"); s.jt=jt; S=q['S']; j=lambda n:jt[n]
        d=[v[0] for k,v in m.items() if k.lower().startswith('superhero')][0]; s.body=d; s.eyes=m['Eyes'][0]; s.brows=m['Eyebrows'][0]
        SH=np.array(q['sh']); EL=SH+ADIR*q['ua']; WR=EL+ADIR*q['fa']
        B=dict(hips=(0,.80,0),spine=(0,.92,0),chest=(0,1.05,0),neck=(0,1.220,-.018),head=(0,1.290,-.004),armL=SH,foreL=EL,handL=WR,thighL=(.082,.775,0),shinL=(.085,.425,.004),footL=(.086,.085,-.012),toeL=(.092,.030,.085),clavL=(.024,1.160,.0),fore2L=EL+ADIR*q['fa']*.52)
        B={k:np.array(v,float) for k,v in B.items()}; seg={}
        def add(n,a,b,A,Bb,th,ua=Z,ub=Z): seg[n]=(a,frame(a,b,ua),A,frame(A,Bb,ub),np.array([th,np.linalg.norm(Bb-A)/np.linalg.norm(b-a),th]))
        hc=np.array([0,j('thigh_l')[1],j('thigh_l')[2]]); up=np.array([0,1.,0])
        a,b=hc,np.array([0,j('neck_01')[1],hc[2]]); add('trunk',a,b,np.array([0,.775,-.004]),np.array([0,1.220,-.004]),S*q['trunk'])
        n0=j('neck_01'); N1=seg['trunk']; N1=(n0-N1[0])@N1[1]*N1[4]@N1[3].T+N1[2]; B['neck']=N1; hs=S*q['head']; B['head']=N1+(j('Head')-n0)*hs; seg['neck']=(n0,np.eye(3),N1,np.eye(3),np.array([S*q['neck']*1.06,hs,S*q['neck']*1.06])); seg['head']=(j('Head'),np.eye(3),B['head'],np.eye(3),np.array([hs]*3))
        T=seg['trunk']; s.trunk=lambda p:(p-T[0])@T[1]*T[4]@T[3].T+T[2]
        add('arm',j('upperarm_l'),j('lowerarm_l'),B['armL'],B['foreL'],S*q['arm']); add('fore',j('lowerarm_l'),j('hand_l'),B['foreL'],B['handL'],S*q['fore'])
        # source: palm looks down, thumb forward. ours: palm looks at the body, thumb forward. the frames' "up" is the thumb side, so both agree
        hh=S*q['hand']; w=j('hand_l'); mid=.5*(j('middle_01_l')+j('ring_01_l')); Mx=WR+ADIR*np.linalg.norm(mid-w)*hh; add('hand',w,mid,WR,Mx,hh)
        H=seg['hand']; toH=lambda p:((p-H[0])@H[1])*H[4]@H[3].T+H[2]
        for f in FG:
            P=[j(f'{f}_0{i}_l') for i in (1,2,3)]+[j(f'{f}_04_leaf_l')]
            if f=='thumb': X=[toH(p) for p in P]; uu=H[3]@(H[1].T@np.array([0,1.,0]))
            else:
                k=FG.index(f); sp=[.05,.01,-.03,-.09][k]; X=[toH(P[0])]; d0=ADIR+FW*sp; d0/=np.linalg.norm(d0)
                for i in range(3): X.append(X[-1]+d0*np.linalg.norm(P[i+1]-P[i])*hh)
            for i in range(3):
                if f=='thumb': add(f'{f}{i+1}',P[i],P[i+1],X[i],X[i+1],hh,np.array([0,1.,0]),uu)
                else: add(f'{f}{i+1}',P[i],P[i+1],X[i],X[i+1],hh)
                B[f'{f}{i+1}L']=X[i]
        add('thigh',j('thigh_l'),j('calf_l'),B['thighL'],B['shinL'],S*q['thigh']); add('shin',j('calf_l'),j('foot_l'),B['shinL'],B['footL'],S*1.02)
        fs=S*q['foot']; seg['foot']=(j('foot_l'),np.eye(3),B['footL'],np.eye(3),np.array([fs]*3)); s.B=B; s.seg=seg
        for k in list(B):
            if k.endswith('L'): B[k[:-1]+'R']=B[k]*[-1,1,1]
        for o in (s.body,s.eyes,s.brows): s.move(o)
        W=s.body['W']; ft=W[:,I['footL']]+W[:,I['toeL']]+W[:,I['footR']]+W[:,I['toeR']]; lo=s.body['P'][ft>.5,1].min(); s.body['P'][:,1]-=ft*(lo-.001)*ss(.10,.02,s.body['P'][:,1])
        for sd in 'LR':          # the forearm turns with the hand
            t=((s.body['P']-B['fore'+sd])@(ADIR*[1 if sd=='L' else -1,1,1]))/q['fa']; f=W[:,I['fore'+sd]]*ss(.30,.85,t); W[:,I['fore'+sd]]-=f; W[:,I['fore2'+sd]]+=f
        # a stronger look: the head's corners of the eyes etc. stay as the artist made them
    def move(s,d):
        W=d['W']=weights(d); p=d['p']; out=np.zeros_like(p); nn=np.zeros_like(p); M=np.array([-1,1,1])
        def one(seg,w,mr):
            nonlocal out,nn
            a,Fa,A,Fb,sc=s.seg[seg]; q=p*M if mr else p; n=d['n']*M if mr else d['n']; r=((q-a)@Fa)*sc@Fb.T+A; m=(n@Fa)/sc@Fb.T; m/=np.maximum(np.linalg.norm(m,axis=1,keepdims=True),1e-9)
            if mr: r=r*M; m=m*M
            out+=r*w[:,None]; nn+=m*w[:,None]
        one('trunk',W[:,[I['hips'],I['spine'],I['chest'],I['clavL'],I['clavR']]].sum(1),0); one('neck',W[:,I['neck']],0); one('head',W[:,I['head']],0)
        for sd,mr in (('L',0),('R',1)):
            for k in ('arm','fore','hand','thigh','shin'): one(k,W[:,I[k+sd]],mr)
            one('foot',W[:,I['foot'+sd]]+W[:,I['toe'+sd]],mr)
            for f in FG:
                for i in (1,2,3): one(f'{f}{i}',W[:,I[f'{f}{i}{sd}']],mr)
        d['P']=out; d['N']=nn/np.maximum(np.linalg.norm(nn,axis=1,keepdims=True),1e-9)
    def hat(s,name):                  # hair, brows and beards sit on the head bone
        m,_=load(HR+name+'.gltf'); d=list(m.values())[0][0]; p,n=d['p'],d['n']
        if np.abs(p).max()>10: p=np.stack([p[:,0],-p[:,2],p[:,1]],1)/100; n=np.stack([n[:,0],-n[:,2],n[:,1]],1)
        a,_,A,_,sc=s.seg['head']; d['P']=(p-a)*sc+A; d['N']=n; W=np.zeros((len(p),len(NAMES))); W[:,I['head']]=1; d['W']=W; return d
if __name__=='__main__':
    for k in 'MF':
        b=Base(k); print(k,b.body['P'].min(0).round(3),b.body['P'].max(0).round(3),{x:b.B[x].round(3).tolist() for x in ('neck','head','index1L','middle1L','thumb1L')})
