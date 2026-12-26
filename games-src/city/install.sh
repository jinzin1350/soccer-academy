# install.sh <version>
V=$1; cd /home/claude/world; sed -i -E "s/(style\.css|game\.js)\?v=[0-9]+/\1?v=$V/; s/window.VER=[0-9]+/window.VER=$V/" public/index.html; bash build.sh
A=/home/claude/soccer-academy/app/src/main/assets/game/city; G=/home/claude/soccer-academy/games-src/city; mkdir -p $A $G; cp -L public/index.html public/style.css public/game.js public/LICENSES.txt $A/; mkdir -p $G/src $G/tools $G/public; cp src/* $G/src/; cp tools/*.py tools/*.mjs $G/tools/; cp build.sh install.sh $G/; cp public/index.html public/style.css $G/public/; du -sh $A
