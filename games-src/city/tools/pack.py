import pickle,json,numpy as np,sys
ZN=sys.argv[1]; D=pickle.load(open('/home/claude/world/out/'+ZN+'.pkl','rb')); LAY=[m for m in D['lay']+['lamp'] if any(q['m']==m for q in D['p'])]; CELL=float(D['marks'].get('cell',28)); B={}
if D['marks'].get('lay'): L0=D['marks'].pop('lay');miss=[m for m in LAY if m not in L0 and m not in('lamp','leaf','glass','mesh')];assert not miss,miss;LAY=L0+['lamp']
cnt={}
for p in D['p']:
    m=p['m']; P=p['P'];F=p['F']; ext=np.ptp(P,axis=0); ex=float(ext.max()); wide=min(ext[0],ext[2])>320;low=P[:,1].max()<-38; far=float(np.hypot(P[:,0].mean()-D['marks'].get('mid',[-10,-30])[0],P[:,2].mean()-D['marks'].get('mid',[-10,-30])[1]))>D['marks'].get('farat',175) and not low
    if m=='leaf': b='leaf'
    elif m=='glass': b='glass'
    elif m=='mesh': b='mesh'
    elif p['k']==2: b='ground'
    else: b='solid' if ex>.62 or far or m in('screen','clock') else 'detail'
    if b=='solid' and m in('metal','plain') and np.sort(ext)[1]<.13 and not far: b='detail'
    cells=np.floor(P[F].mean(1)[:,[0,2]]/CELL).astype(int) if ex>CELL*1.5 and not far and not wide else np.repeat(np.floor(P.mean(0)[[0,2]]/CELL).astype(int)[None],len(F),0)
    if low: cells=np.zeros((len(F),2),int)+[int(3000+np.round(P[:,0].mean()/40)),0];b='solid' if b=='far' else b
    if wide: ce_=P[F].mean(1);b='far';cells=np.stack([100+np.floor(np.arctan2(ce_[:,2]+30,ce_[:,0])/(2*np.pi)*8).astype(int),np.full(len(F),int(len(F)))],1)
    elif far: cells=np.full((len(F),2),0)+np.floor((np.arctan2(P[:,2].mean()+30,P[:,0].mean())/(2*np.pi)*6)).astype(int)+(500 if m=='leaf' else 0); b='leaf' if m=='leaf' else 'far'
    for c in np.unique(cells,axis=0):
        f=F[(cells==c).all(1)]; u=np.unique(f); mp=np.zeros(len(P),int);mp[u]=np.arange(len(u)); B.setdefault((b,int(c[0]),int(c[1])),[]).append((P[u],p['N'][u],p['U'][u]-np.floor(p['U'][u].min(0)),p['C'][u],p['I'][u],p['S'][u],np.full(len(u),LAY.index(m) if m in LAY else 0),mp[f]))
meta=[];out=open('/home/claude/world/out/raw.bin','wb');off=0
for (b,i,j),l in sorted(B.items()):
    o=0;F=[]
    for q in l: F.append(q[7]+o);o+=len(q[0])
    P,N,U,C,I,S,Y=[np.concatenate([q[k] for q in l]) for k in range(7)];F=np.concatenate(F).astype(np.uint32)
    lo,hi=P.min(0),P.max(0);ce=(lo+hi)/2;sc=float(max((hi-lo).max()/2,.01))/32700; us=float(max(U.max(),1e-3))/65500
    n=len(P);V=np.zeros(n,dtype=[('p','<i2',4),('n','i1',4),('u','<u2',2),('c','u1',4),('i','u1',4)]);V['p'][:,:3]=np.round((P-ce)/sc);V['p'][:,3]=Y;V['n'][:,:3]=np.round(N*127);V['u']=np.round(U/us).clip(0,65535);V['c'][:,:3]=np.round(np.sqrt(C.clip(0,1))*255);V['c'][:,3]=np.round(S*255);V['i'][:,:3]=np.round(np.sqrt((I/1.6).clip(0,1))*255)
    a=V.tobytes();f=F.tobytes();out.write(a);out.write(f);meta.append(dict(b=b,i=i,j=j,n=n,t=len(F),ce=[round(float(x),4) for x in ce],sc=sc,us=us,o=off,r=round(float(np.linalg.norm(hi-lo)/2),2)));off+=len(a)+len(f); cnt[b]=cnt.get(b,0)+len(F)
out.close(); json.dump(dict(m=meta,col=D['col'],fl=D['fl'],marks=D['marks'],sun=D['sun'],lay=LAY),open('/home/claude/world/out/raw.json','w')); print({k:v for k,v in cnt.items()},'chunks',len(meta),off/1e6)
