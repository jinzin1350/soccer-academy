// Road to Glory, two players live, in the same kind of lobby as Penalty Duel (worker/duel.js): one per academy.
// Both get the same spot and wall and shoot in the same twelve seconds, each with a ball of their own.
// The lobby plays both swipes through the game's own physics and gives the points itself.
import { spotOf, wallOf, legal, judge, winner, TIME, START, powerAfter } from "./glory/source/src/duel.js";

const READ = 22000;   // long enough to finish your own kick and watch the other one
export const glory = {
  round: () => ({ shots: [null, null], foot: [1, 1], history: [], power: [START, START], ready: [false, false], stage: "aim", winner: -1, last: null, idle: 0, until: 0,
    seed: 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 4294967290 }),
  start(r) {
    const ms = (TIME + (r.history.length ? 1 : 3)) * 1000;
    Object.assign(r, { stage: "aim", shots: [null, null], ready: [false, false], until: Date.now() + ms });
    this.tell(r);
    this.later(r, ms + 3500, () => this.settle(r));
  },
  play(r, seat, m) {
    if (m.op === "shot" && r.stage === "aim" && !r.shots[seat]) {
      if (m.a !== null && !legal(wallOf(spotOf(r.seed, r.history.length)), m.a, r.power[seat])) return;
      r.shots[seat] = { a: m.a }; r.foot[seat] = m.foot === -1 ? -1 : 1;
      if (r.shots.every(Boolean)) this.settle(r); else this.tell(r);
    } else if (m.op === "ready" && r.stage !== "aim") {
      r.ready[seat] = true;
      if (r.ready.every(Boolean)) this.next(r); else this.tell(r);
    }
  },
  settle(r) {
    const spot = spotOf(r.seed, r.history.length), L = wallOf(spot), shots = r.shots.map((s) => (s ? s.a : null));
    r.idle = shots.some(Boolean) ? 0 : r.idle + 1;
    if (r.idle > 1) return this.close(r, "The match ended: nobody took the kick.");
    r.last = { spot, shots, foot: r.foot.slice() };
    const pts = shots.map((a) => judge(L, a).pts);
    r.history.push(pts);
    r.power = r.power.map((e, i) => (shots[i] ? powerAfter(e, shots[i][5], pts[i] > 0) : e));   // no kick, no power
    r.winner = winner(r.history); r.stage = r.winner === -1 ? "reveal" : "final"; r.ready = [false, false];
    this.tell(r);
    this.later(r, r.stage === "final" ? 75000 : READ, () => (r.stage === "final" ? this.close(r, "") : this.next(r)));
  },
  next(r) {
    if (r.stage === "final") { Object.assign(r, this.round()); r.series++; }
    this.start(r);
  },
  tell(r, only) {
    const turn = r.history.length;
    r.who.forEach((p, seat) => {
      if (!p || (only !== undefined && only !== seat)) return;
      const o = r.who[1 - seat];
      this.say(p, { type: "match", room: r.code, seat, series: r.series, stage: r.stage, turn, winner: r.winner,
        spot: spotOf(r.seed, turn), left: r.stage === "aim" ? Math.max(0, r.until - Date.now()) : 0, shot: r.shots.map(Boolean), power: r.power[seat],
        ready: r.ready[seat], connected: !!(o && o.ws), rival: o ? o.card : null, history: r.history, last: r.stage === "aim" ? null : r.last });
    });
  },
};
