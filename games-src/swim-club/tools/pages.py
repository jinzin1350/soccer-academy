# one small page for each game; they all share the engine in swim-club/
import os,sys,re
O=sys.argv[1]; V=sys.argv[2]; T={'swim-free':'Freestyle School','swim-back':'Backstroke School','swim-breast':'Breaststroke School','swim-fly':'Butterfly School','swim-race':'Swim Race','coach-eye':'Coach’s Eye','swim-coach':'Be the Coach','swim-relay':'Relay Team','swim-turns':'Start and Turn','swim-medley':'Medley Cup'}
h=open('/home/claude/swim/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../swim-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../swim-club/"</script><script src="../swim-club/game.js?v={V}">'); assert 'swim-club/game.js' in x and 'swim-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
