# Penalty Duel

An independent mobile penalty shootout for Kickademy. Built with the supplied free-kick motion and stadium code. The shootout has a new articulated keeper, penalty physics, private match server and controls. It does not read previous game profiles or require a Kickademy account.

## Play

Open Penalty-Duel.html for CPU matches and training. A WebGL 2 browser is required. Phones that cannot run downloaded HTML can use the hosted edition. Golden Hour is an original 57.6-second stereo instrumental embedded in the bundle. Tap the music note on the home screen to listen and adjust its volume. The speaker mutes all audio. English commentary is optional and starts disabled. Music fades down during shots and pauses in background tabs. Regenerating src/golden-hour.mp3 is optional and uses python src/compose.py with NumPy and PyAV. The game asks for no names, microphone, photos or chat.

* As striker, choose Place, Power or Chip. Touch the field to start the run. Drag toward the goal or steer from the bottom pad. Change direction until the foot hits the ball. Releasing early keeps your latest aim. Select the kicking foot on the home screen.
* As keeper, watch the striker from behind the goal. Swipe anywhere when the bar turns green or during the slowed start of the shot. A longer swipe reaches farther. Vertical movement aims the gloves. Stay still to protect the centre. Late dives have less reach.
* Five attempts per team, early finish when the trailing team cannot recover, then sudden death in pairs. Replays offer pitch, side and net views. Training repeats one role.
* In an online duel the server starts a shared run-up. The striker's final target arrives at contact. The keeper has a short slow-motion reaction window, then the server resolves the save from the swipe and timing. The game uses HTTP polling. A slow connection may briefly pause the shot while the other device responds. This mode is for casual friendly matches and trusts the client-reported reaction time within the server deadline. Tap Next on both devices. Both must request a rematch. The starting player rotates.

## Two phones on one private network

Extract the entire zip. On a Windows PC with Node.js 22 installed, run Start-Penalty-Duel.cmd. Keep it open. On both phones open the same Wi-Fi address printed in the terminal. The network must allow devices to communicate. Use this HTTP mode on a trusted test network only. No router changes are required. Stop the launcher with Ctrl+C.

Player one selects Online duel and Create room. Player two selects Online duel and enters the seven-character code, or opens the private invitation link and taps Join room. Share the invitation only with the intended player. Anyone who has the code can take the second seat until it is filled. The link contains only the room code. Reloading the same tab allows Resume online match. Leaving ends the room. Private rooms expire after 15 minutes without requests. Keeping the lobby open counts as activity.

## Public internet hosting

Deploy the unzipped folder as one persistent Node web service on its own HTTPS hostname. Run `node server.mjs` from the package root. No production npm dependencies are needed. The prebuilt client in public is included. The server takes PORT from the environment and binds to 0.0.0.0 by default. A Dockerfile is included. Route GET / and POST /duel to that service. Preserve the public Host header through the reverse proxy. The readiness endpoint is GET /health.

Static hosting alone supports only offline modes. Rooms are in memory. A restart ends all matches. Use one instance unless adding shared room state. For wider rollout, apply request limits per client at the edge, use HTTPS, avoid request body logging and test on actual mobile devices. The current API limits by socket IP, which can be a shared proxy. There is no matchmaking with strangers, wallet integration or permanent leaderboard. This build has not been published to the internet.

## Development

Use Node.js 22 or newer. Install developer dependencies with `npm install`. Rebuild the client with `npm run build` after changes to src. Run `npm test` to check boot contact, skeleton lengths, server and replay consistency, two-client play, rematches and match scoring. Core server simulation uses a 240 Hz timestep. No motion capture or video overlay is used. Keep Three.js and font license files with distributions.

