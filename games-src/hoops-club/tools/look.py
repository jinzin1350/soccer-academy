# python3 look.py game level secs-between frames [tall]
from b import *
g,l,dt,n=sys.argv[1],int(sys.argv[2]),float(sys.argv[3]),int(sys.argv[4]); tall='tall' in sys.argv; q=.9
with sync_playwright() as p:
    G=Game(p,g,*( (390,760) if tall else (800,360)))
    if l<0: G.T(.6); G.snap()
    else: G.play(l)
    for i in range(n-(l<0)): G.T(dt,q); G.snap()
    print(G.js("()=>[__g.mode,JSON.stringify(__g.res||{}).slice(0,300)]"),G.er[:6]); G.sheet(6 if tall else 3,'/tmp/look.jpg')
