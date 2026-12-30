/* Fake live feed for Leeds v Everton.
   Replace this file with the real feed. It must keep the same shape:
   Feed.match, Feed.selections(), Feed.get(id), Feed.on(fn), and fire
   "tick", "status", "event" and "score".

   Prices are not random numbers. A small goals model works out the chance of every
   result from the score and the time left, adds a margin, and rounds to the usual
   fractions, so the markets always agree with each other. */
(function () {
  "use strict";

  const HOME = "Leeds";
  const AWAY = "Everton";
  const FULL = 94; // 90 minutes plus expected stoppage

  /* The fractions bookmakers actually use */
  const LADDER = [
    [1, 200], [1, 100], [1, 66], [1, 50], [1, 40], [1, 33], [1, 25], [1, 20], [1, 16], [1, 14], [1, 12], [1, 10],
    [1, 9], [1, 8], [1, 7], [1, 6], [1, 5], [2, 9], [1, 4], [2, 7], [3, 10], [1, 3], [4, 11], [2, 5], [4, 9], [1, 2],
    [8, 15], [4, 7], [8, 13], [4, 6], [8, 11], [4, 5], [5, 6], [10, 11], [1, 1], [11, 10], [6, 5], [5, 4], [11, 8],
    [6, 4], [13, 8], [7, 4], [15, 8], [2, 1], [9, 4], [5, 2], [11, 4], [3, 1], [10, 3], [7, 2], [4, 1], [9, 2],
    [5, 1], [11, 2], [6, 1], [13, 2], [7, 1], [15, 2], [8, 1], [9, 1], [10, 1], [11, 1], [12, 1], [14, 1], [16, 1],
    [18, 1], [20, 1], [22, 1], [25, 1], [28, 1], [33, 1], [40, 1], [50, 1], [66, 1], [80, 1], [100, 1], [150, 1],
    [200, 1], [250, 1], [500, 1]
  ].map(([n, d]) => ({ n, d, dec: 1 + n / d, log: Math.log(1 + n / d) }));

  function nearest(dec) {
    const l = Math.log(Math.max(1.005, dec));
    let best = 0;
    for (let i = 1; i < LADDER.length; i++) {
      if (Math.abs(LADDER[i].log - l) < Math.abs(LADDER[best].log - l)) best = i;
    }
    return best;
  }

  const match = {
    home: HOME,
    away: AWAY,
    score: [1, 0],
    clock: 62 * 60 + 6, // seconds played: the 63rd minute
    status: "open", // open | checking | reopening | offline | closed
    updatedAt: Date.now(),
    events: [
      { min: 24, type: "goal", side: 0 },
      { min: 38, type: "card", side: 0 },
      { min: 55, type: "card", side: 1 }
    ],
    facts: { target: [4, 2], corners: [5, 3], possession: [54, 46] }
  };

  const minute = () => Math.min(90, Math.floor(match.clock / 60) + 1);
  const goals = (n) => (n === 1 ? "1 goal" : n + " goals");
  const need = (n, team) => "Needs " + n + " " + team + (n === 1 ? " goal" : " goals");
  const STANDS = "Wins as it stands";

  /* ---------- model ---------- */

  let mood = [1, 1];

  function chances() {
    const [h, a] = match.score;
    const left = Math.max(0.4, FULL - match.clock / 60);
    const push = (d) => (d < 0 ? 1.22 : d > 0 ? 0.92 : 1);
    const lh = (1.62 / 90) * left * 1.1 * push(h - a) * mood[0];
    const la = (1.32 / 90) * left * 1.1 * push(a - h) * mood[1];
    const pois = (l) => {
      const out = [Math.exp(-l)];
      for (let k = 1; k < 8; k++) out.push((out[k - 1] * l) / k);
      return out;
    };
    const ph = pois(lh);
    const pa = pois(la);
    const grid = [];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) grid.push([h + i, a + j, ph[i] * pa[j]]);
    return {
      grid,
      sum: (test) => grid.reduce((t, [x, y, p]) => t + (test(x, y) ? p : 0), 0),
      next: [
        (lh / (lh + la)) * (1 - Math.exp(-lh - la)),
        Math.exp(-lh - la),
        (la / (lh + la)) * (1 - Math.exp(-lh - la))
      ]
    };
  }

  /* ---------- selections ----------
     test(h, a)  true when it wins on that final score
     now         words for what it needs from the present score
     decided     "won" | "lost" once no later goal can change it */

  function describe() {
    const [h, a] = match.score;
    const d = h - a;
    const g = h + a;
    const out = [];
    const add = (o) => out.push(o);

    add({ id: "res-h", market: "result", row: HOME, name: HOME + " to win", test: (x, y) => x > y, now: d > 0 ? STANDS : need(1 - d, HOME) });
    add({ id: "res-d", market: "result", row: "Draw", name: "Draw", test: (x, y) => x === y, now: d === 0 ? STANDS : need(Math.abs(d), d > 0 ? AWAY : HOME) });
    add({ id: "res-a", market: "result", row: AWAY, name: AWAY + " to win", test: (x, y) => y > x, now: d < 0 ? STANDS : need(1 + d, AWAY) });

    const n = g + 1;
    const ng = "ng" + n;
    const which = "goal " + n;
    add({ id: ng + "-h", market: "next", row: HOME, name: HOME + " to score " + which, next: 0, now: "Must score before " + AWAY });
    add({ id: ng + "-n", market: "next", row: "No more goals", name: "No more goals", next: 1, now: STANDS });
    add({ id: ng + "-a", market: "next", row: AWAY, name: AWAY + " to score " + which, next: 2, now: "Must score before " + HOME });

    for (const line of [1.5, 2.5, 3.5, 4.5]) {
      const more = Math.ceil(line) - g;
      const label = "Over: " + more + " more";
      add({ id: "ov-" + line, market: "total", line, cell: "Over", name: "Over " + line + " goals", test: (x, y) => x + y > line, now: more > 0 ? "Needs " + goals(more).replace(" ", " more ") : "Won", label, decided: more <= 0 ? "won" : null });
      add({ id: "un-" + line, market: "total", line, cell: "Under", name: "Under " + line + " goals", test: (x, y) => x + y < line, now: more > 0 ? STANDS : "Lost", label, decided: more <= 0 ? "lost" : null });
    }

    const missing = h === 0 && a === 0 ? "a goal from each side" : h === 0 ? "a " + HOME + " goal" : "an " + AWAY + " goal";
    const both = h > 0 && a > 0;
    add({ id: "bt-y", market: "btts", row: "Yes", name: "Both teams to score: yes", test: (x, y) => x > 0 && y > 0, now: both ? "Won" : "Needs " + missing, decided: both ? "won" : null });
    add({ id: "bt-n", market: "btts", row: "No", name: "Both teams to score: no", test: (x, y) => !(x > 0 && y > 0), now: both ? "Lost" : STANDS, decided: both ? "lost" : null });

    add({ id: "dc-hd", market: "double", row: HOME + " or draw", name: HOME + " or draw", test: (x, y) => x >= y, now: d >= 0 ? STANDS : need(-d, HOME) });
    add({ id: "dc-ad", market: "double", row: AWAY + " or draw", name: AWAY + " or draw", test: (x, y) => y >= x, now: d <= 0 ? STANDS : need(d, AWAY) });
    add({ id: "dc-ha", market: "double", row: HOME + " or " + AWAY, name: HOME + " or " + AWAY, test: (x, y) => x !== y, now: d !== 0 ? STANDS : "Needs a goal from either side" });

    const back = "Stake back as it stands";
    add({ id: "nb-h", market: "dnb", row: HOME, name: HOME + ", draw no bet", test: (x, y) => x > y, void: (x, y) => x === y, now: d > 0 ? STANDS : d === 0 ? back : need(1 - d, HOME) });
    add({ id: "nb-a", market: "dnb", row: AWAY, name: AWAY + ", draw no bet", test: (x, y) => y > x, void: (x, y) => x === y, now: d < 0 ? STANDS : d === 0 ? back : need(1 + d, AWAY) });

    const H = Math.max(3, h + 1);
    const A = Math.max(3, a + 1);
    const listed = [];
    for (let x = h; x <= H; x++) for (let y = a; y <= A; y++) {
      listed.push(x + "-" + y);
      add({ id: "cs-" + x + "-" + y, market: "score", col: x > y ? 0 : x === y ? 1 : 2, order: x + y, row: x + "-" + y, name: "Correct score " + x + "-" + y, test: (p, q) => p === x && q === y, now: x === h && y === a ? STANDS : "Needs that exact score" });
    }
    add({ id: "cs-other-" + h + "-" + a, market: "score", col: 3, order: 99, row: "Any other score", name: "Any other correct score", test: (p, q) => !listed.includes(p + "-" + q), now: "Needs a score not listed", listed });
    return out;
  }

  const MARGIN = { result: 1.05, next: 1.06, total: 1.05, btts: 1.05, double: 1.05, dnb: 1.05, score: 1.18 };
  const prices = new Map(); // id -> { i, was, movedAt }

  function reprice(hard) {
    const c = chances();
    for (const s of describe()) {
      if (s.decided) { prices.delete(s.id); continue; }
      let p = s.next !== undefined ? c.next[s.next] : c.sum(s.test);
      if (s.void) p = p / (1 - c.sum(s.void));
      const dec = Math.min(501, 1 / Math.min(0.995, p * MARGIN[s.market]));
      const target = nearest(dec);
      const cur = prices.get(s.id);
      if (!cur || hard) { prices.set(s.id, { i: target, was: null, movedAt: 0 }); continue; }
      if (target === cur.i) continue;
      // Move only when clearly past the half-way point, so prices do not flicker between two steps
      const step = target > cur.i ? 1 : -1;
      const edge = LADDER[cur.i].log + 0.72 * (LADDER[cur.i + step].log - LADDER[cur.i].log);
      const at = Math.log(dec);
      if (step > 0 ? at > edge : at < edge) prices.set(s.id, { i: target, was: cur.i, movedAt: Date.now() });
    }
  }

  /* ---------- running ---------- */

  const listeners = [];
  const fire = (type, data) => listeners.forEach((fn) => fn(type, data));

  function setStatus(s) {
    if (match.status === s) return;
    match.status = s;
    match.updatedAt = Date.now();
    fire("status", s);
  }

  const jitter = (m) => Math.min(1.35, Math.max(0.72, m + (Math.random() - 0.5) * 0.09 + (1 - m) * 0.08));

  let sinceMove = 0;
  let script = [];
  const later = (sec, fn) => script.push({ at: match.clock + sec, fn });
  let held = false; // connection cut

  function event(type, side) {
    match.events.push({ min: minute(), type, side });
    if (type === "corner") match.facts.corners[side]++;
    fire("event", match.events[match.events.length - 1]);
  }

  function goal(side) {
    if (match.status === "closed") return;
    setStatus("checking");
    later(8, () => {
      if (match.status !== "checking") return;
      match.score[side]++;
      match.facts.target[side]++;
      mood = [1, 1];
      match.events.push({ min: minute(), type: "goal", side });
      reprice(true);
      fire("score", { side });
      setStatus("reopening");
      later(9, () => { if (match.status === "reopening") { reprice(true); setStatus("open"); } });
    });
  }

  function second() {
    if (match.status !== "closed") match.clock++;
    if (held) { fire("second"); return; }

    const due = script.filter((s) => s.at <= match.clock);
    script = script.filter((s) => s.at > match.clock);
    due.forEach((s) => s.fn());

    if (match.clock >= FULL * 60) {
      setStatus("closed");
      fire("second");
      return;
    }
    if (match.clock % 2 === 0) match.updatedAt = Date.now();
    sinceMove++;
    if (match.status === "open" && sinceMove >= 5 && Math.random() < 0.55) {
      sinceMove = 0;
      mood = [jitter(mood[0]), jitter(mood[1])];
      reprice(false);
      fire("tick");
    }
    fire("second");
  }

  later(26, () => event("corner", 1));
  later(80, () => goal(1)); // Everton score in the 64th minute
  later(210, () => event("corner", 0));
  later(330, () => event("card", 0));
  later(520, () => event("corner", 0));
  later(760, () => event("corner", 1));
  later(1010, () => event("card", 1));

  reprice(true);

  window.Feed = {
    match,
    minute,
    ladder: LADDER,
    selections: describe,
    price: (id) => prices.get(id) || null,
    get(id) {
      const s = describe().find((x) => x.id === id);
      return s && !s.decided && prices.has(id) ? s : null;
    },
    on: (fn) => listeners.push(fn),
    start: () => setInterval(second, 1000),
    demo: {
      move() { mood = mood.map((m, i) => (i === 0 ? Math.max(0.72, m - 0.22) : Math.min(1.35, m + 0.22))); reprice(false); fire("tick"); },
      goal: () => { if (match.status === "open") goal(1); },
      disallow() {
        if (match.status !== "open") return;
        setStatus("checking");
        later(8, () => { if (match.status === "checking") { fire("event", { min: minute(), type: "nogoal", side: 0 }); setStatus("open"); } });
      },
      cut(on) {
        held = on;
        if (match.status === "closed") return;
        setStatus(on ? "offline" : "open");
        if (!on) { match.updatedAt = Date.now(); mood = [0.8, 1.3]; reprice(false); fire("tick"); }
      },
      end() { script = []; match.clock = FULL * 60 - 1; }
    }
  };
})();
