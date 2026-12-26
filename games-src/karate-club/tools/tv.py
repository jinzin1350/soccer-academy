# film strips of techniques: tv.py name[,name] [h]
import sys; sys.path.insert(0,'/home/claude/karate/tools'); from v import *; import json,subprocess
from PIL import ImageDraw
def strip(v,k,n=8,ts=None,o='{}',views=(([3.6,1.1,.35],[0,.78,.35]),([-.9,1.25,4.3],[0,.8,.3])),mir=0,w=230,h=270,f=27):
    dur,hit=v.g.evaluate("k=>[Mv.T[k].dur,Mv.T[k].hit]",k); ts=ts or [0,hit*.35,hit*.6,hit*.8,hit,hit+(dur-hit)*.22,hit+(dur-hit)*.5,dur]
    W=Image.new('RGB',(w*len(ts),h*len(views))); 
    for i,t in enumerate(ts):
        for j,(c,a) in enumerate(views):
            im=v.shot([dict(who='You',belt='green',fn=f"M.tech(P,'{k}',{t},{o});"+('M.mirror(P)' if mir else ''))],[c,a,f],w,h); ImageDraw.Draw(im).text((5,4),f'{k} {t:.2f}',fill='black'); W.paste(im,(i*w,j*h))
    return W
if __name__=='__main__':
    build()
    with sync_playwright() as p:
        v=View(p); S=[strip(v,k) for k in sys.argv[1].split(',')]; W=Image.new('RGB',(S[0].width,sum(s.height for s in S))); y=0
        for s in S: W.paste(s,(0,y)); y+=s.height
        W.save('/tmp/tv.jpg',quality=88); print(v.er[:4],W.size)
