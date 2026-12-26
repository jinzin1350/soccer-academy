import sys; sys.path.insert(0,'tools'); from shoot import *
serve(8897)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':430,'height':860},device_scale_factor=2); g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:print('LOG',m.text[:600]) if m.type=='error' else 0)
    g.goto('http://127.0.0.1:8897/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    g.evaluate("()=>{for(let i=0;i<40;i++)__g.tick(1/60);__g.draw()}"); g.screenshot(path='shots/m1.png'); print(g.evaluate("__g.info.render.triangles"))
    g.evaluate("()=>{__g.S.seen=true;__g.pick=1;__g.play();for(let i=0;i<100;i++)__g.tick(1/60);__g.draw()}"); g.screenshot(path='shots/m2.png'); print(g.evaluate("__g.info.render"))
    b.close()
