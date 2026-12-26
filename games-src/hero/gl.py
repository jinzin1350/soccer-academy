import json,numpy as np,os
U='/home/claude/found/ubc/'; BC=U+'Base Characters/Godot - UE/'; HR=U+'Hairstyles/Origin at 0/glTF (Godot)/'
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC=dict(SCALAR=1,VEC2=2,VEC3=3,VEC4=4,MAT4=16)
def load(f):
    g=json.load(open(f)); bufs=[open(os.path.join(os.path.dirname(f),b['uri'].replace('%20',' ')),'rb').read() for b in g['buffers']]
    def acc(i):
        a=g['accessors'][i]; v=g['bufferViews'][a['bufferView']]; d=CT[a['componentType']]; n=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',0); sz=np.dtype(d).itemsize*n
        if st and st!=sz: r=np.stack([np.frombuffer(bufs[v['buffer']],d,n,o+k*st) for k in range(a['count'])])
        else: r=np.frombuffer(bufs[v['buffer']],d,a['count']*n,o).reshape(a['count'],n)
        r=r.astype(float) if d==np.float32 else r
        if a.get('normalized'): r=r/np.iinfo(d).max
        return r
    out={}; jt={}
    N=g['nodes']; par={c:i for i,n in enumerate(N) for c in n.get('children',[])}
    if g.get('skins'):
        s=g['skins'][0]; ib=acc(s['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1); M=np.linalg.inv(ib); jn=[N[j]['name'] for j in s['joints']]; jt={n:M[i][:3,3] for i,n in enumerate(jn)}
    for n in N:
        if 'mesh' not in n: continue
        P=[]
        for p in g['meshes'][n['mesh']]['primitives']:
            at=p['attributes']; d=dict(p=acc(at['POSITION']),n=acc(at['NORMAL']),uv=acc(at['TEXCOORD_0']),t=acc(p['indices']).reshape(-1,3).astype(int),mat=g['materials'][p['material']]['name'])
            if 'JOINTS_0' in at: d['j']=acc(at['JOINTS_0']).astype(int); d['w']=acc(at['WEIGHTS_0']).astype(float); d['w']/=d['w'].sum(1,keepdims=True); d['names']=jn
            tr=n.get('translation'); 
            if tr and 'skin' not in n: d['p']=d['p']+np.array(tr)
            P.append(d)
        out[n['name']]=P
    return out,jt
if __name__=='__main__':
    for s in ('Male','Female'):
        m,j=load(BC+f'Superhero_{s}_FullBody.gltf'); print(s,{k:[len(p['p']) for p in v] for k,v in m.items()}); b=np.concatenate([p['p'] for v in m.values() for p in v]); print(b.min(0).round(3),b.max(0).round(3))
        for k,v in j.items():
            if not k.endswith('_r'): print(k,v.round(3).tolist(),end=' | ')
        print()
    for h in sorted(os.listdir(HR)):
        if h.endswith('gltf'):
            m,_=load(HR+h); print(h,[(len(p['p']),len(p['t']),p['mat'],p['p'].min(0).round(2).tolist(),p['p'].max(0).round(2).tolist()) for v in m.values() for p in v])
