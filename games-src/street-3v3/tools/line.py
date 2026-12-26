import sys; sys.path.insert(0,'tools'); import shoot; from shoot import *
serve(8842)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1200,'height':900}); g.on('pageerror',lambda e:print(e)); g.goto('http://127.0.0.1:8842/view.html'); g.wait_for_function('window.ready',timeout=60000)
    g.evaluate("""()=>{const f=[[.34,.20,.5],[-.3,-.2,.3],[.2,.1,.6],[-.25,.2,.4]];return shot({p:P.map((q,k)=>k<4?{x:(k-1.5)*.72,yaw:[.28,.10,-.10,-.28][k],smile:[.8,.95,.7,.9][k],f:(A,F,o)=>{o[F.AL+1]=.22;o[F.AR+1]=.22;o[F.AL+3]=.35;o[F.AR+3]=.35;o[F.L]=.12;o[F.R]=-.12;o[F.croll]=[.03,-.03,.02,-.02][k];o[F.hyaw]=[-.15,.05,.12,.1][k];return o}}:null),c:[0,1.05,4.3],t:[0,.80,0],fov:28})}""")
    g.screenshot(path=sys.argv[1])
