from b import *
with sync_playwright() as p:
    G=Game(p,'hoops-layup',320,200)
    print(G.js("""()=>{const o=[];for(const i of [1,4,11,40]){__g.play(i);const d=__g.p.d;for(let n=0;n<3;n++){let c=0;while((d.st!=='ready'||__g.p.ch)&&c++<400){__g.p.bot(1,.02);__g.tick(.025)}c=0;while(d.st!=='fly'&&c++<600){__g.p.bot(1,.02);__g.tick(.012)}const f=d.b.flight;const r=[i,+d.e.toFixed(2),[f.x,f.y,f.z].map(v=>+v.toFixed(2)),[f.vx,f.vy,f.vz].map(v=>+v.toFixed(2))];c=0;while(!f.bounced&&c++<300)__g.tick(.012);r.push(f.made+' R'+f.hitR+' B'+f.hitB,__g.p.blk);o.push(r)}}return o}"""))
