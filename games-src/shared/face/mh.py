import numpy as np, functools, glob, os
D='/home/claude/mh/mh/makehuman/data/'
V=[];G={};UV=[];g=None
for l in open(D+'3dobjs/base.obj'):
    if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
    elif l.startswith('vt '): UV.append([float(x) for x in l.split()[1:3]])
    elif l.startswith('g '): g=l.split()[1]
    elif l.startswith('f '): G.setdefault(g,[]).append([int(a.split('/')[0])-1 for a in l.split()[1:]])
V=np.array(V)
@functools.lru_cache(None)
def T(n):
    d=np.zeros_like(V)
    for l in open(D+'targets/'+n+'.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split(); d[int(a[0])]=[float(x) for x in a[1:4]]
    return d
def both(n,w): return [(n.replace('*',s),w) for s in 'lr']
def macro(gender,young,race):      # gender 0 girl..1 boy, young 0 child..1 grown up
    o=[]
    for gn,gw in (('female',1-gender),('male',gender)):
        for ag,aw in (('child',1-young),('young',young)):
            w=gw*aw
            if w<=0: continue
            for r,rw in race.items(): o.append((f'macrodetails/{r}-{gn}-{ag}',w*rw))
            o.append((f'macrodetails/universal-{gn}-{ag}-averagemuscle-averageweight',w))
            o.append((f'macrodetails/proportions/{gn}-{ag}-averagemuscle-averageweight-idealproportions',w))
    return o
def make(ts):
    v=V.copy()
    for n,w in ts: v+=w*T(n)
    return v
EXP='expression/units/caucasian/'
SMILE=[(EXP+'mouth-corner-puller',1.35),(EXP+'mouth-elevation',.10),(EXP+'mouth-upward-retraction',.0),(EXP+'mouth-parling',.13)]
BLINK=[(EXP+'eye-left-closure',1),(EXP+'eye-right-closure',1)]
def tri(fs): return np.array([t for f in fs for t in ([f[0],f[1],f[2]],[f[0],f[2],f[3]])[:len(f)-2]])
def normals(v,t):
    n=np.zeros_like(v); c=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    for k in range(3): np.add.at(n,t[:,k],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
