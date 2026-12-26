import sys,http.server,threading,functools,io,os; from playwright.sync_api import sync_playwright; from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port,d='/tmp/city3d'): h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d)); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--js-flags=--max-old-space-size=6000"]
SETUP="""async([w,h,hdr,exp])=>{const T=window.T;const r=window.r=new T.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(w,h);r.setClearColor(0,0);r.toneMapping=T.NeutralToneMapping;r.shadowMap.enabled=true;const s=window.s=new T.Scene;const t=await lab.hdr(hdr);t.mapping=T.EquirectangularReflectionMapping;s.environment=t;s.environmentIntensity=exp;}"""
def page(p,port,w,h,hdr='a/kloofendal_48d_partly_cloudy_puresky/kloofendal_48d_partly_cloudy_puresky_1k.hdr',exp=.55):
    serve(port); b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':w,'height':h}); g.set_default_timeout(560000); g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else 0); g.on('pageerror',lambda e:print('E',str(e)[:300])); g.goto(f'http://127.0.0.1:{port}/lab.html'); g.wait_for_function('window.lab'); g.evaluate(SETUP,[w,h,hdr,exp]); return g
def shot(g): return Image.open(io.BytesIO(g.screenshot(omit_background=True)))
