import sys,re; sys.path.insert(0,'tools'); from shot import *
src=open('tools/e2e.py').read(); BOT=re.search(r'BOT="""(.*?)"""',src,re.S).group(1); BOT=BOT.replace("while(t<max&&__g.mode!=='end')","while(t<max&&__g.mode!=='end'&&__g.duel)")
serve(8805); ok=[]
def check(c,l): ok.append(bool(c)); print(("PASS " if c else "FAIL ")+l,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8805); g.evaluate("()=>{__g.S.met=__g.S.free=true;for(const k in __g.GAME)__g.S.demo[k]=1;__g.setLv(4)}"); g.click('[data-a=play]'); snap(g,5)
    put=lambda x,z,y=0:(g.evaluate("([x,z,y])=>{const r=__g.roam,h=r.hero;h.x=x;h.z=z;h.yaw=y;h.vx=h.vz=0;h.act=null;__g.cy=y;__g.snap=true;Object.assign(r.ball,{x,z,owner:h})}",[x,z,y]))
    # out of the block, over the tram street, into Chinatown on foot
    put(-17,-20.3,-1.5708); r=g.evaluate("()=>{__g.inp.jy=-1;__g.inp.run=true;for(let i=0;i<60*14;i++)__g.tick(1/60);__g.inp.jy=0;return [__g.roam.hero.x,__g.roam.hero.z]}"); check(r[0]<-27,f'walks out of the block across the streetcar street {r}')
    put(-25.6,40,3.1416); r=g.evaluate("()=>{let hit=0,near=99;for(let i=0;i<60*40;i++){__g.tick(1/60);const h=__g.roam.hero,z=__g.world().tram.position.z;if(__g.world().held)hit++;}return [hit,__g.roam.hero.x,__g.roam.hero.z,__g.world().tram.position.z]}"); check(r[0]>60 and abs(r[1]+25.6)<.5 and abs(r[2]-40)<.5,f'the streetcar waits for a child on the rails {r}')
    g.click('#map'); check(g.locator('.city button').count()==12,'the map has twelve places'); g.click('.city [data-g=ken]'); snap(g,30); check(g.evaluate("[__g.mode,Math.round(__g.roam.hero.x)]")==['roam',-159],'rides to Kensington Market')
    g.wait_for_timeout(1300); f=g.evaluate("__g.FOLK.kenc.ring"); put(f[0],f[1]); snap(g,25); check('Win a star in Kensington Market' in g.locator('#prompt').inner_text() and g.locator('#prompt button').count()==0,'the captain waits for a star first')
    f=g.evaluate("__g.FOLK.ken.ring"); put(*f); snap(g,25); g.locator('#prompt button').click(force=True)
    for i in range(2): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
    check(g.evaluate("__g.roam.game.id")=='ken','Market Rush starts')
    g.evaluate("""()=>{let t=0;const {hypot,sin,cos}=Math;while(__g.mode==='game'&&t<120){const r=__g.roam,h=r.hero,q=r.game.items.filter(q=>!q.got).sort((a,c)=>hypot(a.x-h.x,a.z-h.z)-hypot(c.x-h.x,c.z-h.z))[0];if(q){h.x=q.x;h.z=q.z;Object.assign(r.ball,{owner:h})}for(let i=0;i<30&&__g.mode==='game';i++){__g.tick(1/60);t+=1/60}}}"""); g.wait_for_timeout(1700); snap(g,3)
    c=g.locator('.card').inner_text(); check('Dez' in c and g.evaluate("__g.S.stars.ken")>=1,'stars, and the captain is ready: '+c.replace('\n',' ')[:120]); snap(g,1).save('shots/end_ken.jpg'); g.click('.card [data-a=block]'); snap(g,5)
    f=g.evaluate("__g.FOLK.kenc.ring"); put(*f); snap(g,25); g.locator('#prompt button').click(force=True)
    for i in range(2): g.evaluate("()=>__g.talk&&__g.nextLine()"); snap(g,2)
    check(g.evaluate("[__g.mode,document.querySelector('#n1').textContent,Math.round(__g.root.position.x)]")==['duel','DEZ',149],'the match is on the Kensington pitch')
    for tr in range(6):
        r=g.evaluate(BOT,200); g.wait_for_timeout(2100); snap(g,3); print('  match',r,g.evaluate("__g.duel.score"))
        if g.evaluate("__g.S.stars['c-ken']"): break
        g.click('.card [data-a=again]')
    c=g.locator('.card').inner_text(); check('Dez joins your team' in c,'beating Dez wins the neighbourhood: '+c.replace('\n',' ')[:130]); snap(g,1).save('shots/end_kenc.jpg'); g.click('.card [data-a=block]'); snap(g,20)
    r=g.evaluate("[__g.mode,__g.root.position.x,Math.round(__g.roam.hero.x),__g.S.crew.length]"); check(r[0]=='roam' and r[1]==0 and abs(r[2]+148)<4 and r[3]==0,f'back on the street there {r}')
    # every mission starts, can be left, and ends without an error
    for i in ['chi','ita','hig','nor','gre','dis','har','bea','blu','ken2','ken3','chi2','chi3','ita2','ita3','hig2','hig3','nor2','nor3','gre2','gre3','dis2','dis3','har2','har3','bea2','bea3','blu2','blu3']:
        g.evaluate("i=>{__g.ride(i.slice(0,3));__g.startGame(i);for(let k=0;k<200;k++)__g.tick(1/60)}",i); m=g.evaluate("__g.mode"); g.evaluate("()=>{const r=__g.roam;if(__g.mode==='game'&&!r.game.over){r.game.over=true;__g.cur.events.push({type:'done',score:5,stars:2});__g.tick(1/60)}}"); g.wait_for_timeout(1650); t=g.locator('.card').inner_text().replace('\n',' '); 
        check(i in g.evaluate("Object.keys(__g.S.stars)") and 'undefined' not in t and 'NaN' not in t,f'{i}: {t[:110]}'); g.locator('.card [data-a=block]').click(); snap(g,4)
    check('Beat all 10' in g.evaluate("()=>{const f=__g.FOLK.towc;const r=__g.roam;__g.ride('tow');r.hero.x=f.ring[0];r.hero.z=f.ring[1];for(let i=0;i<20;i++)__g.tick(1/60);return document.querySelector('#prompt').textContent}"),'the City Final stays shut until ten captains are beaten')
    g.evaluate("()=>{for(const k of ['ken','chi','ita','hig','nor','gre','dis','har','bea','blu'])__g.S.stars['c-'+k]=3;__g.startDuel('towc')}"); snap(g,40).save('shots/final.jpg'); check(g.evaluate("document.querySelector('#n1').textContent")=='THE SIX','the City Final')
    g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); check(g.evaluate("__g.S.stars.ken")>=1,'progress is kept')
    print(sum(ok),'/',len(ok),e[:4])
