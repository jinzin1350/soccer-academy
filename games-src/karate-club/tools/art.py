# Pictures for the covers, the app and the site, taken with the real students in the real dojo
from b import *; import os,math
OUT='/tmp/kart/'; os.makedirs(OUT,exist_ok=True); PI=math.pi
JS="""async([place,list,cam])=>{const G=__g,X=G.X,M=X.M,F=M.F,C=G.CM;document.querySelectorAll('body>*:not(canvas)').forEach(e=>e.style.visibility='hidden');G.lv0();G.setPlace(place);if(X.place.ready)await X.place.ready;for(const a of X.actors.slice())X.drop(a);G.scene.children.filter(o=>o.userData.c).forEach(o=>o.visible=false);
 for(const o of list){if(o.pad){const h=new C.Holder(X,o.who||'Sensei');h.a.at(o.x,o.z||0,o.yaw??-Math.PI/2);h.a.smile=.6;h.set(o.pad);h.yy=h.y;for(let i=0;i<30;i++)h.step(.05);h.a.lod(1);continue}
  if(o.board){const T=X.T,m=new T.MeshStandardMaterial({color:'#d9ab6c',roughness:.75}),D=G.scene;for(const s of [-1,1]){const b=new T.Mesh(new T.BoxGeometry(.34,.149,.018),m);b.castShadow=true;b.position.set(o.board[0]+(s>0?.10:.16),o.board[1]+s*.13,o.board[2]);b.rotation.set(s*.7,-Math.PI/2,s*.25);X.thing(b)}for(let i=0;i<26;i++){const b=new T.Mesh(new T.BoxGeometry(.015+Math.random()*.04,.008,.012+Math.random()*.03),m);b.position.set(o.board[0]+Math.random()*.45,o.board[1]+(Math.random()-.5)*.7,o.board[2]+(Math.random()-.5)*.6);b.rotation.set(Math.random()*6,Math.random()*6,0);X.thing(b)}continue}
  const a=X.actor(o.side?C.side(o.who,o.side,o.o||{}):C.look(o.who,o.belt||'white',o.o||{}));a.lod(1);a.time=o.tm??1;a.smile=o.smile??.4;a.brow=o.brow??0;a.at(o.x,o.z||0,o.yaw||0);const fn=new Function('M','P','F','a',o.fn);for(let i=0;i<40;i++){a.px=a.x;a.pz=a.z;a.time=o.tm??1;a.step(.05,P=>{fn(M,P,F,a);return null},{mir:o.mir})}a.pl.mat.userData.u.blink.value=0}
 const c=G.cam;c.position.set(...cam[0]);c.up.set(cam[3]||0,1,0);c.lookAt(...cam[1]);c.fov=cam[2];c.updateProjectionMatrix();c.updateMatrixWorld();G.X.place.follow(cam[1][0],cam[1][2]);G.X.place.sun.shadow.mapSize.set(2048,2048);G.X.place.sun.shadow.map?.dispose();G.X.place.sun.shadow.map=null;G.r.setPixelRatio(1.5);G.r.setSize(innerWidth,innerHeight,false);c.aspect=innerWidth/innerHeight;c.updateProjectionMatrix();G.draw()}"""
T=lambda k,t,h=None:f"M.tech(P,'{k}',{t}{',{h:%s}'%h if h is not None else ''})"
ST=lambda k:f"M.stance(P,'{k}',a.time)"; GD="M.guard(P,a.time)"; R=PI/2
UP="M.stance(P,'ready',a.time);P[F.HR]=0;P[F.AR]=2.85;P[F.AR+1]=.32;P[F.AR+3]=.35;P[F.hpitch]=-.1"
REF=lambda k,s=1,x=0,z=-1.9:dict(who='Sam',belt='black',x=x,z=z,yaw=0,fn=f"M.ref(P,'{k}',2,a.time,{s})",o=dict(a='#20242e',b='#d8dbe2',shorts='#6b7280',tip=0))
S={
 'karate-rules':(1320,912,'dojo',[dict(who='You',belt='white',x=-.75,yaw=R,fn="M.bow(P,.5,1)",smile=.6),dict(who='Sensei',x=.75,yaw=-R,fn="M.bow(P,.5,1)",smile=.6)],[[.35,1.35,3.4],[.05,.86,0],38]),
 'karate-strikes':(1320,912,'dojo',[dict(who='You',belt='yellow',x=-.35,yaw=R,fn=T('reverse',.27),smile=.2,brow=.6),dict(pad='reverse',x=.96)],[[.05,1.30,3.1],[.22,.95,0],37]),
 'karate-kicks':(1320,912,'garden',[dict(who='Aisha',belt='green',x=-.45,yaw=R,fn=T('round',.47),smile=.3,brow=.5),dict(pad='round',x=1.03)],[[-.15,1.05,3.3],[.2,1.0,0],40]),
 'karate-blocks':(1320,912,'dojo',[dict(who='Leo',belt='orange',x=-.55,yaw=R,fn=T('rising',.30),smile=.2,brow=.6),dict(who='Zoe',side='red',x=.48,yaw=-R,fn="M.tech(P,'jab',.17);P[F.HL+2]+=.06",smile=.1)],[[-.1,1.25,3.0],[-.02,.98,0],37]),
 'karate-kata':(1320,912,'garden',[dict(who='Maya',belt='brown',x=-.0,z=0,yaw=.75,fn=T('knifeblock',.3),smile=.1,brow=.4),dict(who='Kai',belt='brown',x=-1.35,z=-1.3,yaw=.75,fn=T('knifeblock',.3)),dict(who='Mei',belt='brown',x=1.35,z=-1.3,yaw=.75,fn=T('knifeblock',.3))],[[.45,1.05,3.5],[.05,.88,-.2],40]),
 'karate-onestep':(1320,912,'night',[dict(who='You',belt='black',x=0,yaw=R,fn=T('outside',.30),smile=.2,brow=.8),dict(who='Noah',side='red',x=.98,yaw=-R,fn=T('reverse',.27)),dict(who='Tia',side='red',x=-1.55,z=-.25,yaw=R-.15,fn=GD),dict(who='Jay',side='red',x=.25,z=-1.75,yaw=-.1,fn=GD)],[[-.35,1.5,3.9],[-.08,.86,-.2],38]),
 'karate-spar':(1320,912,'hall',[dict(who='You',side='blue',x=-.50,yaw=R,fn=T('front',.42),smile=.3,brow=.6),dict(who='Max',side='red',x=.80,yaw=-R,fn="M.hurt(P,'body',.12)"),REF('stop',1,.3)],[[-.25,1.05,3.4],[.12,.92,0],40]),
 'karate-cup':(1320,912,'final',[dict(who='You',side='red',x=0,z=.4,yaw=.12,fn=UP,smile=1),dict(who='Aisha',side='blue',x=-1.25,z=-.7,yaw=.5,fn=ST('ready'),smile=.6),REF('win',-1,1.2,-.9)],[[.25,.75,3.7],[.02,1.05,0],40]),
 'karate-boards':(1320,912,'final',[dict(who='Jay',belt='brown',x=-.55,yaw=R,fn=T('side',.52),smile=.2,brow=.8),dict(board=[.66,1.03,.02])],[[-.35,1.05,3.2],[.12,.98,0],40]),
 'karate-eye':(1320,912,'dojo',[dict(who='Tia',belt='yellow',x=.35,z=.2,yaw=-.75,fn="M.stance(P,'front',a.time);P[F.cpitch]+=.45;P[F.hpitch]-=.1",smile=.2),dict(who='Sensei',x=-1.0,z=-.9,yaw=.75,fn="M.ref(P,'ready',1,a.time);P[F.hyaw]=.2",smile=.5)],[[.0,1.25,3.5],[-.15,.92,0],38]),
}
row=lambda n,b:[dict(who=w,belt=b[i],x=-1.8+i*.9,z=(.2 if i%2 else 0),yaw=(-1.8+i*.9)*-.10,fn=ST('ready'),smile=.9) for i,w in enumerate(n)]
S.update({
 'app-coach':(1080,528,'dojo',[dict(who='Sensei',x=1.15,z=0,yaw=-.85,fn="M.ref(P,'point',2,a.time,-1);P[F.hyaw]=0",smile=.8),dict(who='Maya',belt='orange',x=.05,z=.35,yaw=.55,fn=T('reverse',.27),smile=.5),dict(who='Noah',belt='yellow',x=2.4,z=-.9,yaw=.2,fn=T('reverse',.27),smile=.5)],[[-.6,1.25,3.7],[.2,.98,-.1],30]),
 'app-family':(1080,528,'garden',[dict(who='Aisha',belt='green',x=1.0,z=.1,yaw=-.35,fn=ST('ready'),smile=1),dict(who='Sensei',x=1.9,z=-.2,yaw=-.45,fn="M.ref(P,'x',1,a.time)",smile=.9)],[[-.4,1.25,3.7],[.25,1.02,-.1],32]),
 'app-join':(1080,528,'dojo',row(['Leo','Aisha','You','Zoe','Sam'],['white','yellow','orange','green','blue']),[[0,1.2,4.4],[0,.90,0],27]),
 'hero':(1672,941,'final',[dict(who='You',side='red',x=.55,yaw=R,fn=T('round',.47),smile=.3,brow=.8),dict(who='Max',side='blue',x=1.72,yaw=-R,fn="M.tech(P,'rising',.24)")],[[-.1,.95,3.1],[.10,1.0,0],40]),
 'closing':(1672,941,'garden',[dict(who='Tia',belt='black',x=1.15,z=.1,yaw=-1.15,fn=T('front',.42),smile=.3)],[[-.2,.95,3.2],[.1,1.0,0],40]),
 'card-coaches':(768,687,'dojo',[dict(who='Sensei',x=-.45,z=0,yaw=.6,fn="M.ref(P,'x',1,a.time)",smile=.8),dict(who='Leo',belt='yellow',x=.6,z=.15,yaw=-.35,fn=ST('front'),smile=.5)],[[0,1.25,3.4],[.02,.88,0],37]),
 'card-families':(768,687,'garden',[dict(who='Zoe',belt='green',x=-.42,z=0,yaw=.2,fn=UP,smile=1),dict(who='Noah',belt='orange',x=.48,z=.05,yaw=-.15,fn=ST('ready'),smile=1)],[[0,1.2,3.3],[.02,.92,0],37]),
 'card-players':(768,687,'hall',[dict(who='Jay',side='blue',x=0,z=0,yaw=.55,fn=GD,smile=.4,brow=.4)],[[.25,.95,2.9],[.05,.80,0],37]),
 'og':(1200,630,'final',[dict(who='You',side='red',x=.35,yaw=R,fn=T('round',.47),smile=.3,brow=.8),dict(who='Max',side='blue',x=1.52,yaw=-R,fn="M.tech(P,'rising',.24)")],[[.05,1.0,3.0],[.30,.98,0],38]),
})
def sheet(ks,o,d=OUT):
    ims=[Image.open(d+k+'.png').convert('RGB') for k in ks]; ims=[i.resize((660,int(660*i.height/i.width))) for i in ims]; H0=max(i.height for i in ims); W=Image.new('RGB',(1980,H0*((len(ims)+2)//3)))
    for i,m in enumerate(ims): W.paste(m,((i%3)*660,(i//3)*H0))
    W.save(o,quality=88)
if __name__=='__main__':
    ks=sys.argv[1:] or list(S); serve(8975)
    with sync_playwright() as p:
        for k in ks:
            w,h,pl,ls,cam=S[k]; G=Game(p,'karate-strikes',w,h,8975,False); G.js(JS,[pl,ls,cam]); G.g.screenshot(path=OUT+k+'.png'); print(k,G.er[:2],flush=True); G.b.close()
    sheet(ks,'/tmp/kart.jpg')
