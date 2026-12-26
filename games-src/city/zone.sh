# zone.sh <part> <rays>: build one part of the city
cd /home/claude/world && python3 -W ignore tools/bake.py $1 ${2:-40} 2>&1 | tail -${3:-1} && python3 tools/pack.py $1 && node tools/pack.mjs $1
