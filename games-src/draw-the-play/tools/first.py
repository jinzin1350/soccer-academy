import sys; from look import *
tall='t' in sys.argv; serve(8871+tall)
with sync_playwright() as p:
    G=Game(p,390,800,8872) if tall else Game(p,844,390,8871); g=G.g; G.T(4); G.snap()
    g.evaluate("__g.start(0)"); G.T(5); G.snap(); g.click('[data-a=kickoff]'); G.T(50); G.snap(); s=G.st(); print(s)
    m=s['us'][1]; G.draw((s['b'][0],s['b'][1]),(m[0],m[1]),True); G.T(12); G.snap()
    for i in range(80):
        G.T(3); s=G.st()
        if s['mine']: break
    G.T(30); s=G.st(); print(s); G.draw((s['b'][0],s['b'][1]),(-1.9 if s['b'][0]>0 else 1.9,26,1.0),True); G.T(16); G.snap()
    for i in range(80):
        G.T(4); s=G.st()
        if s['state'] in('goal','end') or s['theirs']: break
    print(s); G.T(40); G.snap(); G.T(60); G.snap(); G.T(60); G.snap(); G.T(300); G.snap(); print(G.st(),G.er[:4])
    G.sheet(5 if tall else 3,sys.argv[1])
