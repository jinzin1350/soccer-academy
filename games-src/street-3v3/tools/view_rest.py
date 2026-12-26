import sys; sys.path.insert(0,'tools'); from shoot import *
serve(8898); open('public/view.html','w').write('<style>body{margin:0}@font-face{font-family:"Lilita One";src:url(lilita.woff2)}</style><script src=view.js></script>')
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1500,'height':900}); g.on('console',lambda m:print(m.text) if 'GPU' not in m.text else 0); g.on('pageerror',lambda e:print('ERR',e))
    g.goto('http://127.0.0.1:8898/view.html'); g.wait_for_function('window.ready',timeout=60000)
    print(g.evaluate("shot({p:[0,1,2,3,4].map(i=>({x:(i-2)*.95,yaw:i==3?Math.PI:i==1?-.5:.35})),c:[0,1.2,6.2],t:[0,.8,0]})")); g.screenshot(path='shots/rest.png')
    g.evaluate("shot({p:[0,1,2,3,4].map(i=>({x:(i-2)*.42,yaw:[.3,-.2,.5,0,-.4][i],smile:[.15,1,.6,0,.9][i]})),c:[0,1.45,2.3],t:[0,1.38,0]})"); g.screenshot(path='shots/faces.png')
    b.close()
