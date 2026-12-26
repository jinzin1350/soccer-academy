import sys; sys.path.insert(0,'tools'); from shoot import *; from PIL import Image; import io
serve(8895); errs=[]; ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':430,'height':860}); g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else 0)
    g.goto('http://127.0.0.1:8895/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    g.evaluate("()=>{const c=new MessageChannel();window.__sent=[];c.port1.onmessage=e=>{__sent.push(e.data);if(e.data.type==='award')c.port1.postMessage({type:'points',text:'+20 points on the academy board!'})};window.postMessage('kickademy-connect-v1',location.origin,[c.port2])}"); g.wait_for_timeout(300)
    def snap(): g.evaluate("__g.draw()"); ims.append(Image.open(io.BytesIO(g.screenshot())))
    # start by real taps
    g.click('[data-a=room]'); g.click('[data-k=hair][data-v="4"]'); g.click('[data-k=kit][data-v="5"]'); g.evaluate("()=>{for(let i=0;i<50;i++)__g.tick(1/60)}"); snap(); g.click('[data-a=done]'); g.click('[data-a=play]'); g.evaluate("()=>{for(let i=0;i<5;i++)__g.tick(1/60)}"); snap(); g.click('[data-a=go]')
    g.evaluate("__g.setAuto(true)")
    for k in range(5): g.evaluate("()=>{for(let i=0;i<210;i++){__g.tick(1/60);if(__g.mode==='replay')document.querySelector('#skip').click()}}"); snap()
    print(g.evaluate("()=>{__g.setLv(2);__g.draw();const r=[__g.info.render.calls,__g.info.render.triangles,__g.info.memory];__g.setLv(0);return r}"))
    for rv in range(5):
        if rv: g.evaluate("k=>{__g.toMenu();__g.pick=k;__g.play()}",rv)
        r=g.evaluate("()=>{let n=0;const t=performance.now();while(__g.mode!=='end'&&n++<60*500)__g.tick(1/60);return [n,__g.mode,__g.sim.score,(performance.now()-t)/n]}"); print(rv,r)
        g.evaluate("()=>{for(let i=0;i<130;i++)__g.tick(1/60)}"); g.wait_for_timeout(100)
        if rv in (0,4): snap()
    # force a win to check the award and the unlock
    g.evaluate("()=>{__g.toMenu();__g.pick=1;__g.S.open=2;__g.play();__g.sim.score[0]=3;__g.sim.phase='play';__g.sim.clock=.05;for(let i=0;i<220;i++)__g.tick(1/60)}"); g.wait_for_timeout(300); snap(); print(g.evaluate("[__sent.map(x=>x.type+':'+(x.place||'')),document.querySelector('#board')?.innerText,__g.S.open,localStorage.length]")); g.click('[data-a=next]'); print(g.evaluate("__g.mode"))
    b.close()
print('errors',errs[:5]); n=5; w,h=430,860; rows=-(-len(ims)//n); c=Image.new('RGB',(w*n,h*rows)); [c.paste(i,((k%n)*w,(k//n)*h)) for k,i in enumerate(ims)]; c.save('shots/play.png')
