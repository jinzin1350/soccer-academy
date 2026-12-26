# look.py game level t1,t2,.. [w h] [bot]
from b import *
g,l,ts=sys.argv[1],sys.argv[2],[float(x) for x in sys.argv[3].split(',')]; w=int(sys.argv[4]) if len(sys.argv)>4 else 800; h=int(sys.argv[5]) if len(sys.argv)>5 else 360; q=float(sys.argv[6]) if len(sys.argv)>6 else .9
with sync_playwright() as p:
    G=Game(p,g,w,h,8931)
    if l=='menu': G.T(1.0); G.snap()
    else:
        for L in l.split(','):
            G.play(int(L)-1); a=0
            for t in ts: G.T(t-a,q); a=t; G.snap()
    G.sheet(3 if w>h else 5,'/tmp/lk.jpg'); print(G.er[:5])
