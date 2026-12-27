# Takes the match engines out of the sport games and makes them fit for a field of the city: src/eng/{hoop,ice}
import os,re,shutil
H='/home/claude/';E=H+'world/src/eng/'
def rd(p): return open(p).read()
def wr(p,s): open(p,'w').write(s)
def sub(s,a,b,n=1):
    assert a in s,a[:80]
    return s.replace(a,b,n)
# ---- basketball
S=H+'hoops/src/';D=E+'hoop/'
for f in ['actor','anim','ball','looks','moves','player','rig','sfx','world']:
    s=rd(S+f+'.js').replace("'../../street-3v3/","'../../../../street-3v3/").replace("'../../shared/","'../../../../shared/"); s=s.replace("'hero-'","'hoop-'"); wr(D+f+'.js',s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'sfx.js'); s=re.sub(r"import \* as SND from '[^']*';",'',s); s=sub(s,'export const V=SND;','export const V={};'); s=re.sub(r"const mus=A\.createGain\(\);mus\.connect\(M\);SND\.attach\(A,mus\);SND\.tune\(\.17\)",'',s); s=s.replace(';SND.soundOn(v)',''); wr(D+'sfx.js',s)
wr(D+'place.js',"// The ring and the room there is round it\nexport const RIM=2.60,RR=.225,BZ=-.375,BASE=-1.575,LEN=28,ARC=5.2; export let BX=6.6,BD=8.6; export const room=(x,z)=>{BX=x;BD=z};\n")
s=rd(S+'games/common.js').replace("'../","'./"); wr(D+'common.js',s)
s=rd(S+'games/three.js').replace("'../","'./"); s=sub(s,"import {ARC} from './place.js'","import {ARC,BX,BD} from './place.js'"); s=s.replace('-6.6,6.6','-BX,BX').replace('-1.0,8.6','-1.0,BD').replace('-1,8.6','-1,BD').replace('abs(f.x)>8||f.z>12','abs(f.x)>BX+1.4||f.z>BD+2')
s=sub(s,"class Play{","export class Play{"); s=sub(s,"const HOME=[[0,5.4],[-3.7,3.2],[3.7,3.2]];","let HOME;"); s=sub(s,"constructor(X,L){","constructor(X,L){{const x=min(3.7,BX-.25);HOME=[[0,min(5.4,BD-.6)],[-x,3.2],[x,3.2]]}")
s=sub(s,"X.actor(look(w,team),0,0,PI)","X.actor(X.dress?.(t,i)||look(w,team),0,0,PI)"); s=sub(s,'export const levels=[];','export const levels=[];'); s=re.sub(r"export default \{.*",'',s); s=sub(s,"if(!a.t){const l=hypot(this.jx,this.jz);mv(a,this.jx,this.jz,","const J=this.ctl(a);if(J){const l=hypot(J.jx,J.jz);mv(a,J.jx,J.jz,"); s=sub(s,"if(l>.2)a.yaw+=turnTo(a.yaw,atan2(this.jx,this.jz))","if(l>.2)a.yaw+=turnTo(a.yaw,atan2(J.jx,J.jz))")
s=sub(s,"else{ // find space","else if(this.far_(a)){const J=this.far_(a),hh=this.h||a,l=hypot(J.jx,J.jz);if(l>.15)mv(a,J.jx,J.jz,3.5*min(1,l));if(P&&P.a===a&&P.t>=0)a.face(P.h.x,P.h.z,dt,10);else a.face(hh.x,hh.z,dt,6)}\n   else{ // find space")
s=sub(s,"const me=!o.t&&o===this.me&&(abs(this.jx)+abs(this.jz)>.15);if(me){mv(o,this.jx,this.jz,3.45)","const J=this.ctl(o),me=J&&(abs(J.jx)+abs(J.jz)>.15);if(me){mv(o,J.jx,J.jz,3.45)")
s=sub(s,"const me=a===this.me&&!a.t&&(abs(this.jx)+abs(this.jz)>.15);","const J=this.ctl(a),me=J&&(abs(J.jx)+abs(J.jz)>.15);"); s=sub(s,"let dx=me?this.jx:gx-a.x,dz=me?this.jz:gz-a.z","let dx=me?J.jx:gx-a.x,dz=me?J.jz:gz-a.z")
s=s.replace("c.who.t&&c.rel===null&&","!this.hu(c.who)&&c.rel===null&&",2) if 0 else s
s=sub(s,"if(c.lay){const D=c.D;if(c.who.t&&c.rel===null","const hum=this.hu(c.who),held=this.held_(c.who);if(c.lay){const D=c.D;if(!hum&&c.rel===null"); s=s.replace("if(!c.who.t&&!this.hold&&c.rel===null","if(hum&&!held&&c.rel===null"); s=sub(s,"if(c.who.t&&c.rel===null&&c.t>=c.ai)","if(!hum&&c.rel===null&&c.t>=c.ai)")
s=sub(s,"if(h.t){const good=random()","if(!this.hu(h)){const good=random()")
s=sub(s," check(t){",''' // who is steered by a child. In a match of one phone it is always the one with the ball, or the one nearest to him
 ctl(a){if(a.hum)return a.hum;return !a.t&&(this.fix?a===this.A[0]:a===this.h||a===this.me)?this:null} far_(a){return a.hum&&hypot(a.hum.jx,a.hum.jz)>.15?a.hum:this.fix&&a===this.A[0]&&hypot(this.jx,this.jz)>.15?this:null} hu(a){return !!a.hum||!a.t&&(!this.fix||a===this.A[0])} held_(a){return a.hum?a.hum.hold:this.hold}
 press(a,b,d,t){const H=a.hum;if(!H||this.over)return;if(!d){const c=this.act;if(c&&c.who===a&&c.rel===null&&H.hold){if(Number.isFinite(t)&&!c.lay){c.t=min(c.t,max(-.05,t));c.rel=t;if(t<-.42)c.rel=null}else this.release()}H.hold=false;return}if(this.ph!=='play')return;if(a.t!==this.att){if(b==='shoot'){if(!a.jump&&a.stun<=0)a.jump={t:0}}else if(b==='pass')this.reachIn(a,.42);return}if(this.h!==a||this.act)return;if(b==='shoot'){H.hold=true;this.shoot(a)}else if(b==='pass'){const m=this.best(a);if(m)this.pass(a,m)}else if(b==='move')this.cross(a)}
 check(t){''')
s=sub(s,"else{const h=this.h;if(!h||h.t)return;","else{const h=this.h;if(!h||h.t||this.fix&&h!==this.A[0])return;"); s=sub(s,"const m=this.me;if(!m.jump","const m=this.fix?this.A[0]:this.me;if(!m.jump"); s=sub(s,"this.reachIn(this.me,.42)","this.reachIn(this.fix?this.A[0]:this.me,.42)")
s=sub(s,"val(h,a){const j=!h.t&&hypot(this.jx,this.jz)>.4?1.6*((a.x-h.x)*this.jx+(a.z-h.z)*this.jz)","val(h,a){const J=this.ctl(h),j=J&&hypot(J.jx,J.jz)>.4?1.6*((a.x-h.x)*J.jx+(a.z-h.z)*J.jz)")
s=sub(s,"const me=this.att?this.me:this.h&&!this.h.t?this.h:this.me;","const me=this.mine_||(this.fix?this.A[0]:this.att?this.me:this.h&&!this.h.t?this.h:this.me);")
wr(D+'three.js',s)
# ---- ice hockey
S=H+'ice/src/';D=E+'ice/'
for f in ['actor','anim','clips','looks','moves','player','puck','rig','sfx','world']:
    s=rd(S+f+'.js').replace("'../../street-3v3/","'../../../../street-3v3/").replace("'../../shared/","'../../../../shared/"); s=s.replace("'hero-'","'ice-'"); wr(D+f+'.js',s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'sfx.js'); print(re.findall(r'SND[^;]*;',s)[:8]); s=re.sub(r"import \* as SND from '[^']*';",'',s); s=s.replace('export const V=SND;','export const V={};'); s=re.sub(r"const mus=A\.createGain\(\);mus\.connect\(M\);SND\.attach\(A,mus\);SND\.tune\(\.\d+\)",'',s); s=s.replace(';SND.soundOn(v)',''); wr(D+'sfx.js',s)
# the field lies somewhere in the city and is smaller: points come back into its own frame
s=rd(D+'actor.js'); s=sub(s,'.applyMatrix4(B.matrixWorld);if(b)b.copy(GB).transformDirection(B.matrixWorld);return p}','.applyMatrix4(B.matrixWorld);this.scene.worldToLocal(p);if(b)b.copy(GB).transformDirection(B.matrixWorld).transformDirection(IV.copy(this.scene.matrixWorld).invert());return p}'); s=sub(s,'const BASE0=defaultPose();','const BASE0=defaultPose(),IV=new T.Matrix4;'); wr(D+'actor.js',s)
wr(D+'place.js',"// The rink: half width, half length, corner, goal line, blue line, net, face-off spots\nexport let HW=12,HL=26,CR=7,GL=22,BL=7.2,NW=1.83,NH=1.22,ND=1.0; export const FX=6,FZ=16.2; export const rink=o=>{({HW=HW,HL=HL,CR=CR,GL=GL,BL=BL,NW=NW,NH=NH,ND=ND}=o)};\n")
s=rd(S+'games/common.js').replace("'../","'./"); wr(D+'common.js',s)
s=rd(S+'games/cup.js'); s=sub(s,"class Play{","export class Play{"); s=re.sub(r"export default \{.*",'',s)
s=sub(s,"this.R=R.map((n,i)=>new Man(X,look(n,'me'),0,0,0));this.B=B.map((n,i)=>new Man(X,look(n,L.op),0,0,PI));","this.R=R.map((n,i)=>new Man(X,X.dress?.(0,i)||look(n,'me'),0,0,0));this.B=B.map((n,i)=>new Man(X,X.dress?.(1,i)||look(n,L.op),0,0,PI));"); s=sub(s," ai(m,dt){",''' // a child on another phone
 steer(m,J,dt){const b=this.b,f=b.flight,[jx,jy]=J,l=hypot(jx,jy);if(m.m==='shot'){m.want=null;m.coast=true;return}m.coast=false;if(m.stun>0){m.stun-=dt;m.want=[0,0];return}if(this.pt===m&&l<.2){this.ai(m,dt);return}const v=m.b?5.0:5.7;m.want=l>.12?[jy*v,jx*v]:null;if(this.pt===m){m.pt=[b.position.x+f.v[0]*.1,b.position.z+f.v[2]*.1];if(this.db(m)<3.4)m.set('recv',.15)}else if(m.m==='recv')m.set('free',.2);const c=this.car;m.faceTo=!m.b&&c&&c.side!==m.side&&this.db(m)<2.6?[c.a.x,c.a.z]:null}
 press(m,b){if(this.over||this.st!=='play')return;if(b==='A'){if(m.b)this.shoot(m);else this.poke(m)}else if(b==='B'&&m.b)this.pass(m,this.mate(m))}
 ai(m,dt){''')
s=sub(s,"for(const m of this.all)if(m!==me)this.ai(m,dt);","for(const m of this.all)if(m!==me)m.hum?this.steer(m,m.hum,dt):this.ai(m,dt);"); s=sub(s,"if(m===this.me&&hypot(...this.joy)>.35)s+=2.2*(dx*this.joy[1]+dz*this.joy[0])/l","const J=m.hum||(m===this.me?this.joy:null);if(J&&hypot(...J)>.35)s+=2.2*(dx*J[1]+dz*J[0])/l")
s=sub(s,"step(dt){const X=this.X,L=this.L,b=this.b,me=this.me,","step(dt){if(this.fix)this.me=this.R[0];const X=this.X,L=this.L,b=this.b,me=this.me,"); s=sub(s,"if(!me.b&&!this.pt&&me.m!=='poke')","if(!this.fix&&!me.b&&!this.pt&&me.m!=='poke')"); s=sub(s,"else if(this.press_)","") if "else if(this.press_)" in s else s
wr(D+'cup.js',s)

# ---- flag football
def quiet(s): s=re.sub(r"import \* as SND from '[^']*';",'',s); s=s.replace('export const V=SND;','export const V={};'); s=re.sub(r"const mus=A\.createGain\(\);mus\.connect\(M\);SND\.attach\(A,mus\);SND\.tune\(\.\d+\)",'',s); return s.replace(';SND.soundOn(v)','')
S=H+'flag/src/';D=E+'flag/'; os.makedirs(D,exist_ok=True)
for f in ['actor','anim','ball','clips','drive','looks','moves','player','rig','world','sfx']:
    s=rd(S+f+'.js').replace("'./games/","'./").replace("'hero-'","'flag-'"); wr(D+f+'.js',quiet(s) if f=='sfx' else s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'actor.js'); s=sub(s,'.applyMatrix4(H.matrixWorld)','.applyMatrix4(H.matrixWorld);this.scene.worldToLocal(TV)'); wr(D+'actor.js',s)
wr(D+'place.js',"// The flag field of the city, in yards of the game\nexport const YD=.9144,W=24.76,HW=W/2,GOAL=50*YD,MID=25*YD,EZ=5.71,NR=5*YD;\n")
wr(D+'common.js',rd(S+'games/common.js').replace("'../","'./"))
wr(D+'plays.js',rd(S+'games/plays.js').replace("'../","'./"))
s=rd(S+'games/cup.js').replace("'../","'./"); s=sub(s,"class Play{","export class Play{",1); s=re.sub(r"export default \{.*",'',s)
s=sub(s,"scr(s){return this.X.cam.matrixWorld.elements[0]*s>0?'R':'L'}","scr(s){return this.X.screen(s,1,this.z)[0]>this.X.screen(0,1,this.z)[0]?'R':'L'}")
s=sub(s,"if(!b||this.over)return;const D=this.D;","if(!b||this.over)return;if(b==='G'){this.grab();return}const D=this.D;"); s=sub(s,'<div class="ring" hidden>','<div class="ring gr" data-b="G" hidden>')
wr(D+'cup.js',s)
s=rd(D+'drive.js'); s=sub(s,"new Man(X,look(n,t,true,ex),0,0,0)","new Man(X,n==='You'&&X.dress?.(0,0)||look(n,t,true,ex),0,0,0)"); wr(D+'drive.js',s)
# ---- karate
S=H+'karate/src/';D=E+'karate/'; os.makedirs(D+'fight',exist_ok=True)
for f in ['actor','anim','clips','looks','moves','player','rig','sfx']:
    s=rd(S+f+'.js').replace("'hero-'","'gi-'"); wr(D+f+'.js',quiet(s) if f=='sfx' else s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'actor.js'); s=sub(s,"import {Robot} from './fight/robot.js'; import {dress} from './fight/gear.js'; ",''); s=sub(s,"look.robot?new Robot(look):new Player(look);if(look.acc)dress(this.pl,look.acc,look.b||look.boots,look.a);","new Player(look);"); wr(D+'actor.js',s)
for f in ['core','fx','pad','pose','show','win','winhands']: wr(D+'fight/'+f+'.js',rd(S+'fight/'+f+'.js'))
s=rd(D+'fight/show.js'); s=sub(s,"import {Magic,MC} from './magic.js';","const Magic=class{},MC=()=>'#fff';"); s=sub(s,'.applyMatrix4(p.tilt.matrixWorld)}','.applyMatrix4(p.tilt.matrixWorld);return this.S.X.scene.worldToLocal(o)}'); s=sub(s,'return o.copy(','o.copy('); wr(D+'fight/show.js',s)
s=rd(S+'games/common.js').replace("'../","'./"); wr(D+'common.js',s)
s=rd(S+'games/match.js').replace("'../","'./"); s=sub(s,"side('You',red?'red':'blue')","X.dress?.(0,0)||side('You',red?'red':'blue')"); s=sub(s,"},side(L.who,red?'blue':'red'));","},X.dress?.(1,0)||side(L.who,red?'blue':'red'));")
s=sub(s,"this.he.brain.w=max(this.he.brain.w,26);this.he.brain.act=null","const B=this.he.brain;if(B){B.w=max(B.w,26);B.act=null}")
s=sub(s,"if(!m.edge)this.wasOut=0;","if(!m.edge)this.wasOut=0;const h=this.he;if(h.hum){if(h.edge&&h.x>0&&h.in.x>0&&!this.hOut&&this.st==='fight'){this.hOut=1;this.outH=(this.outH||0)+1;this.shout('OUT!','l',800);X.FX.whistle();this.sig('out',1);if(this.outH>=2)this.pm++;this.part(.9)}if(!h.edge)this.hOut=0}")
s=sub(s,'const T=max(0,this.time);','const T=ceil(max(0,this.time));')
# a friend takes the other side: both bow, and it starts from nought
s=sub(s," part(t){"," fresh(){this.pm=this.ph=this.first=this.out=this.outH=this.blocks=this.counter=this.bigs=this.sen=this.dn=this.sg=this.t=0;this.log={};this.time=this.L.time=60;this.st='intro';this.w.on=false;this.root.querySelector('.score sup')?.remove();for(const [b,x,f] of [[this.me,-D0,1],[this.he,D0,-1]]){b.set('idle');b.x=b.ox=x;b.y=b.oy=0;b.face=f;b.buf=null;b.hits=0;b.guard=100;b.hp=b.max;b.warn=0;b.in={x:0,dn:0,up:0,bl:0};b.v.pose((P,t)=>M.bow(P,min(1,t/1.2),t),.2)}this.p.hint(null);this.sig('stand')}\n part(t){")
wr(D+'match.js',s)
