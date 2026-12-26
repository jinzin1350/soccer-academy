import sys,base64; sys.path.insert(0,'tools'); from shoot import *
import struct
serve(8896); errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    for nm,vp in (('menu',{'width':412,'height':860}),('menuland',{'width':844,'height':390})):
        g=b.new_page(viewport=vp); g.on('pageerror',lambda e:errs.append(str(e)))
        g.goto('http://127.0.0.1:8896/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
        g.evaluate("()=>{for(let i=0;i<50;i++)__g.tick(1/60);__g.draw()}"); g.screenshot(path=f'shots/{nm}0.png')
        g.click('[data-l="2"]'); g.wait_for_timeout(200); g.evaluate("__g.draw()"); g.screenshot(path=f'shots/{nm}.png')
        if nm=='menu':
            print(g.evaluate("[__g.S.level,__g.S.music]")); g.click('[data-a=mus]'); print('music off',g.evaluate("__g.S.music")); g.click('[data-a=mus]')
            r=g.evaluate("""async()=>{const t=await __g.au.renderTune();const u=t.parts.map(d=>{const i=new Int16Array(d.length);for(let k=0;k<d.length;k++)i[k]=d[k]*32000;const b=new Uint8Array(i.buffer);let s='';for(let k=0;k<b.length;k+=8192)s+=String.fromCharCode(...b.subarray(k,k+8192));return btoa(s)});return [t.rate,u]}""")
            for k,u in enumerate(r[1]): open(f'/tmp/tune{k}.raw','wb').write(base64.b64decode(u))
            print('rate',r[0])
            g.click('[data-a=play]'); g.evaluate("()=>{for(let i=0;i<5;i++)__g.tick(1/60)}"); 
            if g.query_selector('[data-a=go]'): g.click('[data-a=go]')
            print('sim level',g.evaluate("[__g.sim.level,__g.mode]")); g.evaluate("()=>{for(let i=0;i<260;i++)__g.tick(1/60);__g.draw()}"); g.screenshot(path='shots/playing.png')
    b.close()
print('errors',errs)
