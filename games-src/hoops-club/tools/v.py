import sys,io,http.server,threading,functools,subprocess; from playwright.sync_api import sync_playwright; from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port,d='/home/claude/hoops/public'): h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d)); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
class View:
    def __init__(s,p,w=420,h=420,port=8900):
        o=subprocess.run('cd /home/claude/hoops && npx esbuild tools/view.js --bundle --format=esm --loader:.json=json --outfile=public/view.js',shell=True,capture_output=True,text=True).stderr
        if 'rror' in o: print(o[:3000]); sys.exit(1)
        open('/home/claude/hoops/public/view.html','w').write('<body style="margin:0"><script type="module" src="view.js"></script>'); serve(port); s.b=p.chromium.launch(args=ARGS); s.g=s.b.new_page(viewport={'width':w,'height':h}); s.er=[]; s.g.on('pageerror',lambda e:print('ERR',e)); s.g.on('console',lambda m:print('LOG',m.text) if m.type in('error','log') else 0); s.g.goto(f'http://127.0.0.1:{port}/view.html'); s.g.wait_for_function('window.ready',timeout=60000); s.g.wait_for_timeout(400); s.i=[]
    def js(s,c,a=None): return s.g.evaluate(c,a)
    def snap(s): s.g.evaluate('V.shot()'); s.i.append(Image.open(io.BytesIO(s.g.screenshot(type='jpeg',quality=90))))
    def sheet(s,c,f):
        w,h=s.i[0].size; W=Image.new('RGB',(w*c,h*((len(s.i)+c-1)//c)))
        for i,m in enumerate(s.i): W.paste(m,((i%c)*w,(i//c)*h))
        W.save(f,quality=88); s.i=[]
