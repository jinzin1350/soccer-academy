import sys,http.server,threading,functools,io; from playwright.sync_api import sync_playwright; from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve(port): h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory='/tmp/site')); threading.Thread(target=h.serve_forever,daemon=True).start()
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]
class Game:
    def __init__(s,p,w,h,port): s.er=[]; s.b=p.chromium.launch(args=ARGS); g=s.g=s.b.new_page(viewport={'width':w,'height':h}); g.on('pageerror',lambda e:s.er.append(str(e))); g.on('console',lambda m:s.er.append(m.text) if m.type=='error' else 0); g.goto(f'http://127.0.0.1:{port}/game/draw-the-play/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000); s.ims=[]
    def T(s,n,d=1/40): s.g.evaluate("([n,d])=>{for(let i=0;i<n;i++)__g.tick(d)}",[n,d])
    def snap(s): s.g.evaluate("()=>{__g.tick(1/60);__g.G.draw()}"); s.ims.append(Image.open(io.BytesIO(s.g.screenshot(type='jpeg',quality=90))))
    def pt(s,x,z,h=.05): return s.g.evaluate("([x,z,h])=>__g.onScreen({x,z},h)",[x,z,h])
    def draw(s,a,b,stop=False,n=7):
        A=s.pt(*a); B=s.pt(*b); m=s.g.mouse; m.move(*A); m.down()
        for i in range(1,n+1): m.move(A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n); s.T(1)
        if stop: s.snap()
        m.up()
    def st(s): return s.g.evaluate("()=>{const g=__g.g;return {mode:__g.mode,state:g.state,mine:g.mine,theirs:g.theirs,b:[g.ball.x,g.ball.z],score:g.score,clock:+g.clock.toFixed(1),slow:+__g.slow.toFixed(2),f:!!g.f,st:{p:g.st.passes,s:g.st.steals,c:g.st.cuts,r:g.st.runs,d:g.st.dribbles},us:g.team(0).map(p=>[p.x,p.z]),h:g.h&&[g.h.x,g.h.z],it:g.intent&&[g.intent.type,g.intent.at],won:g.won}}")
    def sheet(s,c,f):
        w,h=s.ims[0].size; W=Image.new('RGB',(w*c,h*((len(s.ims)+c-1)//c)))
        for i,m in enumerate(s.ims): W.paste(m,((i%c)*w,(i//c)*h))
        W.save(f,quality=88)
