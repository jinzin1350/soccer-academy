# Player heads and hair
- `mh.py` reads the MakeHuman base mesh and targets (hm08, released CC0: https://github.com/makehumancommunity/makehuman, LICENSE.ASSETS.md) and mixes faces.
- `heads.py` makes every head on one shared mesh; `mask.py` paints lips, brows and lid lines; `hair.py` combs the hair ribbons.
- `street-3v3/tools/bake.py` calls them and writes `player.bin` and `player-meta.json`. Copy `player-meta.json` to `shared/`, rebuild all four 3D games and raise `player.bin?v=`.
