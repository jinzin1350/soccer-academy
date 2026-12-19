import {makeServer} from '../server.mjs';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {duel} from '../src/match.js';
let now=Date.now();const srv=makeServer(()=>now).listen(0,'127.0.0.1');
await once(srv,'listening');
const url='http://127.0.0.1:'+srv.address().port;
async function send(user,op,args={},status=200){
 const r=await fetch(url+'/duel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...user,op,...args})});
 const d=await r.json();assert.equal(r.status,status,JSON.stringify(d));return d
}
try{
 assert.equal((await fetch(url+'/')).status,200);
 assert.equal((await fetch(url+'/server.mjs')).status,404);
 const a=await send({},'create'),room=a.room;
 const b=await send({room},'join');
 const users=[a,b].map(({token})=>({room,token}));
 assert.notEqual(a.token,b.token);assert.equal(b.seat,1);
 await send({room},'join',{},404);
 await send({room,token:'bad'},'sync',{},404);
 await send(users[0],'start',{turn:0,series:1,style:4,foot:1},400);
 for(let turn=0;turn<12;turn++){
  const meta={turn,series:1},shot=[2,1.43,0,1],block=turn===11?[0,1.08]:[-2.88,1.08];
  if(turn===11)shot[0]=0;
  const striker=users[turn%2],keeper=users[1-turn%2];
  const r=await send(striker,'start',{...meta,style:0,foot:1});
  assert.equal(r.stage,'run');assert.equal(r.run.contact,now+2100);
  const live=await send(keeper,'sync');assert(!live.run.kick);
  await send(keeper,'play',{...meta,play:[...block,0]},400);
  await send(striker,'play',{...meta,play:shot},400);
  now+=2100;
  await send(striker,'play',{...meta,play:[42,2,0,1]},400);
  await send(striker,'play',{...meta,play:shot});
  const flight=await send(keeper,'sync');assert.deepEqual(flight.run.kick,shot);
  assert(!flight.last);
  now+=300;
  const d=await send(keeper,'play',{...meta,play:[...block,.025]});
  const other=await send(striker,'sync');
  assert.deepEqual(d.last,other.last);assert.equal(d.last.result,duel(shot,[...block,.025],d.last.seed).result);
  assert.equal(d.history.length,turn+1);assert.equal(d.winner,turn===11?0:-1);
  assert.equal((await send(users[1],'play',{...meta,play:shot})).turn,turn+1);
  const ready={...meta,turn:turn+1};
  await Promise.all(users.map(u=>send(u,'ready',ready)));
 }
 const fresh=await send(users[1],'sync');assert.equal(fresh.turn,0);assert.equal(fresh.seat,0);assert.equal(fresh.series,2);
 await send(users[1],'leave');assert.equal((await send(users[0],'sync')).stage,'closed');
 console.log('PASS two independent HTTP players / synchronized run-up / input windows / scoring / sudden death / retries / rematch / leave');
}finally{srv.closeAllConnections();srv.close()}

