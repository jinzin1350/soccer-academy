import {fresh,coach,apply,renew} from '../source/src/rules.js';
import {week,PASS} from '../source/src/levels.js';
const response=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}});
export async function glory(request,env){
 if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin||
   !request.headers.get('Content-Type')?.startsWith('application/json'))return response({},403);
 try{
  const text=await request.text();
  if(text.length>4096)return response({},413);
  const {code,player,cmd}=JSON.parse(text);
  if(typeof code!=='string'||!code||!player||!cmd)return response({},400);
  const rpc=async(name,args)=>{
   // a child's own tablet: its key goes through pr_kid, which knows the child by itself
   if(/^kid[0-9a-f]{64}$/.test(code)){const{p_code,p_player,...rest}=args;args={p_token:code,p_fn:name,p_args:rest};name='pr_kid'}
   const r=await fetch(env.SUPABASE_URL+'/rest/v1/rpc/'+name,{method:'POST',redirect:'manual',
    headers:{apikey:env.SUPABASE_ANON_KEY,Authorization:'Bearer '+env.SUPABASE_ANON_KEY,'Content-Type':'application/json'},
    body:JSON.stringify(args)});
   if(!r.ok)throw Error('report');
   return r.json();
  };
  const d=await rpc('pr_join',{p_code:code});
  if(d.role!=='parent'||!d.slug||!['football','soccer'].includes(d.sport||'football')||!d.players?.some(p=>String(p.id)===String(player)))return response({},403);
  const academy=String(d.slug),child=String(player);
  const rpt=await rpc('pr_player_report',{p_code:code,p_player:player});
  if(!rpt||!('grades' in rpt))return response({},403);
  const db=env.GLORY;
  const query=(sql,...args)=>db.prepare(sql).bind(...args);
  const tag=['Falcon','Lynx','Comet','Otter','Maple','Fox'][crypto.getRandomValues(new Uint8Array(1))[0]%6]+'-'+crypto.randomUUID().slice(0,6);
  await query("INSERT OR IGNORE INTO glory_profiles(academy,player,nickname,state) VALUES(?,?,?,?)",academy,child,tag,JSON.stringify(fresh())).run();
  const course=await query('SELECT completed FROM glory_courses WHERE academy=? AND player=?',academy,child).first();
  for(let n=0;n<3;n++){
   const r=await query('SELECT * FROM glory_profiles WHERE academy=? AND player=?',academy,child).first();
   const p=JSON.parse(r.state),back=renew(p),news=coach(p,rpt.grades,course?.completed===1);
   let action=r.last_action,conflict=false,cleared=0;
   if(cmd.type!=='read'&&cmd.key!==action){
    if(cmd.rev!==r.revision||typeof cmd.key!=='string'||!/^[a-f0-9-]{36}$/.test(cmd.key))conflict=true;
    else{
     try{
      const fresh_=cmd.type==='round'&&cmd.mode==='career'&&Number.isInteger(cmd.i)&&(p.stars[cmd.i]||0)<PASS&&p.unlocked<=cmd.i+1;
      apply(p,cmd);action=cmd.key;
      // a level passed (two goals) for the first time: points on the Kickademy board (the shots were re-simulated above)
      if(fresh_&&p.stars[cmd.i]>=PASS)cleared=cmd.i+1;
     }catch{conflict=true}
    }
   }
   if(JSON.stringify(p)!==r.state||action!==r.last_action){
    p.rev=r.revision+1;
    const result=await query('UPDATE glory_profiles SET state=?,revision=?,last_action=? WHERE academy=? AND player=? AND revision=?',JSON.stringify(p),p.rev,action,academy,child,r.revision).run();
    if(!result.meta.changes)continue;
   }
   const age=p.cup.week===week()?p.cup.age:p.age;
   const {results}=await query("SELECT nickname AS alias, json_extract(state,'$.cup.best') AS score, player=? AS me FROM glory_profiles WHERE academy=? AND json_extract(state,'$.cup.week')=? AND json_extract(state,'$.cup.age')=? AND json_extract(state,'$.cup.v')=2 ORDER BY score DESC,nickname LIMIT 20",child,academy,week(),age).all();
   let academy_points=0;
   if(cleared){
    try{const a=await rpc('pr_game_award',{p_code:code,p_player:player,p_game:'road-to-glory',p_ref:'level-'+cleared});if(a&&a.counted)academy_points=a.points||0}
    catch{} // the level is saved either way; board points are a bonus
   }
   return response({player:p,news,back,conflict,board:results,academy_points});
  }
  return response({},409);
 }catch(e){console.log('road-to-glory error',e&&e.message);return response({},503)}
}
export default {fetch:glory};
