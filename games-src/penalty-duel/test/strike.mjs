import assert from "node:assert/strict";
import * as T from "three";
import {makePlayer} from "../src/people.js";
const LEVEL_COUNT=20;const level=()=>({ball:[0,.11,11]});
import {planKick,fitPlan,kickerAt,waitSpot,KICK_AT} from "../src/kicker.js";
import {R,solve} from "../src/physics.js";
const P=makePlayer({kicker:true,shirt:0x0c69b8,shorts:0xffffff,socks:0x0c69b8,trim:0xffd60a,boots:0xffd60a},1);
const tri=new T.Triangle(),v=new T.Vector3(),q=new T.Vector3();
function skin(boot,ball){
  const raw=boot.geometry.attributes.position, local=boot.worldToLocal(ball.clone());
  let low=Infinity,near=Infinity;
  for(let i=0;i<raw.count;i+=3){
    tri.a.fromBufferAttribute(raw,i);tri.b.fromBufferAttribute(raw,i+1);tri.c.fromBufferAttribute(raw,i+2);
    near=Math.min(near,tri.closestPointToPoint(local,q).distanceTo(local));
    for(const a of [tri.a,tri.b,tri.c])low=Math.min(low,v.copy(a).applyMatrix4(boot.matrixWorld).y)
  }
  return {low,near}
}
const at=o=>o.getWorldPosition(new T.Vector3());
let contacts=0,frames=0,worst=0,maxError=0,grass=1;
for(let index=0;index<LEVEL_COUNT;index++){
  const L=level(index),ball=new T.Vector3(...L.ball),f=ball.clone().negate().setY(0).normalize();
  for(const s of [-1,1])for(const [name,spin,top,knuckle] of [['laces',0,0,false],['inside',45,0,false],['outside',-45,0,false],['dip',0,.8,false],['knuckle',0,0,true]]){
    const w=[0,spin*s,0],vel=solve(L.ball,{x:(index%2?1:-1)*s*(1+index*.127),y:.19+(index%5)*.51},[16,22,29][index%3],w);
    const shot={v:vel,wy:w[1],top,knuckle};
    const K=fitPlan(P,planKick(L.ball,shot,s,waitSpot(L.ball,f,s)),L.ball);
    assert.equal(K.type,name);
    const leg=s===1?'L':'R',other=s===1?'R':'L';
    const j=P.j,boot=j['boot'+leg],standing=j['boot'+other];
    const stamps=index===0||index===16||index===29?Array.from({length:735},(_,i)=>i*2-850):[-151,-112,-55,-16,-5,-1,0,1,32,110,145,265,400,590];
    for(const ms of stamps){
      kickerAt(P,K,KICK_AT+ms/1000);P.root.updateMatrixWorld(true);frames++;
      const a=skin(boot,ball),b=skin(standing,ball);
      grass=Math.min(grass,a.low,b.low);
      assert(grass>-.00005,'below grass '+name+' at '+ms+' '+grass);
      if(ms>=-151&&ms<=148)worst=Math.max(worst,at(standing).distanceTo(K.stand));
      if(ms<0)assert(a.near>=R-.0001,'early contact '+name+' '+ms);
      if(ms===0){
        maxError=Math.max(maxError,Math.abs(a.near-R));contacts++;
        const toe=new T.Vector3(0,0,1).applyQuaternion(boot.getWorldQuaternion(new T.Quaternion()));
        assert(Math.abs(Math.asin(-toe.y)*180/Math.PI-K.st.point)<.001);
        assert(Math.abs(Math.atan2(toe.dot(K.r),toe.dot(K.d))*180/Math.PI-K.st.turn)<.001);
      }
      if(ms===-112)assert(at(boot).y>.80);
      if(ms===110)assert(at(boot).sub(ball).dot(K.d)>0);
      for(const l of ['L','R']){
        const hip=at(j['hip'+l]),knee=at(j['kn'+l]),ankle=at(j['boot'+l]);
        assert(Math.abs(ankle.distanceTo(knee)-.4)<1e-6&&Math.abs(knee.distanceTo(hip)-.42)<1e-6)
      }
    }
  }
}
assert(maxError<1e-6&&worst<1e-6);
console.log({contacts,frames,plantDrift:worst,maxContactError:maxError,minimumHeight:grass})
