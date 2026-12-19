import http from 'node:http';
import {readFileSync} from 'node:fs';
import {randomBytes,randomInt} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {duel,legal,score} from './src/match.js';

const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function code(){return Array.from({length:7},()=>alphabet[randomInt(alphabet.length)]).join('')}
const key=()=>randomBytes(24).toString('base64url');
const fail=(message,status=400)=>{throw Object.assign(Error(message),{status})};
const fresh=()=>({plays:[null,null],history:[],ready:[false,false],stage:'choose',winner:-1});
export function makeServer(clock=Date.now){
 const rooms=new Map(),rates=new Map();
 const clean=setInterval(()=>{
  const now=clock();for(const [id,r] of rooms)if(now-r.updated>900000)rooms.delete(id);
  for(const [id,b] of rates)if(now-b.start>60000)rates.delete(id);
 },30000);clean.unref();
 const server=http.createServer(async(req,res)=>{
  function send(status,out,type='application/json'){
   res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'self'; base-uri 'none'"});
   res.end(type==='application/json'?JSON.stringify(out):out);
  }
  try{
   const path=req.url.split('?')[0];
   if(req.method==='GET'){
    const names={'/':'index.html','/index.html':'index.html','/game.js':'game.js','/style.css':'style.css','/lilita.woff2':'lilita.woff2','/nunito.woff2':'nunito.woff2'};
    if(path==='/health')return send(200,{ok:true});
    if(!Object.hasOwn(names,path))return send(404,{error:'Not found'});
    const name=names[path],mime={css:'text/css',js:'text/javascript',html:'text/html; charset=utf-8',woff2:'font/woff2'};
    return send(200,readFileSync(new URL('public/'+name,import.meta.url)),mime[name.split('.').pop()]);
   }
   if(req.method!=='POST'||path!=='/duel'||req.headers['content-type']!=='application/json')fail('Unsupported request',400);
   if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)fail('Wrong origin',403);
   const ip=req.socket.remoteAddress,now=clock();
   let bucket=rates.get(ip);
   if(!bucket||now-bucket.start>=60000)rates.set(ip,bucket={start:now,count:0,create:0,joins:0});
   if(++bucket.count>2400)fail('Try again shortly',429);
   let data='';for await(const chunk of req){data+=chunk;if(data.length>2048)fail('Request too long',413)}
   let m;try{m=JSON.parse(data)}catch{fail('Invalid message')}
   if(!m||typeof m.op!=='string')fail('Invalid message');
   let id=m.room,room=rooms.get(id),seat,token;
   if(m.op==='create'){
    if(++bucket.create>25||rooms.size>=2000)fail('Rooms busy. Try again shortly.',429);
    do{id=code()}while(rooms.has(id));
    room={...fresh(),series:1,tokens:[key(),null],seen:[now,0],updated:now,stage:'invite'};
    rooms.set(id,room);seat=0;token=room.tokens[0];
   }else if(m.op==='join'){
    if(++bucket.joins>45)fail('Try again in a minute',429);
    if(!room||room.stage!=='invite'||room.tokens[1])fail('Check the code. Room unavailable.',404);
    seat=1;room.tokens[1]=token=key();room.stage='choose';
   }else{
    if(!room||typeof m.token!=='string'||(seat=room.tokens.indexOf(m.token))<0)fail('Room expired',404);
    const current=m.turn===room.history.length&&m.series===room.series,shooter=room.history.length%2;
    if(m.op==='leave'){room.stage='closed';room.tokens[seat]=null}
    else if(m.op==='start'){
     if(current&&room.stage==='choose'&&seat===shooter){
      if(![0,1,2].includes(m.style)||![1,-1].includes(m.foot))fail('Invalid kick');
      room.run={contact:now+2100,style:m.style,foot:m.foot,seed:randomInt(1,0xffffffff),at:null};
      room.stage='run';
     }
    }else if(m.op==='play'){
     if(current&&room.stage==='run'&&!room.plays[seat]){
      const run=room.run;
      if(!legal(m.play,seat===shooter))fail('Invalid gesture');
      if(seat===shooter){
       if(now<run.contact-60||m.play[2]!==run.style||m.play[3]!==run.foot)fail('Kick timing');
       run.at=now;
      }else{
       if(!room.plays[shooter]||m.play.length!==3)fail('Wait for contact');
       if(now-run.at>3100)m.play=[0,1.08,0];
      }
      room.plays[seat]=m.play;
     }


    }else if(m.op==='ready'){
     if(m.turn===room.history.length&&m.series===room.series&&['reveal','final'].includes(room.stage)){
      room.ready[seat]=true;
      if(room.ready.every(Boolean)){
       if(room.stage==='final'){Object.assign(room,fresh());room.series++;room.tokens.reverse();room.seen.reverse();seat=1-seat}
       else{room.stage='choose';room.ready=[false,false]}
      }
     }
    }else if(m.op!=='sync')fail('Unknown action');
   }
   if(room.stage==='run'){
    const {contact,seed}=room.run,shooter=room.history.length%2;
    if(!room.plays[shooter]&&now>contact+6500){
      room.stage='choose';room.run=null;room.plays=[null,null];
    }else if(room.plays[shooter]){
      if(!room.plays[1-shooter]&&now-room.run.at>3100)room.plays[1-shooter]=[0,1.08,0];
      if(room.plays.every(Boolean)){
       const kick=room.plays[shooter],block=room.plays[1-shooter];
       const {result}=duel(kick,block,seed);
       room.history.push({kick,block,seed,result});
       room.winner=score(room.history).winner;
       room.stage=room.winner===-1?'reveal':'final';
       room.ready=[false,false];room.plays=[null,null];room.run=null;
      }
    }
   }


   room.seen[seat]=now;room.updated=now;
   const turn=room.history.length;
   send(200,{room:id,seat,token,series:room.series,stage:room.stage,turn,winner:room.winner,
     now,run:room.stage==="run"?{...room.run,kick:room.plays[turn%2]}:null,ready:room.ready[seat],
     connected:now-room.seen[1-seat]<14000,history:room.history.map(x=>({result:x.result})),
     last:room.stage==='final'||room.stage==='reveal'?room.history.at(-1):null});
  }catch(err){send(err.status||500,{error:err.status?err.message:'Could not process that move'})}
 });
 server.on('close',()=>clearInterval(clean));return server;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
 const port=Number(process.env.PORT||8787);
 makeServer().listen(port,process.env.HOST||'0.0.0.0',()=>console.log('Penalty Duel running at http://localhost:'+port));
}

