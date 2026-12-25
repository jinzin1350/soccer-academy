from look import *
serve(8883)
with sync_playwright() as p:
    G=Game(p,844,390,8883); g=G.g
    g.evaluate("__g.start(0)"); g.click('[data-a=kickoff]'); G.T(60); s=G.st(); b=s['b']; m=s['us'][1]
    G.draw(b,(m[0]+1,m[1]-5),True); rec=None
    for i in range(60):
        G.T(3)
        if g.evaluate("document.querySelector('#pop').textContent").startswith('Nobody'): break
    G.snap(); print('bad pass',i,G.st()['st'],G.st()['b'],G.st()['us'][1]); G.T(60); s=G.st(); print('then',s['theirs'],s['mine'],s['st'])
    g.evaluate("__g.start(0)"); g.click('[data-a=kickoff]'); G.T(60); s=G.st(); G.draw(s['b'],s['us'][1],True); G.T(50); print('good pass',G.st()['st'])
    g.evaluate("__g.start(1)"); g.click('[data-a=kickoff]'); G.T(60); s=G.st(); e=(3,14); G.draw(s['us'][1],e); G.T(8); s=G.st(); G.draw(s['b'],e,True); G.T(70); G.snap(); print('run and pass',G.st()['st'],G.st()['mine'])
    print(G.er); G.sheet(2,'/tmp/miss.jpg')
