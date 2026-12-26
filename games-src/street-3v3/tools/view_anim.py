import sys; sys.path.insert(0,'tools'); from shoot import *
from PIL import Image; import io
serve(8898)
R={ 'run':"[0,1,2,3,4,5].map(i=>({x:(i-2.5)*1.15,yaw:Math.PI/2*0.92,f:(A,F,p)=>A.run(p,5.4,0,1,i/6)}))",
 'laces':"[.02,.12,.2,.24,.32,.44].map((t,i)=>({x:(i-2.5)*1.15,yaw:Math.PI/2*0.8,f:(A,F,p)=>{A.run(p,1,0,1,0);return A.strike(p,{style:'laces',foot:-1,dir:0,bx:-.1,bz:.36,h:.3,pow:1},t)}}))",
 'curl':"[.02,.13,.21,.25,.34,.5].map((t,i)=>({x:(i-2.5)*1.15,yaw:.5,f:(A,F,p)=>{A.run(p,1,0,1,0);return A.strike(p,{style:'curl',foot:-1,dir:.35,bx:-.1,bz:.36,h:.6,pow:1},t)}}))",
 'dive':"[.1,.22,.34,.5,.8,1.5].map((t,i)=>({x:(i-2.5)*1.3,yaw:0,f:(A,F,p)=>A.dive(p,{dir:i%2?1:-1,high:.7},t)}))",
 'misc':"[(A,F,p)=>A.slide(p,{foot:-1},.35),(A,F,p)=>A.cheer(p,'jump',.45),(A,F,p)=>A.cheer(p,'slide',.6),(A,F,p)=>A.cheer(p,'sad',.6),(A,F,p)=>A.idle(p,1,0,1),(A,F,p)=>A.stepover(A.run(p,2,0,1,.2),.2,1)].map((f,i)=>({x:(i-2.5)*1.2,yaw:.5,f}))"}
which=sys.argv[1:] or list(R); ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1300,'height':400}); g.on('pageerror',lambda e:print('ERR',e)); g.goto('http://127.0.0.1:8898/view.html'); g.wait_for_function('window.ready',timeout=60000)
    for k in which:
        g.evaluate("(()=>{while(P.length<6){P.push(P[1])}; for(const q of P)q.group.visible=false;})()")
        g.evaluate("shot({p:%s.slice(0,5+0*1),c:[0,1.0,7.6],t:[-.5,.75,0],fov:17})"%R[k]) if False else g.evaluate("shot({p:%s,c:[0,1.1,8],t:[0,.72,0],fov:15})"%R[k]); ims.append(Image.open(io.BytesIO(g.screenshot())))
    b.close()
c=Image.new('RGB',(1300,400*len(ims))); [c.paste(i,(0,400*n)) for n,i in enumerate(ims)]; c.save('shots/anim.png')
