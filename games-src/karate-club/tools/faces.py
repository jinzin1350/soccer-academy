# The fifty faces on the board: python3 faces.py -> public/tower.jpg
import sys; sys.path.insert(0,'/home/claude/karate/tools'); from b import *
S=132
with sync_playwright() as p:
    G=Game(p,'karate-clash',S*2,S*2,8978); W=Image.new('RGB',(S*10,S*5))
    G.js("()=>{const g=__g;g.play(0);g.p.dispose?.();for(const x of [...g.X.actors])g.X.drop(x);g.setPlace('dojo');g.X.place.g.visible=false;g.p.step=()=>{};g.p.shot=()=>{};for(const s of ['#hud','#tip'])document.querySelector(s).hidden=true}")
    for i in range(50):
        G.js("""i=>{const g=__g,X=g.X,T=X.T,f=g.FOES[i];for(const a of [...X.actors])X.drop(a);const a=X.actor({...f.look,scale:1},0,0,.42);a.smile=.75;a.brow=.12;for(let k=0;k<12;k++)a.step(.12,P=>{g.CMM.stand(P,1);return null});const c=new T.Color(f.look.robot?'#7f93ad':f.look.a),h={};c.getHSL(h);g.scene.background=new T.Color().setHSL(h.s<.12?.58:(h.h+.5)%1,h.s<.12?.35:.42,h.l>.55?.34:.62);X.place.sun.position.set(2,4,4);const hd=a.pl.bones.find(b=>b.name==='head').getWorldPosition(new T.Vector3),r=f.look.robot;g.cam.position.set(hd.x,hd.y+(r?.12:.12),hd.z+2.2);g.cam.lookAt(hd.x,hd.y+(r?.09:.075),hd.z);g.cam.fov=g.C.f=r?16.5:12.8;g.cam.updateProjectionMatrix();g.draw()}""",i)
        m=Image.open(io.BytesIO(G.g.screenshot(type='png'))).convert('RGB').resize((S,S),Image.LANCZOS); W.paste(m,((i%10)*S,(i//10)*S))
    W.save('/home/claude/karate/public/tower.jpg',quality=84); print(G.er[:3])
