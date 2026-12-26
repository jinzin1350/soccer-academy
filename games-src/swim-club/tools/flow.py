from bot import *
serve(9070,'/tmp/site')
def ok(n,c): print(('ok   ' if c else 'FAIL ')+n,flush=True)
with sync_playwright() as p:
    # watch first, then swim; pause; levels; again
    for gm,i in (('swim-free',4),('swim-breast',7)):
        b=B(p,gm,844,390,9070,'#test'); g=b.g; g.evaluate("i=>__g.play(i)",i); w=g.evaluate("()=>__g.mode"); b.run(60); b.snap(); b.run(460); ok(f'{gm} {i} watch={w} then swim',g.evaluate("()=>['swim','done','card'].includes(__g.mode)"))
        if gm=='swim-breast':
            g.evaluate("()=>__g.play(7)"); 
            if g.evaluate("()=>__g.mode")=='watch': g.evaluate("()=>{for(let k=0;k<700&&__g.mode==='watch';k++)__g.tick(1/40)}")
            b.run(80); x=g.evaluate("()=>__g.race.me.total"); g.click('#back'); ok('pause',g.evaluate("()=>__g.mode")=='pause'); b.run(40); ok('stands still',g.evaluate("()=>__g.race.me.total")==x); g.click('[data-a=go]'); b.run(40); ok('goes on',g.evaluate("()=>__g.race.me.total")>x); g.click('#back'); g.click('[data-a=menu]'); ok('menu',g.evaluate("()=>__g.mode")=='menu')
            g.click('#st'); b.run(20); ok('show',g.evaluate("()=>__g.mode")=='show'); g.click('#show [data-x]'); ok('menu again',g.evaluate("()=>__g.mode")=='menu'); ok('one swimmer left',g.evaluate("()=>__g.scene.children.filter(o=>o.isGroup||o.type==='Group').length")<=4); print(g.evaluate("()=>__g.scene.children.length"))
        if b.er: print(b.er)
        b.sheet(1,f'/tmp/w_{gm}{i}.jpg'); b.b.close()
    # real finger on the line
    for gm,i in (('swim-free',3),('swim-back',3),('swim-breast',1),('swim-breast',4),('swim-fly',3)):
        for T in (0,1):
            b=B(p,gm,*((390,800) if T else (844,390)),9070); g=b.g; g.evaluate("i=>__g.play(i)",i); g.evaluate("()=>{for(let i=0;i<30;i++)__g.tick(1/40)}"); pts=g.evaluate("()=>__g.TR.pts"); 
            if not pts: print('no path',gm); continue
            W,H=(390,800) if T else (844,390); ins=all(20<x<W-20 and 40<y<H-40 for x,y in pts); q=pts[0]; g.mouse.move(*q); g.mouse.down()
            for n in range(1,96*3+20,3): x,y=pts[(n)%96]; g.mouse.move(x+4,y+3); g.evaluate("()=>{for(let i=0;i<3;i++)__g.tick(1/40)}"); (b.snap() if n in (31,61) else 0)
            g.mouse.up(); L=g.evaluate("()=>[__g.TR.laps,Math.round(100*__g.TR.good/__g.TR.n)]"); ok(f'{gm} {i} tall={T} inside={ins} laps={L}',ins and L[0]>=2 and not b.er); b.sheet(2,f'/tmp/p_{gm}{i}{T}.jpg'); b.b.close()
    # swipe up on OUT breathes, real touches
    b=B(p,'swim-fly',844,390,9070); g=b.g; g.evaluate("()=>__g.play(5)")
    b.g.evaluate("()=>{for(let i=0;i<3000&&!(__g.race.me.st==='swim'&&__g.race.me.arrived&&__g.race.me.next==='R'&&__g.race.me.since>=1);i++)auto(1,1/40)}"); n0=g.evaluate("()=>__g.race.me.breaths"); g.mouse.move(740,300); g.mouse.down(); g.mouse.move(740,240,steps=4); g.mouse.up(); ok('swipe breathes',g.evaluate("()=>__g.race.me.breaths")==n0+1)
    # bad child: licence report shows the mistake
    b.g.evaluate("()=>{__g.play(9);for(let i=0;i<2600&&__g.mode!=='report';i++){const s=__g.race.me,c=__g.center&&__g.center();if(__g.mode==='swim'){if(c)__g.act('L');else if(s.st==='swim'&&i%22===0)__g.act(s.next)}__g.tick(1/40)}}"); b.run(20); b.ims=[]; b.snap(); print(g.evaluate("()=>[__g.mode,__g.race.all.map(s=>s.fault),document.querySelector('#eye').innerText]")); g.set_viewport_size({'width':390,'height':800}); b.run(5); b.ims[0].save('/tmp/rep.jpg'); b.ims=[]; b.snap(); b.ims[0].save('/tmp/rept.jpg'); print(b.er)
    # tall career race, stop
    b=B(p,'swim-coach',390,800,9070); g=b.g; g.click('#career [data-w="1"]'); 
    for d in range(3): g.click('#career [data-t="arms"]'); b.run(140); ok('day '+str(d),g.evaluate("()=>__g.SV.c.day")==d+1)
    g.click('#career [data-a=race]'); b.run(200); g.click('#back'); g.click('[data-a=menu]'); ok('back to desk',g.evaluate("()=>__g.mode")=='career'); g.click('#career [data-a=race]')
    for k in range(30):
        b.run(100)
        if g.evaluate("()=>__g.mode")=='card': break
    print(g.evaluate("()=>[document.querySelector('#sheet').innerText,__g.SV.c]"),b.er)
