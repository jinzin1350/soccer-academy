# Shared by Penalty Duel, Road to Glory and Street 3v3

Players, kicks, dives and the stadium. The player model and its walk come from `street-3v3`; the games load `../street-3v3/player.bin`, so that folder must be published next to them.

- `people.js` turns a kick plan, a dive or a wall into poses. It never decides a result: that is `physics.js` and `match.js` in each game.
- `kicks.js` plays the recorded kicks as poses, in the player's own size. Street 3v3 uses it directly.
- `keeper.js` moves the goalkeeper: set position, hop, dive, catch and landing. It is told where the gloves must be and when.
- `stadium.js` is the pitch, goal, crowd, lights and glow.
- `boot.js` loads the model before the game starts and keeps any message the app sends meanwhile.
- `kicks.json` holds the recorded kicks. The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217. It is free to use, also in commercial products, but the motion data itself may not be resold.
