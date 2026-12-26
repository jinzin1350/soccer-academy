from v import *
import json
SET="""([fn,ts,cam,mir])=>{const F=V.F,M=V.M;if(!V.p){V.p=new V.Player(V.LOOK);V.s.add(V.p.group);V.ball=V.ballMesh();V.s.add(V.ball)}}"""
def run(v,js,ts,cams):
    v.js(SET,[0,0,0,0]); v.g.wait_for_timeout(300)
    for c in cams:
        for t in ts: v.js("([t,c])=>{const F=V.F,M=V.M,P=V.defaultPose();let b=null;%s;V.p.set(P,0,0,0);V.ball.visible=!!b;if(b)V.ball.position.set(b[0],b[1]+P[F.ry],b[2]);V.look(...c)}"%js,[t,c]); v.snap()
SIDE=[-3.6,1.2,.7,0,.98,.15,33]; FRONT=[.5,1.3,3.7,0,.98,0,33]; 
if __name__=='__main__':
    which=sys.argv[1:]
    with sync_playwright() as p:
        v=View(p,300,360)
        S={'dribble':("const H=V.H=new M.Handle({T:.8,hi:.70});H.t=t*.8;M.dribbleBody(P,H,0,.45);b=H.pose(P)",[0,.13,.27,.4,.53,.66,.8,.93]),
         'cross':("const H=new M.Handle({T:.62,hi:.56});H.t=.0;H.want='cross';for(let i=0;i<t*62;i++)H.step(.01);M.dribbleBody(P,H,0,.9);b=H.pose(P)",[.2,.4,.55,.65,.75,.85,.95,1.1]),
         'shoot':("b=M.shoot(P,t,{});if(t>0)b=null",[-1,-.6,-.4,-.25,-.1,0,.12,.4]),'jump':("b=M.shoot(P,t,{jump:.32});if(t>0)b=null",[-.7,-.45,-.25,-.1,0,.12,.3,.6]),
         'lay':("b=M.layup(P,t,{});if(t>0)b=null",[-1,-.8,-.65,-.45,-.3,-.12,0,.2]),'pass':("b=M.pass(P,t,'chest',{});if(t>0)b=null",[-.4,-.2,-.1,0,.1,.25]),'bounce':("b=M.pass(P,t,'bounce',{});if(t>0)b=null",[-.4,-.2,-.1,0,.1,.25]),'over':("b=M.pass(P,t,'over',{});if(t>0)b=null",[-.4,-.2,-.1,0,.1,.25]),
         'slide':("M.slide(P,t,t,1,1.6)",[0,.2,.4,.6,.8]),'reb':("b=M.rebound(P,t,{});if(t<0)b=null",[-.6,-.35,-.2,0,.15,.3,.5]),'misc':("t==0?M.contest(P,0,1,0):t==1?M.contest(P,0,1,.3):t==2?M.boxout(P,0):t==3?b=M.chin(P,0):t==4?b=M.holdPose(P,0):b=M.receive(P,0,[.1,1.1,.6],0)",[0,1,2,3,4,5])}
        for k in which:
            js,ts=S[k]; run(v,js,ts,[SIDE,FRONT]); v.sheet(len(ts),f'/tmp/m_{k}.jpg')
