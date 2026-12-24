import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8850); ims=[]
CUP="""()=>{const G={shot:7,dribble:5,pass:6,speed:8};__g.fromApp({type:'club',club:null,cup:{week:'2026-12-21',table:[],results:{},foes:[
 {id:'11111111-1111-1111-1111-111111111111',a:3,b:3,kit:1,number:8,squad:['dex','suki','yara','oba'],hero:'zuri',level:9,skills:G,xi:['atlas','aria','nova','maya','rex','tara','sana','kenji','luca','blaze'],lv:{atlas:3,aria:5,nova:2,bogus:4,rex:9}},
 {id:'22222222-2222-2222-2222-222222222222',a:4,b:1,kit:4,number:3,squad:['sam','ines','theo','nora'],hero:'mika',level:2,skills:{shot:3,dribble:5,pass:3,speed:3}},
 {id:'33333333-3333-3333-3333-333333333333',a:5,b:6,kit:2,number:5,squad:['sam','ines','theo','nora'],hero:'ruby',level:2,skills:{},xi:['<b>','x','y'],lv:'no'}]}})}"""
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    for W,H in ((844,390),(390,800)):
        g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8850/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("__g.setLv(2)"); g.evaluate(CUP); g.evaluate("__g.toMenu('cup')"); a=[snap(g,8)]; print(g.inner_text('.cupb').replace('\n',' | ')[:420])
        for i in (0,1,2): g.evaluate("i=>__g.meet(i)",i); g.wait_for_timeout(900); a.append(snap(g,3)); print(i,g.inner_text('.meet').replace('\n',' ')[:260]); g.click('[data-a=shut]') if i<2 else None
        g.evaluate("()=>__g.meet(0)"); g.click('[data-meet]'); print('names',g.evaluate("__g.players.slice(11).map(p=>p.pl.look.name+' '+p.pl.look.number).join()"),g.evaluate("JSON.stringify(__g.sim.p[13].pw)"),g.evaluate("[__g.sim.ai[1].sp,__g.sim.ai[1].aim,__g.sim.ai[1].gk].map(v=>v.toFixed(2)).join()")); g.evaluate("__g.setAuto(true)"); a.append(snap(g,70)); r=g.evaluate("()=>{let k=0;while(__g.mode!=='end'&&k++<20000)__g.tick(1/30);return [__g.mode,__g.sim.score]}"); print(r,er)
        sheet(a,5,f'/tmp/cup{W}.jpg'); g.close()
