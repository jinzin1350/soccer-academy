import sys,time; sys.path.insert(0,'tools'); import shot; from shot import *
serve(8813)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    g,e=open_(b,8813); g.evaluate("()=>{__g.S.met=true}"); print('hoods built, ms:',g.evaluate("()=>{const t=[];const b=[...__g.built.keys()];return b.length}"))
    g.goto('http://127.0.0.1:8813/game/pitch-crew/index.html#testlazy'); g.reload(); g.wait_for_function('window.__g&&__g.mode==="title"',timeout=90000); print('lazy:',g.evaluate("()=>{const o=[];for(const h of ['ken','chi','ita','hig','nor','gre','dis','har','bea','blu','tow']){const t=performance.now();__g.raise(__g.H[h]);o.push(h+' '+Math.round(performance.now()-t))}return o}"))
    g.evaluate("()=>{__g.S.met=true;__g.setLv(2)}"); g.click('[data-a=play]'); snap(g,20); print('block',g.evaluate("[__g.info.render.calls,__g.info.render.triangles,__g.info.memory.textures]"))
    print(g.evaluate("""()=>{const n={};__g.scene.traverse(o=>{if(!o.isMesh)return;let p=o,v=true;while(p){v=v&&p.visible;p=p.parent}if(!v)return;const q=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);const k=o.isSkinnedMesh?'players':o.isInstancedMesh?(o.geometry.attributes.iP?'people':'leaves/bulbs'):o.parent&&o.parent.parent===__g.root?'hood':'other';n[k]=(n[k]||0)+q});return n}"""))
