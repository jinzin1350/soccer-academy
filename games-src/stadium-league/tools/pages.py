import sys; sys.path.insert(0,'/home/claude/crew/tools'); from shot import *
serve(8845); O='/home/claude/soccer-academy/app/src/main/assets/play/img/'
from PIL import Image as I2
def save(im,n):
    for f,s in ((n+'.webp',None),(n+'-s.webp','s')):
        w,h=I2.open(O+f).size; r=max(w/im.width,h/im.height); m=im.resize((round(im.width*r),round(im.height*r)),I2.LANCZOS); x,y=(m.width-w)//2,(m.height-h)//2; m.crop((x,y,x+w,y+h)).save(O+f,quality=82,method=6)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS); g=b.new_page(viewport={'width':1180,'height':664}); g.add_init_script("localStorage.setItem('kickademy.growth.me',JSON.stringify({level:12,heroes:{},coach:{}}))"); g.goto('http://127.0.0.1:8845/game/stadium-league/index.html#test'); g.wait_for_function("window.__g&&__g.mode==='menu'",timeout=120000,polling=400)
    g.evaluate("()=>{const S=__g.S;__g.setLv(0);S.coins=240;for(let i=0;i<12;i++)__g.K.openGift(S);S.lv={maya:3,kenji:2,nico:4,rex:2};S.xi=['rex','nico','emi','maya','jabari','tara','bea','kenji','luca','omar'];__g.toMenu('team')}"); snap(g,25); g.wait_for_timeout(1500); a=snap(g,12); save(a,'stadium-league-2'); a.save('/tmp/p2.jpg')
    g.evaluate("()=>{__g.toMenu('cards');__g.cardSheet('maya')}"); g.wait_for_timeout(1500); a=snap(g,2); a.save('/tmp/p4.jpg')
    for pl,n in ((0,'stadium-league-1'),(2,'stadium-league-3')):
        g.evaluate("pl=>{let r=77;Math.random=()=>{r=(r*16807)%2147483647;return r/2147483647};__g.play();__g.setPlace(pl);__g.setAuto(true);let k=0;while(!(__g.sim.ball.z>13&&__g.sim.ball.owner&&__g.sim.ball.owner.team===0)&&k++<1800){if(__g.mode==='goal'||__g.mode==='replay')document.querySelector('#skip').click();__g.tick(1/30)}document.querySelector('#pop').classList.remove('go')}",pl); a=snap(g,6); save(a,n); a.save('/tmp/p'+n[-1]+'.jpg')
