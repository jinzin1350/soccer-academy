// The live connection to the academy's free-kick lobby: who is here, invitations, and the match messages.
// The app hands over a one-minute pass; the game never sees a family code. There is no chat.
export function online({pass,hero,here,on}){
 let ws=null,want=false,opening=false,tries=0,timer=0,hall=null,barred=false,back=false;
 const N={
  get hall(){return hall}, get up(){return !!ws&&ws.readyState===1}, get barred(){return barred},
  free:()=>hall&&N.up?hall.filter(p=>p.free).length:0,
  dial(){if(opening||barred||ws)return;opening=true;want=true;pass();clearTimeout(timer);timer=setTimeout(()=>{if(opening){opening=false;fell()}},12000)},
  gotPass(d){
   clearTimeout(timer);if(!want){opening=false;return}
   if(d.off){opening=want=false;barred=true;on('barred');return}
   if(!d.path){opening=false;return fell()}
   const u=new URL(d.path,location.href);u.protocol=u.protocol==='http:'?'ws:':'wss:';
   const w=new WebSocket(u.href);ws=w;const t=setTimeout(()=>{if(w.readyState===0)w.close()},9000);
   w.onopen=()=>{clearTimeout(t);opening=false;tries=0;N.state();on('up')};
   w.onmessage=e=>{if(ws!==w)return;let d;try{d=JSON.parse(e.data)}catch{return}if(d.type==='lobby')hall=Array.isArray(d.players)?d.players:[];on(d.type,d)};
   w.onclose=e=>{clearTimeout(t);if(ws!==w)return;ws=null;opening=false;hall=null;if(e.code===4001){want=false;on('elsewhere');return}on('down');fell()};
  },
  send(m){if(N.up){ws.send(JSON.stringify(m));return true}return false},
  // in the menus you can be invited; in a round of your own you can't
  state(){N.send({op:here()?'here':'away',hero:hero()})},
  stop(){const w=ws;ws=null;hall=null;opening=want=false;if(w)try{w.close()}catch{}},
 };
 function fell(){if(!want)return;if(++tries>7){want=false;tries=0;on('lost');return}setTimeout(()=>{if(want&&!ws)N.dial()},Math.min(6000,400*tries*tries))}
 setInterval(()=>N.send({op:'ping'}),20000);
 document.addEventListener('visibilitychange',()=>{if(on('busy'))return;if(document.hidden){if(want){N.stop();back=true}}else if(back){back=false;N.dial()}});
 return N;
}
