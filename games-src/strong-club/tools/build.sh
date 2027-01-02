# games-src/strong-club/tools/build.sh : the engine for all strong games
G=$(cd "$(dirname "$0")/../.." && pwd); T=${NM:-/home/claude/tools-n/node_modules}
$T/.bin/esbuild $G/strong-club/src/index.js --bundle --minify --target=es2020 --format=iife --loader:.json=json --loader:.mp3=base64 --alias:three=$T/three --alias:meshoptimizer=$T/meshoptimizer --outfile=$G/../app/src/main/assets/game/strong-club/game.js --log-level=error
