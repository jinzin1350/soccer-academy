from b import *
with sync_playwright() as p:
    G=Game(p,'hoops-dribble',320,200)
    print(G.js("""()=>{__g.play(18);const P=__g.p;const o=[];const j=P.judge.bind(P);P.judge=(k,g,t)=>{o.push([k,g,t,+P.H.t.toFixed(2),+P.H.B.T.toFixed(2),P.H.side,P.L.seq[k].s,P.L.seq[k].mv]);j(k,g,t)};for(let i=0;i<900&&__g.mode==='play';i++){P.bot(.9,1/30);__g.tick(1/30)}return o.map(x=>x.join(' ')).join('\\n')}"""))
