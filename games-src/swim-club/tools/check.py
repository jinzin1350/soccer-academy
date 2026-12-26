# close look: every stroke, 16 moments, big; and numbers: how far each joint turns, and any sudden jump
from view import *
import sys
serve(9001)
with sync_playwright() as p:
    g=page(p,520,400,9001); g.evaluate("()=>{V.add({skin:'#c98d68',a:'#0b2f8a',b:'#19c3ff',cap:'#ffd23f',capInk:'#0b2f8a'})}")
    r=g.evaluate("""()=>{const T=V.T,out=[];const J=[['clav','chest'],['arm','clav'],['fore','arm'],['hand','fore']];for(const n of ['free','back','breast','fly']){const N=120,Q=[];for(let i=0;i<N;i++){const P=V.newPose();V.S.swim(P,n,{ph:i/N,kick:i/N*3,breath:1});Q.push(P.map(q=>q.clone()))}
      for(const [a,b] of J){const ia=V.PB.indexOf(a+'L'),ib=V.PB.indexOf(b==='chest'?b:b+'L');let mx=0,at=0,tw=[9,-9],sw=0;const pre=new T.Quaternion;for(let i=0;i<N;i++){const r=Q[i][ib].clone().invert().multiply(Q[i][ia]);const r2=Q[(i+1)%N][ib].clone().invert().multiply(Q[(i+1)%N][ia]);const d=r.angleTo(r2)*57.3;if(d>mx){mx=d;at=i/N}const ax=(a==='arm'?V.bodies[0].ax.armL:V.bodies[0].ax.foreL);if(a==='hand'||a==='arm'||a==='fore'){let t=2*Math.atan2(r.x*ax.x+r.y*ax.y+r.z*ax.z,r.w)*57.3;t=((t+180)%360+360)%360-180;tw=[Math.min(tw[0],t),Math.max(tw[1],t)]}sw=Math.max(sw,2*Math.acos(Math.min(1,Math.abs(r.w)))*57.3)}
       out.push(`${n} ${a}: biggest step ${mx.toFixed(1)}deg at ${at.toFixed(2)}, turn along the bone ${tw.map(x=>x.toFixed(0)).join('..')}, most ${sw.toFixed(0)}`)}}return out}""")
    print('\n'.join(r))
    V={'free':[[-2.6,.55,.75],[0,-.02,.05],33],'fly':[[-1.9,.9,2.1],[0,0,.15],36],'back':[[-2.2,1.1,1.2],[0,0,.1],36],'breast':[[-1.3,1.3,-2.3],[0,-.05,-.2],36]}
    for n in ('free','back','breast','fly'):
        ims=[]
        for i in range(16):
            g.evaluate("([n,ph,v])=>{V.swim(0,n,{ph,kick:ph*3,breath:1});V.look(...v)}",[n,i/16,V[n]]); ims.append(shot(g))
        sheet(ims,4,f'/tmp/c_{n}.png')
