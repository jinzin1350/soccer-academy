# one small page for each game; they all share the engine in flag-club/
import os,sys
O=sys.argv[1]; V=sys.argv[2]; T={'flag-rules':'First Day on the Field','flag-throw':'Quarterback School','flag-catch':'Sticky Hands','flag-routes':'Route Runner','flag-pull':'Flag Hunter','flag-run':'Flag Dodger','flag-read':'Open Receiver','flag-plays':'Playbook','flag-cup':'Flag Cup','flag-eye':'Coach’s Eye: Flag Football'}
h=open('/home/claude/flag/tools/page.html').read()
for i,t in T.items():
    os.makedirs(f'{O}/{i}',exist_ok=True); x=h.replace('@@T',t).replace('href="style.css?v=1"',f'href="../flag-club/style.css?v={V}"').replace('<script src="game.js?v=1">',f'<script>window.GAME="{i}";window.BASE="../flag-club/"</script><script src="../flag-club/game.js?v={V}">'); assert 'flag-club/game.js' in x and 'flag-club/style' in x; open(f'{O}/{i}/index.html','w').write(x)
