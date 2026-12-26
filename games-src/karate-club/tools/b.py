import sys,os,io,http.server,threading,functools; from playwright.sync_api import sync_playwright; from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port,d='/tmp/site'): h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d)); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
class Game:
    def __init__(s,p,g,w=800,h=360,port=8950,srv=True):
        if srv: serve(port)
        s.er=[]; s.b=p.chromium.launch(args=ARGS); s.g=s.b.new_page(viewport={'width':w,'height':h}); s.g.on('pageerror',lambda e:s.er.append(str(e)[:400])); s.g.on('console',lambda m:s.er.append(m.text[:300]) if m.type=='error' else 0); s.g.goto(f'http://127.0.0.1:{port}/game/karate-club/index.html#test&g={g}'); s.wait("window.__g&&__g.mode==='menu'",timeout=int(os.environ.get('WT','40000'))); s.i=[]
    def wait(s,c,**k):
        try: s.g.wait_for_function(c,**k)
        except Exception: print('ERR',s.er[:4]); raise SystemExit
    def js(s,c,a=None): return s.g.evaluate(c,a)
    def T(s,t,bot=None,d=1/40): return s.js("([t,q,d])=>{let i=0;for(;i<t/d;i++){if(q!==null&&__g.mode==='play')__g.p.bot?.(q,d);__g.tick(d);if(__g.mode==='card')break}return __g.mode}",[t,bot,d])
    def snap(s): s.js("()=>{__g.tick(1/120);__g.draw()}"); s.i.append(Image.open(io.BytesIO(s.g.screenshot(type='jpeg',quality=88))))
    def play(s,i): s.js("i=>__g.play(i)",i)
    def level(s,i,q,lim=240): return s.js("([i,q,lim])=>{__g.play(i);const d=1/30;let t=0;for(;t<lim;t+=d){if(__g.mode==='play')__g.p.bot(q,d);__g.tick(d);if(__g.mode==='card')break}const r=__g.res||{};return {r:JSON.stringify({us:r.us,them:r.them,pts:r.pts,riv:r.riv,stars:r.stars,home:r.home,made:r.made,he:r.he}),m:__g.mode,t:+t.toFixed(0),g:__g.L.goals.map(g=>__g.mode==='card'?!!g[1](r):null)}}",[i,q,lim])
    def sheet(s,c,f):
        w,h=s.i[0].size; W=Image.new('RGB',(w*c,h*((len(s.i)+c-1)//c)))
        for i,m in enumerate(s.i): W.paste(m,((i%c)*w,(i//c)*h))
        W.save(f,quality=86); s.i=[]
