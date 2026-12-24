import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8844); ims=[]; W,H=(390,800) if 't' in sys.argv else (844,390)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.on('response',lambda r:er.append(r.url) if r.status>399 else 0)
    g.add_init_script("localStorage.setItem('kickademy.growth.me',JSON.stringify({level:3,heroes:{},coach:{}}))"); g.goto('http://127.0.0.1:8844/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate("()=>{__g.setLv(2);__g.S.coins=400}")
    def s(n=2): g.wait_for_timeout(900); ims.append(snap(g,n))
    g.click('[data-t=cards]:not(section)'); s(); print('gifts',g.evaluate("__g.K.gifts(__g.S)")); g.click('[data-a=gift]'); s(); g.evaluate("document.querySelector('[data-a=open]').click()"); g.wait_for_timeout(300); s(); print(g.evaluate("__g.S.own.join()"))
    g.click('[data-up]'); print('upgraded',g.evaluate("JSON.stringify([__g.S.lv,__g.S.coins])")); s(); g.click('[data-into]'); s(); print('eleven',g.evaluate("__g.S.xi.join()+' squad '+__g.S.squad.join()"))
    for _ in range(2): g.evaluate("()=>{__g.toMenu('cards')}"); g.click('[data-a=gift]'); g.evaluate("document.querySelector('[data-a=open]').click()"); g.wait_for_timeout(200); g.click('[data-a=shut]')
    print('gifts left',g.evaluate("__g.K.gifts(__g.S)"),g.locator('.cards').count(),g.inner_text('.panel .tip')); s(); g.evaluate("()=>{__g.S.own.push('aria');__g.cardSheet('aria')}"); s()
    print(g.evaluate("JSON.stringify(__g.K.STARS.map(p=>p.name+' '+__g.K.ovr(p)))"),g.evaluate("JSON.stringify(__g.K.MATES.slice(0,12).map(p=>p.name+' '+__g.K.ovr(p)))")); print(er[:4]); sheet(ims,4 if W<500 else 3,'/tmp/cardui.jpg')
