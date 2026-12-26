# strikes and saves, drawn frame by frame and measured
import sys; sys.path.insert(0,'tools'); from shoot import *; from PIL import Image; import io,json
serve(8894)
SET="""([x,z,tx,ty,pw,seed,team])=>{__g.S.seen=true;__g.pick=2;if(!__g.sim)__g.play();const s=__g.sim;s.phase='play';let k=seed;s.rand=()=>{k=(k*16807)%2147483647;return k/2147483647};
 s.clock=60;for(const q of s.p){q.act=null;q.vx=q.vz=0;q.cool=3}const g=team?-1:1;[[0,3,-8],[2,-4,-6],[4,-5,-2],[5,5,-3],[6,0,-6]].forEach(([i,a,b])=>{s.p[i].x=a;s.p[i].z=b});s.p[3].x=0;s.p[3].z=-13.2;s.p[7].x=0;s.p[7].z=13.2;
 const p=s.p[team?5:1];p.x=x;p.z=z*g;p.yaw=team?Math.PI:0;s.ball.shot=null;s.ball.target=null;s.ball.owner=p;s.ball.x=x;s.ball.z=z*g+.4*g;s.ball.y=.115;s.ball.curl=0;window.__p=p;p.vz=3*g;s.shoot(p,tx,ty,pw)}"""
CAM="""([m])=>{const c=__g.cam,p=__p,g=p.team?-1:1,A=__g.players[p.id],K=__g.sim.p[p.team?3:7];if(m=='k'){c.position.set(A.at[0]-3.0,.75,A.at[1]+.9*g);c.lookAt(A.at[0],.68,A.at[1]+.25*g);c.fov=44}else{c.position.set(1.2,1.15,(14-5.6)*g);c.lookAt(0,.85,14*g);c.fov=50}c.updateProjectionMatrix();__g.scene.updateMatrixWorld(true)}"""
M="""()=>{const s=__g.sim,V=__g.players[0].pl.group.position.constructor,b=s.ball,a=__g.players[__p.id],k=__g.players[__p.team?3:7],w=(P,n)=>P.bones[n].getWorldPosition(new V);for(const q of [a,k])q.pl.group.updateMatrixWorld(true);const B=new V(b.x,b.y,b.z);
 return {own:!!b.owner,act:__p.act&&__p.act.t,foot:Math.min(w(a.pl,17).distanceTo(B),w(a.pl,13).distanceTo(B),w(a.pl,18).distanceTo(B),w(a.pl,14).distanceTo(B)),hand:Math.min(w(k.pl,7).distanceTo(B),w(k.pl,10).distanceTo(B)),t:b.shot&&b.shot.t,when:b.shot&&b.shot.when,saved:b.shot&&b.shot.saved,bz:b.z,kz:k.pl.bones.map(q=>q.getWorldPosition(new V)).reduce((m,q)=>Math.min(m,q.y),9),bad:k.pl.bones.some(q=>!isFinite(q.position.x)),st:__p.act&&__p.act.style}}"""
if __name__=='__main__':
  with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':360,'height':360}); errs=[]; g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://127.0.0.1:8894/index.html#test'); g.wait_for_function('window.__g&&__g.mode==="menu"',timeout=90000)
    g.add_style_tag(content='#hud,#hud *,#goal,#skip{visibility:hidden!important}') if sys.argv[1]=='pic' else 0
    if sys.argv[1]=='pic':
      mode=sys.argv[2]; cs=json.loads(sys.argv[3]); n0,n,st=map(int,sys.argv[4:7]); rows=[]
      for c in cs:
        g.evaluate(SET,c); ims=[]
        for i in range(n0+n*st):
            g.evaluate("__g.tick(1/60)")
            if i>=n0 and (i-n0)%st==0:
                g.evaluate(CAM,[mode]); g.evaluate("__g.draw()"); ims.append(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=88))).crop((30,30,330,330)))
        rows.append(ims)
      W=Image.new('RGB',(300*len(rows[0]),300*len(rows)))
      for j,r in enumerate(rows):
        for i,im in enumerate(r): W.paste(im,(i*300,j*300))
      W.save(sys.argv[7],quality=88)
    else:
      out=[]
      for team in (0,1):
       for x in (-3,-1,1,3):
        for tx in (-1.7,-.8,.1,.9,1.7):
         for ty in (.2,.9,1.7):
          for pw in (.4,.9):
            r=g.evaluate("([c,SET,M])=>{eval('('+SET+')')(c);const m=eval('('+M+')');let o={foot:null,hand:null,low:9,bad:false};let prev=null;for(let i=0;i<110;i++){__g.tick(1/60);const q=m();o.st=o.st||q.st;if(prev&&prev.own&&!q.own)o.foot=Math.min(prev.foot,q.foot);if(prev&&prev.saved)o.hand=Math.min(prev.hand,o.hand??9);o.low=Math.min(o.low,q.kz);o.bad=o.bad||q.bad;prev=q;if(__g.mode!='play')break}return o}",[[x,7,tx,ty,pw,int(abs(x*7919+tx*1000+ty*313+pw*77))+11,team],SET,M]); out.append(r)
            if g.evaluate("__g.mode")!='play': g.evaluate("__g.play()"); 
      import numpy as np
      for s in ('laces','curl','chip','volley'):
        f=[o['foot'] for o in out if o['st']==s and o['foot'] is not None]
        if f: print(s,len(f),'foot-ball med/max %.2f %.2f'%(np.median(f),max(f)))
      h=[o['hand'] for o in out if o['hand'] is not None]; print('saves',len(h),'glove-ball med/90/max',np.round(np.percentile(h,[50,90,100]),2)); print('lowest bone %.2f'%min(o['low'] for o in out),'bad',sum(o['bad'] for o in out))
    print(errs)
