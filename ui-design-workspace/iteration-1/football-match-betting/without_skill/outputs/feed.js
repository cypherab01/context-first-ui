/*
  Fake live feed for the match page.

  Everything the page knows about the match, the odds and bet acceptance comes
  through window.TouchlineFeed. To go live, replace this file with one that has
  the same surface and is driven by the trading socket and the bet API:

    feed.state                       current match snapshot
    feed.markets()                   markets and selections to draw
    feed.price(id)                   { n, d } or null
    feed.status(id)                  'open' | 'suspended' | 'closed'
    feed.outcome(id)                 'open' | 'won' | 'lost' | 'void'
    feed.place({ id, price, policy}) promise, resolves after the in-play delay
    feed.on(type, fn)                'match' | 'prices' | 'structure' | 'settle'

  Prices are not random. Each tick works out the chance of every final score
  from the current score, the time left and who is on top, adds a margin, then
  rounds to the standard UK fractional ladder. That keeps markets consistent
  with each other: as time passes, unders shorten in step with the draw.

  Testing: add ?speed=10 to the address to run the match ten times faster.
*/
(function () {
  'use strict';

  var TEAMS = {
    H: { name: 'Leeds', scorers: ['Calvert-Lewin', 'Aaronson', 'Gnonto', 'Stach', 'Okafor'] },
    A: { name: 'Everton', scorers: ['Ndiaye', 'Beto', 'Barry', 'Dewsbury-Hall', 'McNeil'] }
  };

  var LADDER = ('1/200 1/100 1/66 1/50 1/40 1/33 1/25 1/20 1/16 1/14 1/12 1/10 1/9 1/8 1/7 1/6 1/5 2/9 1/4 2/7 ' +
    '3/10 1/3 4/11 2/5 4/9 1/2 8/15 4/7 8/13 4/6 8/11 4/5 5/6 10/11 1/1 11/10 6/5 5/4 11/8 6/4 13/8 7/4 ' +
    '15/8 2/1 9/4 5/2 11/4 3/1 10/3 7/2 4/1 9/2 5/1 11/2 6/1 13/2 7/1 15/2 8/1 9/1 10/1 11/1 12/1 14/1 ' +
    '16/1 18/1 20/1 22/1 25/1 28/1 33/1 40/1 50/1 66/1 80/1 100/1 125/1 150/1 200/1 250/1')
    .split(' ').map(function (s) {
      var p = s.split('/');
      return { n: +p[0], d: +p[1], q: +p[1] / (+p[0] + +p[1]) };
    });

  var START_CLOCK = 62 * 60 + 18;   // 63rd minute
  var FULL_TIME = 94 * 60;
  var BET_DELAY_MS = 5000;
  var speed = Math.max(0.1, parseFloat(new URLSearchParams(location.search).get('speed')) || 1);

  var state = {
    clock: START_CLOCK,
    phase: '2H',
    score: { H: 1, A: 0 },
    goals: [{ team: 'H', player: 'Calvert-Lewin', minute: 23 }],
    stats: { possession: [52, 48], onTarget: [4, 3], corners: [5, 4], yellows: [1, 2] },
    momentum: openingMomentum(),
    latest: { minute: '62', text: 'Everton corner, headed clear by Leeds' },
    suspended: null
  };

  var pressure = -0.15;             // +1 all Leeds, -1 all Everton
  var lockedMarkets = {};           // single markets paused for a few seconds
  var book = {};                    // selection id -> ladder index
  var structure = [];
  var listeners = {};

  /* ---------- small helpers ---------- */

  function on(type, fn) { (listeners[type] = listeners[type] || []).push(fn); }
  function emit(type, data) { (listeners[type] || []).forEach(function (fn) { fn(data); }); }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function rand(lo, hi) { return lo + Math.random() * (hi - lo); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function minuteNumber() { return Math.min(90, Math.floor(state.clock / 60) + 1); }
  function minuteLabel() {
    var m = Math.floor(state.clock / 60) + 1;
    return m > 90 ? '90+' + (m - 90) : String(m);
  }

  function openingMomentum() {
    // Hand-shaped: Leeds on top early and before the goal, Everton stronger since the hour.
    var shape = [2, 3, 1, -2, -3, -1, 2, 4, 5, 3, 1, -1, -4, -5, -2, 1, 2, 4, 6, 5, 7, 9, 10, 4, -2, -4, -5, -3, 1, 2,
      -1, -3, -6, -7, -4, -1, 2, 3, 5, 4, 2, -2, -3, 1, 2, 3, 5, 6, 3, 1, -2, -3, 2, 4, 1, -3, -5, -4, -6, -7, -4, -8];
    return shape.map(function (v) { return v / 10; });
  }

  /* ---------- model ---------- */

  function finalScores() {
    var left = clamp((FULL_TIME + 60 - state.clock) / (FULL_TIME + 60), 0.002, 1);
    var lh = 1.45 * left * Math.exp(0.42 * pressure);
    var la = 1.30 * left * Math.exp(-0.42 * pressure);
    // The side that is behind pushes on, and leaves gaps.
    var diff = state.score.H - state.score.A;
    if (diff > 0) { la *= 1.18; lh *= 1.05; }
    if (diff < 0) { lh *= 1.18; la *= 1.05; }

    var ph = poisson(lh), pa = poisson(la), grid = [];
    for (var i = 0; i < ph.length; i++) {
      for (var j = 0; j < pa.length; j++) {
        grid.push({ h: state.score.H + i, a: state.score.A + j, p: ph[i] * pa[j] });
      }
    }
    return { grid: grid, lh: lh, la: la, none: Math.exp(-(lh + la)) };
  }

  function poisson(l) {
    var out = [], p = Math.exp(-l);
    for (var k = 0; k < 8; k++) { out.push(p); p = p * l / (k + 1); }
    return out;
  }

  function chance(id, model) {
    var part = id.split(':');
    var sum = function (test) {
      return model.grid.reduce(function (t, s) { return test(s) ? t + s.p : t; }, 0);
    };
    switch (part[0]) {
      case 'MR': return sum(function (s) { return result(s) === part[1]; });
      case 'NG': return part[2] === 'N' ? model.none
        : (1 - model.none) * (part[2] === 'H' ? model.lh : model.la) / (model.lh + model.la);
      case 'TG': return sum(function (s) { return (s.h + s.a > +part[1]) === (part[2] === 'O'); });
      case 'BT': return sum(function (s) { return (s.h > 0 && s.a > 0) === (part[1] === 'Y'); });
      case 'DN': {
        var h = sum(function (s) { return s.h > s.a; }), a = sum(function (s) { return s.a > s.h; });
        return (part[1] === 'H' ? h : a) / (h + a);
      }
      case 'DC': return sum(function (s) { return part[1].indexOf(result(s)) > -1; });
      case 'CS': return sum(function (s) { return s.h + '-' + s.a === part[1]; });
    }
    return 0;
  }

  function result(s) { return s.h > s.a ? 'H' : s.h < s.a ? 'A' : 'D'; }

  /* ---------- markets ---------- */

  function buildStructure() {
    var h = state.score.H, a = state.score.A, total = h + a, next = total + 1;
    var H = TEAMS.H.name, A = TEAMS.A.name;
    var model = finalScores();
    var list = [];

    list.push({
      key: 'MR', name: 'Match result', note: '90 mins plus stoppage time', layout: 'three',
      selections: [
        { id: 'MR:H', label: H, title: H + ' to win' },
        { id: 'MR:D', label: 'Draw', title: 'Draw' },
        { id: 'MR:A', label: A, title: A + ' to win' }
      ]
    });

    list.push({
      key: 'NG', name: 'Next goal', note: 'Goal ' + next + ' of the match', layout: 'three',
      selections: [
        { id: 'NG:' + next + ':H', label: H, title: H + ' to score goal ' + next },
        { id: 'NG:' + next + ':N', label: 'No more goals', title: 'No more goals' },
        { id: 'NG:' + next + ':A', label: A, title: A + ' to score goal ' + next }
      ]
    });

    var lines = [total + 0.5, total + 1.5, total + 2.5];
    list.push({
      key: 'TG', name: 'Total goals', note: total + (total === 1 ? ' goal' : ' goals') + ' so far', layout: 'two',
      selections: lines.reduce(function (all, line) {
        return all.concat([
          { id: 'TG:' + line + ':O', label: 'Over ' + line, title: 'Over ' + line + ' goals' },
          { id: 'TG:' + line + ':U', label: 'Under ' + line, title: 'Under ' + line + ' goals' }
        ]);
      }, [])
    });

    var both = h > 0 && a > 0;
    list.push({
      key: 'BT', name: 'Both teams to score', layout: 'two',
      closed: both ? 'Both teams have scored. Settled as Yes.' : null,
      selections: [
        { id: 'BT:Y', label: 'Yes', title: 'Both teams to score: Yes' },
        { id: 'BT:N', label: 'No', title: 'Both teams to score: No' }
      ]
    });

    list.push({
      key: 'DN', name: 'Draw no bet', note: 'Stake back if it ends level', layout: 'two',
      selections: [
        { id: 'DN:H', label: H, title: H + ', draw no bet' },
        { id: 'DN:A', label: A, title: A + ', draw no bet' }
      ]
    });

    list.push({
      key: 'DC', name: 'Double chance', note: 'Two of the three results', layout: 'three',
      selections: [
        { id: 'DC:HD', label: H + ' or draw', title: H + ' or draw' },
        { id: 'DC:HA', label: H + ' or ' + A, title: H + ' or ' + A },
        { id: 'DC:DA', label: A + ' or draw', title: A + ' or draw' }
      ]
    });

    var likely = function (r, count) {
      return model.grid
        .filter(function (s) { return result(s) === r; })
        .sort(function (x, y) { return y.p - x.p; })
        .filter(function (s, i) { return i === 0 || (i < count && s.p > 0.0015); })
        .sort(function (x, y) { return (x.h + x.a) - (y.h + y.a) || y.h - x.h; })
        .map(function (s) {
          return { id: 'CS:' + s.h + '-' + s.a, label: s.h + '\u2013' + s.a, title: H + ' ' + s.h + '\u2013' + s.a + ' ' + A };
        });
    };
    list.push({
      key: 'CS', name: 'Correct score', note: H + ' goals shown first', layout: 'scores', startClosed: true,
      columns: [
        { name: H + ' win', selections: likely('H', 5) },
        { name: 'Draw', selections: likely('D', 5) },
        { name: A + ' win', selections: likely('A', 5) }
      ]
    });

    list.forEach(function (m) {
      if (m.columns) {
        m.selections = m.columns.reduce(function (t, c) { return t.concat(c.selections); }, []);
      }
      m.selections.forEach(function (s) { s.market = m.name; });
    });
    structure = list;
  }

  // Raise every chance to a power so the book adds up to its target. This puts
  // more of the margin on outsiders, as real books do.
  function withMargin(chances, target) {
    var lo = 0.3, hi = 1, i, k;
    var sum = function (power) { return chances.reduce(function (t, p) { return t + Math.pow(p, power); }, 0); };
    for (i = 0; i < 24; i++) { k = (lo + hi) / 2; if (sum(k) > target) { lo = k; } else { hi = k; } }
    return chances.map(function (p) { return clamp(Math.pow(p, k), 0.003, 0.996); });
  }

  function nearestRung(q) {
    var best = 0;
    for (var i = 1; i < LADDER.length; i++) {
      if (Math.abs(LADDER[i].q - q) < Math.abs(LADDER[best].q - q)) { best = i; }
    }
    return best;
  }

  function reprice(force) {
    var model = finalScores(), changes = [];
    structure.forEach(function (m) {
      if (m.closed) { return; }
      var books;
      if (m.key === 'TG') {
        books = [0, 2, 4].map(function (i) { return m.selections.slice(i, i + 2); });
      } else {
        books = [m.selections];
      }
      books.forEach(function (sels) {
        var raw = sels.map(function (s) { return chance(s.id, model); });
        var base = m.key === 'CS' ? raw.reduce(function (t, p) { return t + p; }, 0) : m.key === 'DC' ? 2 : 1;
        var margin = m.key === 'CS' ? 1.14 : 1.05;
        withMargin(raw, base * margin).forEach(function (q, i) {
          var id = sels[i].id, from = book[id], to = nearestRung(q);
          if (from === to) { return; }
          if (from !== undefined && !force) {
            // Ignore wobble around the midpoint, or prices flicker between two rungs.
            var gap = Math.abs(LADDER[to].q - LADDER[from].q);
            if (Math.abs(q - LADDER[from].q) < gap * 0.62 && Math.abs(to - from) === 1) { return; }
          }
          book[id] = to;
          if (from !== undefined) { changes.push({ id: id, direction: to > from ? 'up' : 'down' }); }
        });
      });
    });
    return changes;
  }

  /* ---------- reading ---------- */

  function find(id) {
    for (var i = 0; i < structure.length; i++) {
      for (var j = 0; j < structure[i].selections.length; j++) {
        if (structure[i].selections[j].id === id) { return { market: structure[i], selection: structure[i].selections[j] }; }
      }
    }
    return null;
  }

  function status(id) {
    var hit = find(id);
    if (state.phase === 'FT' || outcome(id) !== 'open') { return 'closed'; }
    if (state.suspended) { return 'suspended'; }
    if (!hit || hit.market.closed) { return 'closed'; }
    return lockedMarkets[hit.market.key] ? 'suspended' : 'open';
  }

  function price(id) {
    var r = LADDER[book[id]];
    return r ? { n: r.n, d: r.d } : null;
  }

  // While a goal is under review the score on screen has moved but nothing is settled yet.
  var reviewing = false;
  function outcome(id) {
    var part = id.split(':'), done = state.phase === 'FT';
    var h = state.score.H, a = state.score.A, goals = state.goals;
    if (reviewing) {
      goals = goals.slice(0, -1);
      h = goals.filter(function (g) { return g.team === 'H'; }).length;
      a = goals.length - h;
    }
    var s = { h: h, a: a }, won = function (test) { return test ? 'won' : 'lost'; };
    switch (part[0]) {
      case 'MR': return done ? won(result(s) === part[1]) : 'open';
      case 'DC': return done ? won(part[1].indexOf(result(s)) > -1) : 'open';
      case 'DN': return done ? (result(s) === 'D' ? 'void' : won(result(s) === part[1])) : 'open';
      case 'TG': return h + a > +part[1] ? won(part[2] === 'O') : done ? won(part[2] === 'U') : 'open';
      case 'BT': return h > 0 && a > 0 ? won(part[1] === 'Y') : done ? won(part[1] === 'N') : 'open';
      case 'NG': {
        var g = goals[+part[1] - 1];
        return g ? won(g.team === part[2]) : done ? won(part[2] === 'N') : 'open';
      }
      case 'CS': {
        var want = part[1].split('-');
        if (h > +want[0] || a > +want[1]) { return 'lost'; }
        return done ? won(h === +want[0] && a === +want[1]) : 'open';
      }
    }
    return 'open';
  }

  /* ---------- bet acceptance ---------- */

  function place(bet) {
    return new Promise(function (resolve) {
      var stopped = false;
      var watch = setInterval(function () { if (status(bet.id) !== 'open') { stopped = true; } }, 100);
      setTimeout(function () {
        clearInterval(watch);
        var st = status(bet.id), now = price(bet.id);
        if (st === 'closed') { return resolve({ ok: false, reason: 'closed' }); }
        if (stopped || st === 'suspended') { return resolve({ ok: false, reason: 'suspended' }); }
        var was = bet.price.n / bet.price.d, is = now.n / now.d;
        if (is !== was && !(bet.policy === 'any' || (bet.policy === 'better' && is > was))) {
          return resolve({ ok: false, reason: 'price', price: now });
        }
        resolve({ ok: true, price: now, ref: 'TL' + Math.random().toString(36).slice(2, 8).toUpperCase() });
      }, BET_DELAY_MS);
    });
  }

  /* ---------- match events ---------- */

  function say(text) {
    state.latest = { minute: minuteLabel(), text: text };
    emit('match', { announce: text });
  }

  function lockMarkets(keys, seconds) {
    keys.forEach(function (k) { lockedMarkets[k] = state.clock + seconds; });
    emit('prices', []);
  }

  function push(team, amount) { pressure = clamp(pressure + (team === 'H' ? amount : -amount), -1, 1); }

  function corner(team) {
    state.stats.corners[team === 'H' ? 0 : 1]++;
    push(team, 0.3);
    say(TEAMS[team].name + ' corner');
    lockMarkets(['NG'], 5);
  }

  function shot(team) {
    state.stats.onTarget[team === 'H' ? 0 : 1]++;
    push(team, 0.35);
    say(TEAMS[team].name + ' shot on target, saved');
  }

  function yellow(team) {
    state.stats.yellows[team === 'H' ? 0 : 1]++;
    say('Yellow card, ' + TEAMS[team].name);
  }

  function goal(team) {
    if (state.suspended) { return; }
    var name = TEAMS[team].name;
    state.suspended = 'Possible goal, ' + name;
    say('Possible goal, ' + name);
    emit('prices', []);

    schedule(5, function () {
      reviewing = true;
      state.score[team]++;
      state.goals.push({ team: team, player: pick(TEAMS[team].scorers), minute: minuteLabel() });
      state.stats.onTarget[team === 'H' ? 0 : 1]++;
      state.suspended = 'Goal, ' + name + '. VAR check';
      push(team, 0.5);
      emit('match', { announce: 'Goal, ' + name + '. VAR is checking it.', goal: team });
    });

    schedule(13, function () {
      reviewing = false;
      state.suspended = 'Goal stands. New odds coming';
      say('Goal stands. ' + TEAMS.H.name + ' ' + state.score.H + ', ' + TEAMS.A.name + ' ' + state.score.A);
      emit('settle');
      emit('prices', []);
    });

    schedule(17, function () {
      state.suspended = null;
      pressure *= 0.3;
      buildStructure();
      reprice(true);
      emit('structure');
      emit('match', {});
    });
  }

  function fullTime() {
    state.phase = 'FT';
    state.clock = FULL_TIME;
    state.suspended = null;
    say('Full time. ' + TEAMS.H.name + ' ' + state.score.H + ', ' + TEAMS.A.name + ' ' + state.score.A);
    emit('settle');
    emit('structure');
  }

  /* ---------- clock ---------- */

  var queue = [];
  function schedule(seconds, fn) { queue.push({ at: state.clock + seconds, fn: fn }); }

  // The first minute is scripted so every state turns up quickly. After that, play is random.
  schedule(7, function () { push('A', 0.25); say('Everton pushing forward'); });
  schedule(15, function () { corner('A'); });
  schedule(27, function () { shot('A'); });
  schedule(39, function () { push('H', 0.4); say('Leeds break, cleared for a throw-in'); });
  schedule(52, function () { yellow('H'); });
  schedule(66, function () { goal('A'); });
  var randomFrom = START_CLOCK + 100;

  var nextTick = START_CLOCK + 2, nextIncident = randomFrom, last = performance.now();
  var minuteTotal = 0, minuteCount = 0;

  function step() {
    var now = performance.now(), dt = Math.min(5, (now - last) / 1000) * speed;
    last = now;
    if (state.phase === 'FT') { return; }

    var before = minuteLabel(), minuteBefore = minuteNumber();
    state.clock += dt;

    queue.filter(function (q) { return q.at <= state.clock; }).forEach(function (q) {
      queue.splice(queue.indexOf(q), 1);
      q.fn();
    });

    Object.keys(lockedMarkets).forEach(function (k) {
      if (lockedMarkets[k] <= state.clock) { delete lockedMarkets[k]; emit('prices', []); }
    });

    if (minuteNumber() !== minuteBefore) {
      state.momentum[minuteBefore - 1] = minuteCount ? minuteTotal / minuteCount : pressure;
      minuteTotal = minuteCount = 0;
    }
    if (before !== minuteLabel()) { emit('match', {}); }

    if (state.clock >= nextTick) {
      nextTick = state.clock + rand(1.6, 3.4);
      pressure = clamp(pressure * 0.94 + rand(-0.17, 0.17), -1, 1);
      minuteTotal += pressure; minuteCount++;
      state.momentum[minuteNumber() - 1] = clamp(minuteTotal / minuteCount * 1.4, -1, 1);
      if (Math.random() < 0.12) {
        var swing = pressure > 0 ? 1 : -1;
        state.stats.possession[0] = clamp(state.stats.possession[0] + swing, 35, 65);
        state.stats.possession[1] = 100 - state.stats.possession[0];
      }
      if (!state.suspended) { emit('prices', reprice(false)); }
      emit('match', {});
    }

    if (state.clock >= nextIncident) {
      nextIncident = state.clock + rand(16, 34);
      if (!state.suspended && state.clock < FULL_TIME - 25) {
        var team = Math.random() < 0.5 + pressure * 0.35 ? 'H' : 'A', r = Math.random();
        if (r < 0.02) { goal(team); }
        else if (r < 0.13) { corner(team); }
        else if (r < 0.23) { shot(team); }
        else if (r < 0.27) { yellow(team); }
        else {
          push(team, 0.2);
          say(TEAMS[team].name + pick([' free kick in a crossing position', ' keeping the ball in midfield',
            ' throw-in deep in the other half', ' pushing forward', ' caught offside']));
        }
      }
    }

    if (state.clock >= FULL_TIME && !state.suspended) { fullTime(); }
  }

  /* ---------- start ---------- */

  buildStructure();
  reprice(true);
  // Run a few ticks before first paint so the board opens mid-flow.
  var before = Object.assign({}, book);
  for (var t = 0; t < 4; t++) {
    pressure = clamp(pressure + rand(-0.14, 0.14), -1, 1);
    reprice(false);
  }
  var opening = Object.keys(book)
    .filter(function (id) { return book[id] !== before[id]; })
    .map(function (id) { return { id: id, direction: book[id] > before[id] ? 'up' : 'down' }; });
  state.momentum[minuteNumber() - 1] = pressure;

  window.TouchlineFeed = {
    teams: TEAMS,
    state: state,
    opening: opening,
    betDelayMs: BET_DELAY_MS,
    fullTimeMinute: FULL_TIME / 60,
    on: on,
    start: function () { last = performance.now(); setInterval(step, 200); },
    markets: function () { return structure; },
    find: find,
    price: price,
    status: status,
    outcome: outcome,
    place: place,
    minuteLabel: minuteLabel,
    minuteNumber: minuteNumber
  };
})();
