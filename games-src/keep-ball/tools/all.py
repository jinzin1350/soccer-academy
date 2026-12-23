import sys; sys.path.insert(0,'tools'); from shot import *
serve(8822); V={'width':640,'height':310}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8822,V); g.evaluate("__g.setLv(3)"); ims=[]
    for i in [int(x) for x in sys.argv[1:]] or range(1,55):
        c=g.evaluate("i=>__g.CHAPTERS.findIndex(c=>c.ids.includes(i))",i); g.evaluate("([c,i])=>{__g.start(c);__g.setPlace(__g.CHAPTERS[c].place);__g.put(i)}",[c,i])
        g.evaluate("i=>{const q=__g.PLAYS[i];document.querySelector('#ask h1').textContent=i+' '+q.heading;document.querySelector('#clue').textContent=q.clue;document.querySelectorAll('[data-o]').forEach((b,k)=>b.textContent=(k===q.key?'* ':'')+q.options[k])}",i); ims.append(snap(g,8)); g.evaluate("__g.play('good')"); mid=g.evaluate("()=>{let n=0;while(__g.flow&&!__g.board.done&&n++<400)__g.tick(1/20);return n}"); g.evaluate("__g.play('good')")
        for f in (.4,.45): g.evaluate("n=>{for(let i=0;i<n;i++)__g.tick(1/20)}",max(1,int(mid*f))); ims.append(snap(g,1,1/60))
    print(e); w,h=ims[0].size; ims=[m.resize((420,int(420*h/w))) for m in ims]
    for k in range(0,len(ims),27): sheet(ims[k:k+27],3,f'shots/all{k//27}.jpg')
