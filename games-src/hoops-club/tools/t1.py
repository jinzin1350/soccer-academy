from b import *
with sync_playwright() as p:
    G=Game(p,'hoops-shot',320,200)
    print(G.js("""()=>{const o=[];for(const i of [20,22,27,40]){__g.play(i);const s=__g.p.s;for(let n=0;n<3;n++){while(s.st!=='wait'||__g.p.k!=='shot'){if(__g.p.k==='feet'||__g.p.k==='elbow')__g.p.bot(1,.03);if(__g.mode!=='play')break;__g.tick(.025)}s.press();let g=0;while(s.t<0&&g++<200){__g.tick(.025)}s.release();const e=s.e;while(s.st!=='fly')__g.tick(.025);const f=s.b.flight;o.push([i,+e.toFixed(2),+s.long.toFixed(3),+s.side.toFixed(3),[f.x,f.y,f.z].map(v=>+v.toFixed(2)),0]);let k=0;while(!f.bounced&&k++<200)__g.tick(.025);o[o.length-1][5]=f.made+' '+f.hitR+' '+f.hitB}}return o}"""))
