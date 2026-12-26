import sys,http.server,threading,functools,io,subprocess; from playwright.sync_api import sync_playwright; from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port,d='/home/claude/swim/public'): threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d)).serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
def page(p,w,h,port,src="view"):
    subprocess.run("cd /home/claude/swim && npx esbuild tools/%s.js --bundle --format=iife --loader:.json=json --outfile=public/view.js.tmp --log-level=error && mv public/view.js.tmp /tmp/view.js"%src,shell=True,check=True)
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':w,'height':h}); g.er=[]; g.on('pageerror',lambda e:print('ERR',e)); g.on('console',lambda m:print('LOG',m.text[:600]) if m.type in('error',) else 0); g.goto(f'http://127.0.0.1:{port}/LICENSE.txt'); g.set_content('<body style="margin:0"></body>'); g.evaluate("()=>{const f=window.fetch;window.fetch=(u,o)=>f('http://127.0.0.1:%d/'+u,o)}"%port); g.add_script_tag(path='/tmp/view.js'); g.wait_for_function('window.ready',timeout=60000); return g
def shot(g): g.evaluate('V.draw()'); return Image.open(io.BytesIO(g.screenshot()))
def sheet(ims,c,f):
    w,h=ims[0].size; W=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
    for i,m in enumerate(ims): W.paste(m,((i%c)*w,(i//c)*h))
    W.save(f)
