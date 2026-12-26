# a picture of many levels of a game, in the middle of the play: sweep.py game wide|tall port step
from b import *; from PIL import ImageDraw
g,m,port,step=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); w,h=(640,300) if m=='wide' else (300,600)
with sync_playwright() as p:
    G=Game(p,g,w,h,port); N=G.js("()=>__g.LEVELS.length"); I=[]
    for i in range(int(sys.argv[5]) if len(sys.argv)>5 else 0,N,step):
        G.play(i)
        for t in (1.0,3.4): G.T(t,.95); G.js("()=>{__g.draw()}"); a=Image.open(io.BytesIO(G.g.screenshot(type='jpeg',quality=80))); ImageDraw.Draw(a).text((w-30,h-14),str(i+1),fill='yellow'); I.append(a)
    c=6 if m=='wide' else 10; k=.5 if m=='wide' else .62; W2,H2=int(w*k),int(h*k); W=Image.new('RGB',(W2*c,H2*((len(I)+c-1)//c)))
    for i,a in enumerate(I): W.paste(a.resize((W2,H2)),((i%c)*W2,(i//c)*H2))
    W.save(f'/tmp/sw_{g}_{m}.jpg',quality=84); print(g,m,G.er[:3])
