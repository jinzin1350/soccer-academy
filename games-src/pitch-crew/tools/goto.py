import sys; sys.path.insert(0,'tools'); from shot import *
serve(8842); up='up' in sys.argv; ok=[]; V={'width':390,'height':794} if up else {'width':844,'height':390}
def check(c,l,x=''): ok.append(bool(c)); print(("PASS " if c else "FAIL ")+l,x if not c else '',flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8842,V); im=[]
    def fresh(extra=''):
        g.evaluate("()=>{const S=__g.S;window.__left=undefined;S.met=S.free=true;S.cup=0;S.cupLost=false;S.crew=['juno'];S.tips.duel=5;for(const k in __g.GAME)S.demo[k]=S.seen[k]=1;S.stars={gates:3,aim:2,pass:2,duel:3,'c-chi':3,'c-ken':3,'c-hig':3,chi:2,ken:2,hig:2};__g.setLv(4);__g.store();"+extra+"}")
    left=lambda:(g.wait_for_timeout(900),g.evaluate("window.__left"))[1]
    fresh(); g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); im.append(snap(g,20)); check('Next: Stadium match 1' in g.inner_text('#menu'),'the start page offers the match',g.inner_text('#menu')); g.click('#menu [data-a=next]'); check(left()==0,'one tap from the start page to the stadium')
    fresh(); g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); g.click('.road li:nth-child(3) button'); snap(g,3); im.append(snap(g,1)); g.click('.card .big[data-cup]'); check(left()==0,'Win the cup on the start page, then PLAY MATCH 1')
    fresh('__g.toBlock()'); snap(g,20); g.wait_for_timeout(500); snap(g,3); check('Stadium match 1' in g.inner_text('#obj'),'the bar says it too',g.inner_text('#obj')); im.append(snap(g,1)); g.click('#obj button'); check(left()==0,'GO goes straight in')
    fresh('__g.toBlock()'); g.evaluate("()=>{const h=__g.roam.hero,f=__g.FOLK.maya.ring;h.x=f[0];h.z=f[1]}"); snap(g,5); g.locator('#prompt button').click(force=True); check(left()==0,'PLAY beside Coach Maya goes straight in')
    fresh('__g.toBlock()'); snap(g,3); g.click('#map'); im.append(snap(g,2)); g.click('.arena'); check(left()==0,'the stadium on the map')
    fresh('__g.toBlock()'); snap(g,3); g.click('#map'); g.click('[data-place=hig]'); [g.evaluate("__g.draw()") for _ in range(8)]; g.wait_for_timeout(200); im.append(snap(g,2)); g.click('[data-to=hig2]'); g.wait_for_timeout(1100); snap(g,3); check(g.evaluate("__g.roam.game&&__g.roam.game.id")=='hig2','any mission: map, place, mission',g.evaluate("[__g.mode,__g.roam.game&&__g.roam.game.id]"))
    g.evaluate("__g.leave('hig2')"); snap(g,2); g.click('#map'); g.click('[data-place=ken]'); g.click('[data-to=kenc]'); g.wait_for_timeout(1100); snap(g,2); check(g.evaluate("__g.mode")=='duel','a captain too')
    g.evaluate("()=>{__g.duel.score[0]=3;__g.duel.events.push({type:'end',win:true});__g.tick(1/60)}"); g.wait_for_timeout(2100); snap(g,2); check('Next: Stadium match 1' in g.inner_text('.card'),'after a captain match'); g.click('.card [data-a=next]'); check(left()==0,'and from there')
    for sc,t in (([3,1],'Through!'),([0,2],'So close!')):
        fresh(); g.evaluate("s=>localStorage.setItem(__g.MKEY,JSON.stringify({v:1,i:0,back:true,score:s}))",sc); g.reload(); g.wait_for_function('window.__g&&__g.mode!=="load"',timeout=90000); im.append(snap(g,6)); tx=g.inner_text('.card'); check(t in tx,'back from the match: '+t,tx); print('   ',tx.replace('\n',' | '))
        if sc[0]: g.click('.card [data-a=next]'); check(left()==1,'and straight to match 2')
        else: g.click('.card [data-cup]'); check(left()==0,'try again at once')
    print(e[:3],sum(ok),'/',len(ok)); sheet(im,3 if not up else 7,'shots/goto%s.jpg'%('_up' if up else ''))
