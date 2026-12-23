import sys,http.server,threading,functools,os,io; from playwright.sync_api import sync_playwright; from PIL import Image
root=os.path.join(os.path.dirname(__file__),'..','site')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port): h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=root)); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
def open_(b,port,V={'width':794,'height':390}):
    errs=[]; g=b.new_page(viewport=V); g.on('pageerror',lambda e:errs.append(str(e))); g.on('console',lambda m:errs.append(m.text) if m.type=='error' else 0); g.goto(f'http://127.0.0.1:{port}/game/pitch-crew/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); return g,errs
def snap(g,n=1,dt=1/30): g.evaluate("([n,d])=>{for(let i=0;i<n;i++)__g.tick(d);__g.draw()}",[n,dt]); return Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90)))
def sheet(ims,c,f):
    w,h=ims[0].size; W=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
    for i,m in enumerate(ims): W.paste(m,((i%c)*w,(i//c)*h))
    W.save(f,quality=88)
