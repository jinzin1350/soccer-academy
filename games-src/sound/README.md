# Sound for all games

- `songs.py`: eight original tunes, written as notes and played with FluidR3 GM (MIT licence).
- `people.py`: the crowd, the roar and the claps.
- `voices.py`: evens out the recorded voices and packs them; `voices.json` says which file speaks which line.

The finished files are in `app/src/main/assets/game/sound/`. The games play them with `shared/sound.js`. When a file changes under the same name, raise `V` in `sound.js`.
