import sys,io,threading,http.server,functools,json; from playwright.sync_api import sync_playwright; from PIL import Image
class HH(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(p): h=http.server.ThreadingHTTPServer(('127.0.0.1',p),functools.partial(HH,directory='/tmp/wsite'));threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
class W:
    def __init__(s,p,w=960,h=540,port=8870,q=1,touch=False,z='central'):
        serve(port); s.er=[]; s.b=p.chromium.launch(args=ARGS); c=s.b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch); s.g=c.new_page(); s.g.on('pageerror',lambda e:s.er.append(str(e)[:600])); s.g.on('console',lambda m:s.er.append(m.text[:900]) if m.type in('error','warning') else 0); s.g.goto(f'http://127.0.0.1:{port}/game/city/index.html#test&q{q}&z={z}')
        try: s.wait('!!window.__w')
        except Exception as x: print('ERR',str(x)[:300],s.er[:4]); raise SystemExit
        s.i=[]
    def wait(s,q,t=120):
        import time;e=time.time()+t
        while not s.g.evaluate('()=>!!('+q+')'):
            if time.time()>e: raise Exception('waited for '+q)
            time.sleep(.2)
    def js(s,c,a=None): return s.g.evaluate(c,a)
    def free(s,p,t,f=56): s.js("([p,t,f])=>__w.free(p,t,f)",[p,t,f]); s.snap(0)
    def snap(s,d=1):
        if d: s.js("()=>__w.draw()")
        s.i.append(Image.open(io.BytesIO(s.g.screenshot(type='jpeg',quality=90))))
    def T(s,t,d=1/30): s.js("([t,d])=>{for(let i=0;i<t/d;i++)__w.tick(d)}",[t,d])
    def sheet(s,c,f):
        w,h=s.i[0].size;S=Image.new('RGB',(w*c,h*((len(s.i)+c-1)//c)))
        for i,m in enumerate(s.i): S.paste(m,(i%c*w,i//c*h))
        S.save(f,quality=88); s.i=[]
