import sys; from look import *
serve(8879)
with sync_playwright() as p:
    for tall in (0,1):
        G=Game(p,390 if tall else 844,800 if tall else 390,8879); g=G.g
        for lv in (1,2,4,5):
            g.evaluate("i=>__g.start(i)",lv); g.click('[data-a=kickoff]'); G.T(90); G.snap(); s=G.st()
            if lv==1: m=s['us'][1]; G.draw(m,(2.5,15),True); G.T(6); G.snap(); print(G.st()['st'],G.st()['mine'])
            if lv==2: b=s['b']; G.draw(b,(b[0]+3.2,b[1]+3.6),True); G.T(30); G.snap(); print(G.st()['st'],G.st()['b'])
            if lv==4:
                a=s['us'][0]; G.draw(a,s['b'],True)
                for i in range(40):
                    G.T(4); s=G.st()
                    if s['st']['s'] or s['state']!='play': break
                G.snap(); print(s['st'],s['state'])
            if lv==5:
                h=s['h'];e=s['it'][1]; m=[(h[0]+e[0])/2,(h[1]+e[1])/2]; a=min(s['us'],key=lambda q:(q[0]-m[0])**2+(q[1]-m[1])**2); G.draw(a,m,True); G.T(60); G.snap(); print(G.st()['st'],G.st()['clock'])
        print(G.er[:3]); G.sheet(6 if tall else 4,f'/tmp/h{tall}.jpg')
