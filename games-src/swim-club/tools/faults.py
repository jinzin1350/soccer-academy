from view import *
from PIL import ImageDraw
serve(9011)
FS=dict(free=['headup','knees','cross','straight','flat','toes','sink'],back=['headup','sit','knees','bentarm','flat','toes'],breast=['toes','wide','scissor','early','bigpull','head'],fly=['onekick','headlate','apart','bentarm','flat','toes'])
PH=dict(free=[.05,.2,.4,.6],back=[.1,.3,.7,.85],breast=[.12,.3,.47,.6],fly=[.0,.35,.55,.75])
import sys
with sync_playwright() as p:
    g=page(p,380,250,9011); g.evaluate("()=>{V.add({skin:'#c98d68',a:'#0b2f8a',b:'#19c3ff',cap:'#ffd23f',capInk:'#0b2f8a'});V.made(0,'line')}")
    for n in (sys.argv[1:] or FS):
        ims=[]
        for f in [None]+FS[n]+['LEGS','ARMS']:
            for ph in PH[n]:
                g.evaluate("([n,ph,f])=>{V.swim(0,n,{ph,kick:ph*3,breath:n==='fly'?1:0,fault:f===f.toUpperCase()?null:f,part:f==='LEGS'?'legs':f==='ARMS'?'arms':null});V.look([-2.3,.75,1.1],[0,-.05,.05],36)}",[n,ph,f or 'NONE'])
                m=shot(g).convert('RGB'); ImageDraw.Draw(m).text((8,8),f'{f} {ph}',fill='#000'); ims.append(m)
        sheet(ims,8,f'/tmp/f_{n}.png')
