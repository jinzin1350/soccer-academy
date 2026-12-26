# one page with everything inside, for trying the game before it goes into the app
import base64,re
P='public/';b=lambda f:base64.b64encode(open(P+f,'rb').read()).decode()
css=open(P+'style.css').read(); css=re.sub(r'url\((\w+)\.woff2\)',lambda m:'url(data:font/woff2;base64,'+b(m[1]+'.woff2')+')',css)
js=open(P+'game.js').read().replace('</script','<\\/script'); h=open(P+'index.html').read()
h=h.replace('<title>Pitch Crew</title>','<title>Pitch Crew: Toronto preview</title><meta name="claude:search" content="A 3D street football game for phones. Walk around a Toronto block with the ball, win stars in dribbling, shooting and passing games, then play Captain Juno in the cage. Autumn evening look with painted ground, brick shops and maple trees.">')
h=h.replace('<link rel="stylesheet" href="style.css?v=1">','<style>'+css+'</style>').replace('<script src="game.js?v=1"></script>','<script>window.__data=()=>Uint8Array.from(atob("'+b('player.bin')+'"),c=>c.charCodeAt(0)).buffer</script><script>'+js+'</script>')
open('shots/pitch-crew-preview.html','w').write(h); print(len(h)//1024,'KB')
