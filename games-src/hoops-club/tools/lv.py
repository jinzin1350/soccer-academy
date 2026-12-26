# how often a weak and a good robot child pass each level
from b import *
g=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 3; step=int(sys.argv[3]) if len(sys.argv)>3 else 1
with sync_playwright() as p:
    G=Game(p,g,320,200,int(sys.argv[4]) if len(sys.argv)>4 else 8960); N=G.js("()=>__g.LEVELS.length"); R=[]
    for i in range(0,N,step):
        o=f'{i+1:3d} '
        for q in (.35,.85):
            r=[G.level(i,q) for _ in range(n)]; o+=f" q{q}: pass {sum(bool(x['g'][0]) for x in r)}/{n} 3* {sum(all(x['g']) for x in r)} t{max(x['t'] for x in r)}" +' '+'/'.join(x['r'].strip('{}').replace('"','') for x in r[:3])+('' if all(x['m']=='card' for x in r) else ' NOT FINISHED')
        print(o,flush=True)
    print('errors',G.er[:5])
