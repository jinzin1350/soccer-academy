import sys; sys.path.insert(0,'tools'); from shot import *
serve(8821); tall=sys.argv[1]=='t'; ids=[int(x) for x in sys.argv[2:]]; V={'width':390,'height':740} if tall else {'width':794,'height':384}
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g,e=open_(b,8821,V); print(e); ims=[]
    if not ids: ims.append(snap(g,3)); ids=[5]
    g.evaluate("__g.setLv(1)")
    for i in ids:
        g.evaluate("i=>{const c=__g.CHAPTERS.findIndex(c=>c.ids.includes(i));__g.start(c)}",i)
        for k in range(g.evaluate("i=>__g.CHAPTERS.find(c=>c.ids.includes(i)).ids.indexOf(i)",i)): pass
        g.evaluate("i=>{__g.start(__g.CHAPTERS.findIndex(c=>c.ids[0]===i||c.ids.includes(i)));if(__g.board.play.id!==i)__g.put(i)}",i); ims.append(snap(g,30))
        g.evaluate("i=>{__g.put(i);__g.play('bad')}",i); snap(g,45); ims.append(snap(g,20,1/30)); g.evaluate("__g.play('good')"); snap(g,30); ims.append(snap(g,20)); 
        for k in range(20):
            snap(g,12)
            if g.evaluate("__g.mode")=='card': break
        ims.append(snap(g,2))
    print(e); sheet(ims,5 if tall else 2,'shots/look.jpg')
