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
    s=rd(S+f+'.js').replace("'../../street-3v3/","'../../../../street-3v3/").replace("'../../shared/","'../../../../shared/"); wr(D+f+'.js',s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'sfx.js'); s=re.sub(r"import \* as SND from '[^']*';",'',s); s=sub(s,'export const V=SND;','export const V={};'); s=re.sub(r"const mus=A\.createGain\(\);mus\.connect\(M\);SND\.attach\(A,mus\);SND\.tune\(\.17\)",'',s); s=s.replace(';SND.soundOn(v)',''); wr(D+'sfx.js',s)
wr(D+'place.js',"// The ring and the room there is round it\nexport const RIM=2.60,RR=.225,BZ=-.375,BASE=-1.575,LEN=28,ARC=5.2; export let BX=6.6,BD=8.6; export const room=(x,z)=>{BX=x;BD=z};\n")
s=rd(S+'games/common.js').replace("'../","'./"); wr(D+'common.js',s)
s=rd(S+'games/three.js').replace("'../","'./"); s=sub(s,"import {ARC} from './place.js'","import {ARC,BX,BD} from './place.js'"); s=s.replace('-6.6,6.6','-BX,BX').replace('-1.0,8.6','-1.0,BD').replace('-1,8.6','-1,BD').replace('abs(f.x)>8||f.z>12','abs(f.x)>BX+1.4||f.z>BD+2')
s=sub(s,"class Play{","export class Play{"); s=sub(s,"const HOME=[[0,5.4],[-3.7,3.2],[3.7,3.2]];","let HOME;"); s=sub(s,"constructor(X,L){","constructor(X,L){{const x=min(3.7,BX-.25);HOME=[[0,min(5.4,BD-.6)],[-x,3.2],[x,3.2]]}")
s=sub(s,"X.actor(look(w,team),0,0,PI)","X.actor(X.dress?.(t,i)||look(w,team),0,0,PI)"); s=sub(s,'export const levels=[];','export const levels=[];'); s=re.sub(r"export default \{.*",'',s); wr(D+'three.js',s)
# ---- ice hockey
S=H+'ice/src/';D=E+'ice/'
for f in ['actor','anim','clips','looks','moves','player','puck','rig','sfx','world']:
    s=rd(S+f+'.js').replace("'../../street-3v3/","'../../../../street-3v3/").replace("'../../shared/","'../../../../shared/"); wr(D+f+'.js',s)
for f in os.listdir(S):
    if f.endswith('.json'): shutil.copy(S+f,D+f)
s=rd(D+'sfx.js'); print(re.findall(r'SND[^;]*;',s)[:8]); s=re.sub(r"import \* as SND from '[^']*';",'',s); s=s.replace('export const V=SND;','export const V={};'); s=re.sub(r"const mus=A\.createGain\(\);mus\.connect\(M\);SND\.attach\(A,mus\);SND\.tune\(\.\d+\)",'',s); s=s.replace(';SND.soundOn(v)',''); wr(D+'sfx.js',s)
# the field lies somewhere in the city and is smaller: points come back into its own frame
s=rd(D+'actor.js'); s=sub(s,'.applyMatrix4(B.matrixWorld);if(b)b.copy(GB).transformDirection(B.matrixWorld);return p}','.applyMatrix4(B.matrixWorld);this.scene.worldToLocal(p);if(b)b.copy(GB).transformDirection(B.matrixWorld).transformDirection(IV.copy(this.scene.matrixWorld).invert());return p}'); s=sub(s,'const BASE0=defaultPose();','const BASE0=defaultPose(),IV=new T.Matrix4;'); wr(D+'actor.js',s)
wr(D+'place.js',"// The rink: half width, half length, corner, goal line, blue line, net, face-off spots\nexport let HW=12,HL=26,CR=7,GL=22,BL=7.2,NW=1.83,NH=1.22,ND=1.0; export const FX=6,FZ=16.2; export const rink=o=>{({HW=HW,HL=HL,CR=CR,GL=GL,BL=BL,NW=NW,NH=NH,ND=ND}=o)};\n")
s=rd(S+'games/common.js').replace("'../","'./"); wr(D+'common.js',s)
s=rd(S+'games/cup.js'); s=sub(s,"class Play{","export class Play{"); s=re.sub(r"export default \{.*",'',s)
s=sub(s,"this.R=R.map((n,i)=>new Man(X,look(n,'me'),0,0,0));this.B=B.map((n,i)=>new Man(X,look(n,L.op),0,0,PI));","this.R=R.map((n,i)=>new Man(X,X.dress?.(0,i)||look(n,'me'),0,0,0));this.B=B.map((n,i)=>new Man(X,X.dress?.(1,i)||look(n,L.op),0,0,PI));"); wr(D+'cup.js',s)
