"""Plays every movement through Blender's rig, measures it, and writes the clips the game plays (moves.bin, moves.json).
python3 bake.py [move ...]"""
import sys,time;sys.path.insert(0,'.')
from moves import *
FPS=24; OUTB=['hips','spine','chest','neck','head']+[b+s for s in 'LR' for b in('clav','arm','fore','fore2','hand','thigh','shin','foot','toe')]
def skin(kind):
    V=[];I=[];W=[]
    for n in('kit','skin'):
        m=META['meshes'][n+kind]; N=m['n']; V.append(arr(m['pos'],N*3,np.int16).reshape(-1,3)/20000); I.append(arr(m['si'],N*4,np.uint8).reshape(-1,4)); W.append(arr(m['sw'],N*4,np.uint8).reshape(-1,4)/255)
    V,I,W=map(np.concatenate,(V,I,W)); return V,I,W/W.sum(1,keepdims=True)
def lbs(B,r,sk):
    V,I,W=sk; M=np.zeros((len(NAMES),3,4)); h=r['hips']
    for i,n in enumerate(NAMES):
        p,q=r.get(n,h); o=B.R[n] if n in r else B.R['hips']; R=np.array(q.to_matrix()); M[i,:,:3]=R; M[i,:,3]=np.array(p)-R@np.array(o)
    return (np.einsum('nkij,nj->nki',M[I],np.c_[V,np.ones(len(V))])*W[:,:,None]).sum(1)
ang=lambda a,b,c:degrees((a-b).angle(c-b))
want=sys.argv[1:] or list(ALL); data=bytearray(); J={'fps':FPS,'bones':OUTB,'clips':{}}; bad_any=0
print(f"{'':16}{'limb':>7}{'slip':>7}{'floor':>7}{'com':>8}{'knee':>10}{'toe line':>9}{'back':>6}{'turn/fr':>8}{'seam':>6}")
for kind in 'MF':
    fresh(); B=Body(kind,meshes=False); setup(B); sk=skin(kind)
    for m in want:
        for bad in [None]+BAD.get(m,[]):
            F=ALL[m]; n=round(F.len*FPS); st={}; fr=[]
            for i in range(-6,n): 
                r=F(B,i/FPS if i>=0 else 0,bad,st)
                if i>=0: fr.append(r)
            e_l=max((r[b+s][0]-g_(B.ctl[b+s].location)).length for r in fr[-1:] for b in('foot','hand') for s in 'LR')
            # bones keep their length all the way
            ln=max(abs((r[a+s][0]-r[b+s][0]).length-(B.R[a+s]-B.R[b+s]).length) for r in fr for a,b in(('thigh','shin'),('shin','foot'),('arm','fore'),('fore','hand')) for s in 'LR')
            low=[]; coms=[]
            for r in fr[::3]: low.append(lbs(B,r,sk)[:,1].min())
            # planted: the ball of the foot while it is on the floor
            slip=0
            for s in 'LR':
                P=[r['toe'+s][0] for r in fr]
                for a,b in zip(P,P[1:]):
                    if a.y<.034 and b.y<.034: slip=max(slip,hypot(a.x-b.x,a.z-b.z))
            K=[180-ang(r['thigh'+s][0],r['shin'+s][0],r['foot'+s][0]) for r in fr for s in 'LR']
            i=max(range(len(fr)),key=lambda i:180-ang(fr[i]['thighL'][0],fr[i]['shinL'][0],fr[i]['footL'][0])); r=fr[i]; t=r['toeL'][0]-r['footL'][0]; k=r['shinL'][0]-r['footL'][0]; tl=degrees(atan2(k.x,k.z)-atan2(t.x,t.z)) if hypot(k.x,k.z)>.05 else 0
            bk=max(degrees(r['hips'][1].rotation_difference(r['chest'][1]).angle) for r in fr)
            def dq(a,b): x=degrees(a.rotation_difference(b).angle); return min(x,360-x)
            tn=max(dq(a[b][1],c[b][1]) for a,c in zip(fr,fr[1:]) for b in OUTB); seam=max(dq(fr[-1][b][1],fr[0][b][1]) for b in OUTB)
            cz=[com(r).z for r in fr if min(r['toeL'][0].y,r['toeR'][0].y)<.034]; stand=m in('squat','jump','jack','reach')
            print(f"{kind} {m+(':'+bad if bad else ''):14}{ln*1000:6.2f}{slip*1000:7.1f}{min(low)*100:7.1f}{(f'{min(cz)*100:4.0f}{max(cz)*100:4.0f}') if stand else '       -':>8}{min(K):5.0f}{max(K):5.0f}{tl:9.0f}{bk:6.0f}{tn:8.1f}{seam:6.1f}",flush=True)
            prev={}; o=len(data)
            for r in fr:
                a=[int(round(x*8000)) for x in r['hips'][0]]
                for b in OUTB:
                    q=r[b][1].copy(); 
                    if b in prev and q.dot(prev[b])<0: q.negate()
                    prev[b]=q; a+=[int(round(x*32767)) for x in(q.x,q.y,q.z,q.w)]
                f=r['index1L'][1].rotation_difference(r['handL'][1]).angle; g=r['index1R'][1].rotation_difference(r['handR'][1]).angle; a+=[int(round(min(f,6.283-f)*8000)),int(round(min(g,6.283-g)*8000))]
                data+=np.array(a,np.int16).tobytes()
            J['clips'][f"{kind}:{m}{':'+bad if bad else ''}"]=[o,n]
if not sys.argv[1:]:
    open('moves.bin','wb').write(data); json.dump(J,open('moves.json','w'),separators=(',',':')); print(len(data)//1024,'KB')
