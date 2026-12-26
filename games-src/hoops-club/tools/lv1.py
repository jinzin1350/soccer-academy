from b import *
g=sys.argv[1]
with sync_playwright() as p:
    G=Game(p,g,320,200,int(sys.argv[2]))
    for i in map(int,sys.argv[3:]):
        for q in (.35,.85): r=[G.level(i,q) for _ in range(4)]; print(i+1,q,sum(bool(x['g'][0]) for x in r),sum(all(x['g']) for x in r),[x['r'] for x in r],flush=True)
    print(G.er[:4])
