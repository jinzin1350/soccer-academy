import sys; sys.path.insert(0,'tools'); from shot import *
serve(8835); up='up' in sys.argv; V={'width':390,'height':794} if up else {'width':844,'height':390}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8835,V); im=[]; g.evaluate("()=>{const S=__g.S;S.met=S.free=true;S.crew=['juno'];S.coins=120;Object.assign(S.stars,{gates:3,aim:2,pass:2,duel:3,'c-chi':3,'c-ken':3,'c-hig':3,'c-ita':3,chi:2});__g.setLv(3);__g.toBlock()}"); snap(g,3)
    g.evaluate("__g.teamUI('team')"); [g.evaluate("__g.draw()") for _ in range(26)]; g.wait_for_timeout(300); im.append(snap(g,1)); g.evaluate("__g.sheet('')"); g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); im.append(snap(g,10)); g.click('[data-a=room]'); [g.evaluate("__g.draw()") for _ in range(26)]; g.wait_for_timeout(300); im.append(snap(g,1)); g.evaluate("()=>{const r=document.querySelector('.room');r.scrollTop=9999}"); im.append(snap(g,1)); g.evaluate("()=>{const S=__g.S;for(const k of ['gates','aim','pass'])__g.S.demo[k]=1}")
    print(e[:4]); sheet(im,2,'shots/menus%s.jpg'%('_up' if up else ''))
