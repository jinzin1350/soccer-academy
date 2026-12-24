# A child who presses anything at any time, in the real page: after every single frame the camera and everyone on the pitch must still be somewhere
import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8861) if 'live' not in sys.argv else __import__('threading').Thread(target=__import__('http.server',fromlist=['x']).ThreadingHTTPServer(('127.0.0.1',8861),__import__('functools').partial(type('H',(__import__('http.server',fromlist=['x']).SimpleHTTPRequestHandler,),{'log_message':lambda s,*a:None}),directory='/tmp/livegame')).serve_forever,daemon=True).start(); R=[]
def check(c,l): R.append(bool(c)); print(('PASS ' if c else 'FAIL ')+l,flush=True)
JS="""([game,seed,drill,frames])=>{const g=__g;let r=seed;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};const rn=Math.random;let over=0,reps=0,goals=0,ends=0,seen={};
if(drill>=0){g.startDrill(()=>{over=1});g.drill.i=drill;g.step0()}else g.play();let pd=0,sd=0,was='';
for(let k=0;k<frames&&!over;k++){const s=g.sim;if(!s)break;if(rn()<.05){g.inp.jx=rn()*2-1;g.inp.jy=rn()*2-1}if(rn()<.07){pd?g.passUp():g.passDown();pd=!pd}if(rn()<.07){sd?g.endAim():g.shootDown();sd=!sd}if(g.aim.on){g.aim.dx=rn()*160-80;g.aim.dy=rn()*160-80}if(rn()<.02)g.skillDown();
 const h=g.hint=s.hint&&s.hint();if(h&&rn()<.25)rn()<.7?g.shootDown():(g.passDown(),g.passUp());
 try{g.tick([1/60,1/30,.05][k%3])}catch(e){return {err:String(e.stack).slice(0,500),k}}
 if(g.mode!==was){if(g.mode==='replay')reps++;if(g.mode==='goal')goals++;if(g.mode==='end')ends++;was=g.mode}if(g.drill)seen[g.drill.i]=1;if(g.mode==='end'&&k%400===0)g.play();
 const c=g.cam,v=[c.position.x,c.position.y,c.position.z,c.fov,c.quaternion.x,c.quaternion.w,s.ball.x,s.ball.y,s.ball.z];for(const q of g.players){const o=q.pl.group.position;v.push(o.x,o.y,o.z)}if(v.some(q=>!isFinite(q)))return {nan:v.slice(0,9).map(String),k,mode:g.mode,act:s.p.filter(p=>p.act).map(p=>p.id+JSON.stringify(p.act,(a,b)=>a==='q'&&typeof b==='object'?0:b).slice(0,200))}}
g.draw();return {ok:1,goals,reps,ends,steps:Object.keys(seen).join(),over}}"""
GAMES=[a for a in sys.argv[1:] if a in('stadium-league','street-3v3')] or ['stadium-league','street-3v3']
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    for game in GAMES:
        for W,H in ((844,390),(390,800)):
            g=b.new_page(viewport={'width':W,'height':H}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); g.goto(f'http://127.0.0.1:8861/game/{game}/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); g.evaluate('()=>{__g.S.seen=true}'); bad=[]; tot={'goals':0,'reps':0,'ends':0}; st=set()
            for n in range(24 if game=='stadium-league' else 0):
                r=g.evaluate(JS,[game,100+n*77,[4,4,4,3,2,6][n%6],700]); (bad.append(r) if not r.get('ok') else st.update(r['steps'].split(',')))
            if game=='stadium-league': check(not bad,f'{game} {W}: practice, 24 times with any button, steps {sorted(st)} {str(bad[:1])[:600]}'); bad=[]
            for n in range(5):
                r=g.evaluate(JS,[game,900+n*131,-1,6000]); 
                if r.get('ok'):
                    for k in tot: tot[k]+=r[k]
                else: bad.append(r)
            check(not bad,f'{game} {W}: five long matches {tot} {str(bad[:1])[:600]}'); check(not er,f'{game} {W}: errors {er[:2]}'); g.close()
print(sum(R),'/',len(R))
