import sys,json; sys.path.insert(0,'tools'); from shot import *
serve(8815); ok=[]; tall=len(sys.argv)>1 and sys.argv[1]=='t'
def check(c,l): ok.append(bool(c)); print(("PASS " if c else "FAIL ")+l,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8815)
    if tall: g.set_viewport_size({'width':384,'height':760})
    tag='t' if tall else 'w'
    def shot(n): snap(g,2).save(f'shots/car_{tag}_{n}.jpg')
    g.evaluate("()=>{const S=__g.S;S.met=S.free=true;for(const k in __g.GAME)S.demo[k]=1;S.stars={gates:2,aim:2,pass:1};__g.setLv(1);__g.toBlock();__g.leave('gates')}"); snap(g,8)
    a=g.evaluate("JSON.stringify(__g.Q.mySkills(__g.S,'kian'))"); g.evaluate("()=>{__g.startGame('ken');const r=__g.roam;r.game.over=true;__g.cur.events.push({type:'done',score:5,stars:3});__g.tick(1/60)}"); g.wait_for_timeout(1700); shot('train')
    c=g.locator('.card').inner_text().replace('\n',' '); z=g.evaluate("JSON.stringify(__g.Q.mySkills(__g.S,'kian'))"); print(a,z); check(json.loads(z)['dribble']==json.loads(a)['dribble']+1 and '→' in c,'stars train a skill: '+c[:150]); g.click('.card [data-a=block]'); snap(g,6)
    # a captain joins
    g.evaluate("()=>{__g.S.crew=[];__g.startDuel('kenc');__g.duel.score=[3,1];__g.duel.events.push({type:'end',win:true});__g.tick(1/60)}"); g.wait_for_timeout(2100); shot('join'); c=g.locator('.card').inner_text().replace('\n',' '); check('Dez joins your team' in c,c[:170])
    g.click('.card [data-a=team]'); shot('team1'); g.click('[data-a=shutteam]'); snap(g,6); check(g.evaluate("__g.mode")=='roam','back on the street')
    check('of 4' in g.evaluate("(()=>{const f=__g.FOLK.maya.ring,h=__g.roam.hero;h.x=f[0];h.z=f[1];for(let i=0;i<9;i++)__g.tick(1/60);return document.querySelector('#prompt').innerText})()"),'the stadium is shut without a team')
    g.evaluate("()=>{const S=__g.S;S.crew=['juno'];S.stars['c-nor']=3;S.stars['c-bea']=3;S.stars['c-dis']=3;S.coins=0;for(let i=0;i<30;i++)__g.tick(1/60)}"); g.evaluate("()=>{const f=__g.FOLK.maya.ring,h=__g.roam.hero;h.x=f[0]+5;for(let i=0;i<9;i++)__g.tick(1/60);h.x=f[0];h.z=f[1];for(let i=0;i<9;i++)__g.tick(1/60)}"); shot('ring'); g.locator('#prompt button').click(force=True)
    for i in range(2): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
    g.evaluate("()=>{window.__left=undefined;__g.toBlock();__g.teamUI('cup')}"); snap(g,2); shot('cup'); check(g.locator('.cupl button:enabled').count()==1,'only the first match is open'); g.click('.card [data-a=team]'); shot('team'); l=g.evaluate("__g.Q.lineup(__g.S)"); check(l[3]=='nor' and len(set(l))==4 and None not in l,f'a sensible five {l}')
    g.click('.five [data-slot="1"]'); k=g.locator('.bench [data-put]').first.get_attribute('data-put'); g.click(f'.bench [data-put={k}]'); check(g.evaluate("__g.Q.lineup(__g.S)[1]")==k,'children can change the five'); g.click('.card [data-a=cup]'); g.click('[data-cup="0"]'); g.wait_for_timeout(900); check(g.evaluate("window.__left")==0,'off to the stadium')
    u=g.url.split('/game/')[0]; g.goto(u+'/game/stadium-league/index.html#crewtest'); g.wait_for_function("window.__g&&__g.mode==='play'",timeout=120000); g.evaluate("__g.setLv(1);__g.setAuto(true);for(let i=0;i<150;i++)__g.tick(1/30);__g.draw()"); g.screenshot(path=f'shots/car_{tag}_match.jpg',type='jpeg',quality=85)
    own=g.evaluate("localStorage.getItem('kickademy.league.me')"); print([x for x in g.evaluate("__g.K.line(__g.S).map(p=>p.name)")])
    g.evaluate("()=>{__g.sim.score=[3,1];__g.sim.clock=.2;let k=0;while(__g.mode!=='end'&&k++<4000)__g.tick(1/30);for(let i=0;i<70;i++)__g.tick(1/30);__g.draw()}"); g.wait_for_timeout(300); g.screenshot(path=f'shots/car_{tag}_won.jpg',type='jpeg',quality=85); c=g.locator('.card').inner_text().replace('\n',' '); check('You win' in c,c[:140]); g.click('[data-a=city]'); check(g.evaluate("window.__left")==True,'back to the city'); check(g.evaluate("localStorage.getItem('kickademy.league.me')")==own,'the child’s own Stadium League club is untouched')
    g.goto(u+'/game/pitch-crew/index.html#test'); g.wait_for_function("window.__g&&__g.mode!=='load'",timeout=120000); g.wait_for_timeout(300); snap(g,3); shot('back'); print(g.inner_text('.card').replace('\n',' | ')); g.evaluate("document.querySelector('.card [data-a=go]').click()"); check(g.evaluate("[__g.S.cup,__g.mode]")==[1,'roam'],'the win is kept'); print('')
    for i in range(3):
        if g.locator('#say').is_visible(): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
    g.evaluate("()=>{localStorage.removeItem('x')}"); g.click('#pause'); g.click('[data-a=menu]'); snap(g,6); shot('title'); print('errors',e); print(sum(ok),'of',len(ok))
