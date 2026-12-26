cd "$(dirname "$0")" && npx esbuild src/main.js --bundle --minify --target=es2020 --format=iife --loader:.json=json --outfile=public/game.js 2>&1 | grep -iE "error|warn" -A6
