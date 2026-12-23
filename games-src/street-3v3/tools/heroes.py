import sys,subprocess,io; sys.path.insert(0,'tools'); import shoot; from shoot import *; from PIL import Image; serve(8844)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':480,'height':480}); g.goto('http://127.0.0.1:8844/view.html'); g.wait_for_function('window.ready',timeout=60000)
    for i,(n,c) in enumerate((('kian','#2a62d8'),('zuri','#d8432f'),('mika','#7443d8'),('ruby','#0f9a62'))):
        g.evaluate("([i,c])=>{G.visible=false;S.background=new C(c);shot({p:P.map((q,k)=>k===i?{yaw:[.3,-.25,.25,-.3][i],smile:[.6,.75,.65,.7][i]}:null),c:[0,1.45,2.0],t:[0,1.415,0],fov:13})}",[i,c]); Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((200,200),3).save(f'public/hero-{n}.webp',quality=86)
