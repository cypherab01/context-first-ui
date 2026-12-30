// The fake feed: match clock, events and prices. Replace this file with the real push feed.
// app.js only uses what is returned at the bottom, so the page does not know the data is made up.
// Prices come from one goal model, so all markets agree with each other and with the clock.
const Feed = (() => {
  const LADDER = ('1/100 1/66 1/50 1/40 1/33 1/25 1/20 1/16 1/14 1/12 1/10 1/9 1/8 2/15 1/7 2/13 1/6 2/11 1/5 2/9 1/4 2/7 3/10 1/3 4/11 2/5 4/9 1/2 ' +
    '8/15 4/7 8/13 4/6 8/11 4/5 5/6 10/11 1/1 11/10 6/5 5/4 11/8 7/5 6/4 13/8 7/4 15/8 2/1 21/10 11/5 9/4 12/5 5/2 13/5 11/4 14/5 3/1 10/3 7/2 4/1 9/2 5/1 11/2 6/1 13/2 7/1 ' +
    '15/2 8/1 9/1 10/1 11/1 12/1 14/1 16/1 18/1 20/1 22/1 25/1 28/1 33/1 40/1 50/1 66/1 80/1 100/1 150/1 200/1')
    .split(' ').map((s) => { const [n, d] = s.split('/').map(Number); return { n, d, dec: n / d + 1 }; });

  const TEAM = { L: 'Leeds', E: 'Everton' };
  // Player names are invented: the real squads come with the real feed.
  const NAMES = { L: ['Hallam', 'Marsden', 'Tolley', 'Reeve'], E: ['Dacey', 'Pryce', 'Ashworth', 'Pell'] };
  const FULL = 90 * 60, STOPPAGE = 4 * 60;

  let seed = Number(new URLSearchParams(location.search).get('seed')) || (Date.now() & 0xffffff);
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  const m = {
    sec: 62 * 60 + 20, L: 1, E: 1, status: 'open', reason: '', heardAt: Date.now(),
    goals: [{ team: 'L', min: 24, who: 'Marsden' }, { team: 'E', min: 51, who: 'Dacey' }],
    log: [
      { min: 62, team: 'E', text: 'Shot, saved' }, { min: 57, team: 'L', text: 'Yellow card, Reeve' },
      { min: 51, team: 'E', text: 'Goal, Dacey', goal: true }, { min: 45, team: null, text: 'Half-time' },
      { min: 38, team: 'E', text: 'Yellow card, Pell' }, { min: 24, team: 'L', text: 'Goal, Marsden', goal: true },
      { min: 0, team: null, text: 'Kick-off' }],
    stats: { Shots: [9, 7], 'On target': [4, 3], Corners: [4, 5], 'Yellow cards': [1, 1] },
  };
  const push = { L: 1, E: 1 };           // which side is on top just now
  const listeners = {};
  const on = (name, fn) => (listeners[name] ||= []).push(fn);
  const emit = (name, data) => (listeners[name] || []).forEach((fn) => fn(data));

  // ---- prices ----
  const pois = (k, l) => { let p = Math.exp(-l); for (let i = 1; i <= k; i++) p *= l / i; return p; };
  function chances() {
    const left = Math.max((FULL + STOPPAGE - m.sec) / 60, 0.4);
    const a = 0.0165 * push.L * left, b = 0.0115 * push.E * left;
    const grid = [];
    for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) grid.push([m.L + x, m.E + y, pois(x, a) * pois(y, b)]);
    const sum = (f) => grid.reduce((t, [l, e, p]) => t + (f(l, e) ? p : 0), 0);
    const none = Math.exp(-(a + b));
    return { sum, none, nextL: (a / (a + b)) * (1 - none), nextE: (b / (a + b)) * (1 - none) };
  }
  function target(id, c) {
    const [kind, x, y] = id.split(':');
    const l = c.sum((h, w) => h > w), d = c.sum((h, w) => h === w), e = c.sum((h, w) => h < w);
    const p = kind === 'ft' ? { L: l, D: d, E: e }[x] * 1.06
      : kind === 'ng' ? { L: c.nextL, N: c.none, E: c.nextE }[y] * 1.07
      : kind === 'dnb' ? (x === 'L' ? l : e) / (l + e) * 1.05
      : kind === 'dc' ? { LD: l + d, LE: l + e, DE: d + e }[x] * 1.05
      : kind === 'tg' ? (y === 'O' ? c.sum((h, w) => h + w > +x) : c.sum((h, w) => h + w < +x)) * 1.055
      : kind === 'co' ? c.sum((h, w) => (h > w ? 'L' : h < w ? 'E' : 'D') === x && !y.split(',').includes(`${h}-${w}`)) * 1.18
      : (() => { const [h, w] = x.split('-').map(Number); return c.sum((i, j) => i === h && j === w) * 1.18; })();
    const dec = 1 / Math.min(Math.max(p, 0.004), 0.99);
    let best = 0; while (best < LADDER.length - 1 && LADDER[best + 1].dec <= dec) best++;
    return best;
  }

  // ---- the book: what is on offer, laid out in the page's three columns ----
  const sels = new Map();
  function sel(id, name, market, full) {
    if (!sels.has(id)) sels.set(id, { id, name, market, full: full || name, idx: target(id, chances()), was: null, movedAt: 0, closed: false });
    return id;
  }
  const ordinal = (n) => n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th');
  let book = [];
  function build() {
    const total = m.L + m.E, nth = total + 1, live = new Set();
    const s = (...a) => { live.add(a[0]); return { sel: sel(...a) }; };
    const lines = [0.5, 1.5, 2.5].map((x) => total + x);
    const nearest = (test) => {
      const all = [], c = chances();
      for (let l = m.L; l < m.L + 5; l++) for (let e = m.E; e < m.E + 5; e++) if (test(l, e)) all.push([l, e, c.sum((i, j) => i === l && j === e)]);
      return all.sort((a, b) => b[2] - a[2]).slice(0, 3);
    };
    const score = ([l, e]) => s(`cs:${l}-${e}`, `${l}–${e}`, 'Correct score', `Leeds ${l}–${e} Everton`);
    const cols = [nearest((l, e) => l > e), nearest((l, e) => l === e), nearest((l, e) => l < e)];
    const rest = (k, name) => s(`co:${k}:${cols['LDE'.indexOf(k)].map(([l, e]) => l + '-' + e)}`, name, 'Correct score', name);
    book = [
      { id: 'ft', title: 'Full-time result', note: '90 minutes plus stoppage time', rows: [[
        s('ft:L', 'Leeds', 'Full-time result', 'Leeds to win'), s('ft:D', 'Draw', 'Full-time result'), s('ft:E', 'Everton', 'Full-time result', 'Everton to win')]] },
      { id: 'ng', title: 'Next goal', note: `The ${ordinal(nth)} goal of the match`, rows: [[
        s(`ng:${nth}:L`, 'Leeds', 'Next goal', `Leeds to score the ${ordinal(nth)} goal`), s(`ng:${nth}:N`, 'No more goals', 'Next goal'), s(`ng:${nth}:E`, 'Everton', 'Next goal', `Everton to score the ${ordinal(nth)} goal`)]] },
      { id: 'tg', title: 'Total goals', note: `Both teams together, ${total} so far`, rows: lines.map((x) => [
        s(`tg:${x}:O`, `Over ${x}`, 'Total goals', `Over ${x} goals`), { fixed: String(x), sub: `Over needs ${Math.ceil(x - total)}` }, s(`tg:${x}:U`, `Under ${x}`, 'Total goals', `Under ${x} goals`)]) },
      { id: 'dc', title: 'Double chance', note: 'Two of the three results win', rows: [[
        s('dc:LD', 'Leeds or draw', 'Double chance'), s('dc:LE', 'Leeds or Everton', 'Double chance'), s('dc:DE', 'Everton or draw', 'Double chance')]] },
      { id: 'dnb', title: 'Draw no bet', note: 'A draw gives your stake back', rows: [[
        s('dnb:L', 'Leeds', 'Draw no bet', 'Leeds, draw no bet'), { fixed: 'Draw', sub: 'Stake back' }, s('dnb:E', 'Everton', 'Draw no bet', 'Everton, draw no bet')]] },
      { id: 'cs', title: 'Correct score', note: 'At full time, Leeds goals first', rows: [...[0, 1, 2].map((i) => cols.map((c) => score(c[i]))), [rest('L', 'Any other Leeds win'), rest('D', 'Any other draw'), rest('E', 'Any other Everton win')]] },
    ];
    for (const [id, x] of sels) if (!live.has(id)) x.closed = true;
    emit('book', book);
  }
  function reprice(all) {
    const c = chances();
    for (const s of sels.values()) {
      if (s.closed) continue;
      const t = target(s.id, c);
      if (t === s.idx || (!all && rnd() > 0.4)) continue;
      const step = all ? t : s.idx + Math.sign(t - s.idx);
      s.was = s.idx; s.idx = step; s.movedAt = Date.now();
    }
    emit('prices');
  }

  // ---- settling ----  returns 'won', 'lost', 'void' or null (still running)
  function result(id) {
    const [kind, x, y] = id.split(':'), end = m.status === 'ended', goals = m.L + m.E;
    if (kind === 'ng') { const g = m.goals[+x - 1]; return g ? (g.team === y ? 'won' : 'lost') : end ? (y === 'N' ? 'won' : 'lost') : null; }
    if (kind === 'tg') return goals > +x ? (y === 'O' ? 'won' : 'lost') : end ? (y === 'U' ? 'won' : 'lost') : null;
    if (kind === 'cs') { const [l, e] = x.split('-').map(Number); return m.L > l || m.E > e ? 'lost' : end ? (m.L === l && m.E === e ? 'won' : 'lost') : null; }
    if (!end) return null;
    const r = m.L > m.E ? 'L' : m.L < m.E ? 'E' : 'D';
    if (kind === 'dnb') return r === 'D' ? 'void' : r === x ? 'won' : 'lost';
    if (kind === 'co') return r === x && !y.split(',').includes(`${m.L}-${m.E}`) ? 'won' : 'lost';
    return x.includes(r) ? 'won' : 'lost';
  }

  // ---- events ----
  const min = () => Math.min(90, Math.floor(m.sec / 60) + 1);   // football counts 62:20 as the 63rd minute
  function note(team, text, stat, goal) {
    m.log.unshift({ min: min(), team, text, goal });
    if (stat) m.stats[stat][team === 'L' ? 0 : 1]++;
    emit('log');
  }
  let pauseLeft = 0, after = null;
  function pause(reason, secs, then) {
    if (m.status !== 'open') return;
    m.status = 'paused'; m.reason = reason; pauseLeft = secs; after = then; emit('status');
  }
  function reopen() {
    m.status = 'open'; m.reason = ''; const fn = after; after = null; if (fn) fn();
    build(); reprice(true); emit('status');
  }
  const corner = (t = pick('LE')) => { push[t] *= 1.12; note(t, 'Corner', 'Corners'); pause(`Corner to ${TEAM[t]}`, 6); };
  const shot = (t = pick('LE')) => { push[t] *= 1.06; const on = rnd() < 0.5; note(t, on ? 'Shot, saved' : 'Shot, wide', 'Shots'); if (on) m.stats['On target'][t === 'L' ? 0 : 1]++; };
  const card = (t = pick('LE')) => note(t, `Yellow card, ${pick(NAMES[t])}`, 'Yellow cards');
  const goal = (t = pick('LE')) => pause(`Goal for ${TEAM[t]}, waiting for the check`, 7, () => {
    const who = pick(NAMES[t]); m[t]++; m.goals.push({ team: t, min: min(), who }); m.stats.Shots[t === 'L' ? 0 : 1]++; m.stats['On target'][t === 'L' ? 0 : 1]++;
    m.log.unshift({ min: min(), team: t, text: `Goal, ${who}`, goal: true }); push[t] = 0.95; emit('log'); emit('goal', t);
  });

  // The first minutes follow a script so every state turns up; then chance takes over.
  const script = { 12: () => shot('L'), 26: () => corner('E'), 48: () => card('E'), 80: () => goal('L'), 120: () => shot('E') };
  let ticks = 0;
  function second() {
    if (m.status === 'ended' || m.status === 'offline') { emit('second'); return; }
    ticks++; m.sec++; m.heardAt = Date.now();
    if (m.sec >= FULL + STOPPAGE) { m.status = 'ended'; m.reason = 'Full time'; for (const s of sels.values()) s.closed = true; m.log.unshift({ min: 90, team: null, text: 'Full time' }); emit('log'); emit('status'); return; }
    if (m.status === 'paused') { if (--pauseLeft <= 0) reopen(); emit('second'); return; }
    if (script[ticks]) script[ticks]();
    else if (ticks > 130) { const r = rnd(); if (r < 0.0005) goal(); else if (r < 0.006) corner(); else if (r < 0.011) shot(); else if (r < 0.0125) card(); }
    if (m.status === 'open' && ticks % 3 === 0) {
      for (const t of ['L', 'E']) push[t] = Math.min(1.7, Math.max(0.6, (push[t] ** 0.97) * Math.exp((rnd() - 0.5) * 0.16)));
      reprice(false);
    }
    emit('second');
  }

  return {
    match: m, minute: min, ordinal, TEAM, on, LADDER, result,
    sel: (id) => sels.get(id), book: () => book,
    start() { build(); setInterval(second, 1000); },
    // used only by the prototype controls
    demo: {
      corner, goal,
      offline(yes) { if (m.status === 'ended') return; if (yes) { m.status = 'offline'; m.reason = 'Connection lost'; } else { m.status = 'open'; m.reason = ''; m.heardAt = Date.now(); reprice(true); } emit('status'); },
      move(id, dir) { const s = sels.get(id); if (!s || s.closed) return; s.was = s.idx; s.idx = Math.max(0, Math.min(LADDER.length - 1, s.idx + dir)); s.movedAt = Date.now(); emit('prices'); },
      finish() { if (m.status !== 'ended') { m.status = 'open'; m.sec = FULL + STOPPAGE - 3; } },
    },
  };
})();
