cd "$(dirname "$0")"
npx esbuild duel/src/index.js --bundle --minify --target=es2020 --format=iife --alias:three=$PWD/node_modules/three --loader:.mp3=base64 --outfile=duel/public/game.js 2>&1 | grep -iE "error|warn" -A6
npx esbuild glory/src/index.js --bundle --minify --target=es2020 --format=iife --alias:three=$PWD/node_modules/three --outfile=glory/public/game.js 2>&1 | grep -iE "error|warn" -A6
ls -la */public/game.js
