from bot import *
serve(9050,'/tmp/site'); gm=sys.argv[1]; w,h=(390,800) if 'tall' in sys.argv else (844,390)
with sync_playwright() as p:
    b=B(p,gm,w,h); b.run(20); b.snap(); n=b.g.evaluate("()=>__g.LEVELS.length"); ids=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2]!='all' else range(n)
    for i in ids:
        t0=time.time(); b.g.evaluate("i=>__g.play(i)",i)
        if b.g.evaluate("()=>!!document.querySelector('#career:not([hidden]) .team')"):
            b.snap(); b.g.evaluate("()=>{for(let k=0;k<4;k++)document.querySelector('#career .team button:not(:disabled)').click();document.querySelector('#career [data-a=g]').click()}")
        b.run(90); b.snap(); k=0
        while b.g.evaluate("()=>__g.mode")!='card' and k<60: b.run(120); k+=1; (b.snap() if k in (1,3) else 0)
        b.snap(); print(i+1,b.g.evaluate("()=>[__g.L.t,__g.mode,document.querySelector('#sheet').innerText.replace(/\\n+/g,' | ').slice(0,170)]"),b.g.evaluate("i=>__g.SV.stars[i]",i),round(time.time()-t0),'s',b.er[:2],flush=True); b.er.clear()
    b.sheet(5,f'/tmp/b_{gm}.jpg')
