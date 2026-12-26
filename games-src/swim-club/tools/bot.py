import sys,io,time; from view import serve,ARGS; from playwright.sync_api import sync_playwright; from PIL import Image
BOT="""()=>{window.auto=(n,d)=>{for(let i=0;i<n;i++){const G=__g,s=G.race.me,m=G.mode;
 if(m==='swim'){const L=G.L;if(G.CO){if(G.CO.f&&G.CO.t>.8)document.querySelector('#eye [data-call="'+window.FP(L.style,G.CO.f)+'"]').click()}else{const c=G.center();if(c){if(c.f==='go'){if(!c.w)G.act('L')}else if(c.f==='take'&&c.e<.12)G.act('L');else if(c.f==='kick'&&c.e>=0)G.act('L');else if(c.f==='turn'&&c.e<.15)G.act('L')}else if(s.st==='swim'&&s.arrived&&s.gasp<=0&&(!L.only||L.only==='both'||s.next===L.only)){const side=s.next,b=s.style==='fly'?s.since>=1&&side==='R':s.since>=2;G.act(side);if(b&&!L.auto)s.addAir(side)}}}
 else if(m==='kick'){window.kt=(window.kt||0)+d;if(window.kt>.24){window.kt=0;window.ks=window.ks==='L'?'R':'L';G.kickTap(window.ks)}}
 else if(m==='path'&&G.TR.pts&&!G.TR.done){const P=G.TR.pts,p=P[(G.TR.i+7)%P.length];G.TR.p=p;G.TR.on=true}
 else if(m==='pick'){if(G.E.open){G.E.t+=d;if(G.E.t>1)G.pickSide(G.E.good)}else{G.E.t+=d;if(G.E.t>1.6)document.querySelector('#eye [data-n]').click()}}
 else if(m==='eye'){const E=G.E;E.w=(E.w||0)+d;if(E.w>.8){E.w=0;if(E.step===1)G.choose(E.f?window.FP(E.st,E.f):'OK');else if(E.step===2)G.choose(E.f);else document.querySelector('#eye [data-n]').click()}}
 else if(m==='report'){window.rt=(window.rt||0)+d;if(window.rt>1){window.rt=0;document.querySelector('#eye [data-r]').click()}}
 G.tick(d)}}}"""
class B:
    def __init__(s,p,game,w=844,h=390,port=9050,hash='#test-nowatch'):
        s.er=[]; s.b=p.chromium.launch(args=ARGS); g=s.g=s.b.new_page(viewport={'width':w,'height':h},has_touch=True); g.on('pageerror',lambda e:s.er.append(str(e)[:300]+(e.stack or '')[:300])); g.on('console',lambda m:s.er.append(m.text[:300]) if m.type=='error' and 'voice' not in m.text else 0); g.goto(f'http://127.0.0.1:{port}/game/{game}/index.html{hash}'); g.wait_for_function("window.__g&&['menu','career'].includes(__g.mode)",timeout=120000); g.evaluate(BOT); g.evaluate("()=>{const F=__g.FAULTS;window.FP=(s,f)=>F[s][f].part}"); s.ims=[]
    def snap(s): s.g.evaluate("()=>__g.draw()"); s.ims.append(Image.open(io.BytesIO(s.g.screenshot(type='jpeg',quality=88))).convert('RGB'))
    def run(s,n,d=1/40): s.g.evaluate("([n,d])=>auto(n,d)",[n,d])
    def sheet(s,c,f):
        w,h=s.ims[0].size; W=Image.new('RGB',(w*c,h*((len(s.ims)+c-1)//c)))
        for i,m in enumerate(s.ims): W.paste(m,((i%c)*w,(i//c)*h))
        W.save(f,quality=86)
