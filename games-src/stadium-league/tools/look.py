import sys; sys.argv=[sys.argv[0]]+sys.argv[1:]
src=open('/tmp/look.py').read().split("with sync_playwright()")[0]; exec(src)
tall=len(sys.argv)>1 and sys.argv[1]=='t'; W=(384,729) if tall else (729,384)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W[0],'height':W[1]}); g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:m.type=='error' and print(m.text[:400])); g.goto('http://127.0.0.1:8860/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=90000)
    T="for(let i=0;i<6;i++)__g.tick(.1);__g.draw()"; n=0
    def s(): 
        global n; g.evaluate(T); g.screenshot(path=f'/tmp/face/L{n}.png'); n+=1
    s()
    for t in ('team','sign','table'): g.click(f'[data-t={t}]:not(section)'); s()
    g.evaluate("__g.S.coins=400"); g.click('[data-t=sign]:not(section)'); g.click('[data-sign=oba]'); g.click('[data-t=team]:not(section)'); g.click('[data-slot="4"]'); g.click('[data-put=oba]'); print(g.evaluate("JSON.stringify(__g.S.squad)"))
    g.click('[data-t=home]:not(section)'); g.click('[data-a=play]'); g.click('[data-a=go]'); g.evaluate("__g.setAuto(true);for(let i=0;i<130;i++)__g.tick(1/30);__g.draw()"); g.screenshot(path=f'/tmp/face/L{n}.png'); n+=1
    for pl in (1,2):
        g.evaluate(f"__g.setPlace({pl});for(let i=0;i<40;i++)__g.tick(1/30);__g.draw()"); g.screenshot(path=f'/tmp/face/L{n}.png'); n+=1
    r=g.evaluate("""()=>{let k=0;while(__g.mode!=='end'&&k++<12000){if(__g.mode==='replay'||__g.mode==='goal')document.querySelector('#skip').click();__g.tick(1/30)}for(let i=0;i<70;i++)__g.tick(1/30);__g.draw();return [__g.mode,k,__g.sim.score,__g.S.season.round,__g.S.coins]}"""); print(r); g.screenshot(path=f'/tmp/face/L{n}.png'); n+=1
from PIL import Image
c=4 if tall else 3; S=Image.new('RGB',(W[0]*c,W[1]*(-(-n//c))))
for i in range(n): S.paste(Image.open(f'/tmp/face/L{i}.png').convert('RGB'),((i%c)*W[0],(i//c)*W[1]))
S.save('/tmp/face/L.jpg',quality=88)
