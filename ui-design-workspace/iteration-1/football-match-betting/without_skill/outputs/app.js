/* Match page behaviour: scoreboard, market board, bet slip. All data comes from feed.js. */
(function () {
  'use strict';

  var feed = window.TouchlineFeed;
  var $ = function (id) { return document.getElementById(id); };
  var desktop = window.matchMedia('(min-width: 1000px)');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  var MIN_STAKE = 10;                              // pence
  var session = { started: Date.now() - 14 * 60000, staked: 0, returned: 0 };
  var balance = 4250;                              // pence
  var format = load('tl-format', 'frac');

  var picks = new Map();                           // selection id -> pick
  var bets = [];                                   // placed bets, newest first
  var phase = 'edit';                              // edit | placing | receipt
  var policy = load('tl-policy', 'better');
  var sheetOpen = false;

  /* ---------- helpers ---------- */

  function load(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* private mode */ } }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) { node.className = cls; }
    if (text !== undefined) { node.textContent = text; }
    return node;
  }
  function icon(name) {
    var t = document.createElement('template');
    t.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
    return t.content.firstChild;
  }
  function pounds(p) { return '£' + (p / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function odds(p) {
    if (!p) { return ''; }
    if (format === 'dec') { return (1 + p.n / p.d).toFixed(2); }
    return p.n === p.d ? 'Evens' : p.n + '/' + p.d;
  }
  // Skip the market name where the pick already says it.
  function marketLine(p) { return p.title.toLowerCase().indexOf(p.market.toLowerCase()) > -1 ? '' : p.market; }
  function same(a, b) { return a && b && a.n * b.d === b.n * a.d; }
  function better(a, b) { return a.n / a.d > b.n / b.d; }
  function returns(stake, p) { return Math.floor(stake + stake * p.n / p.d + 1e-6); }
  function setText(node, text) { if (node.textContent !== text) { node.textContent = text; } }
  function announce(text) { $('live').textContent = text; }

  var toastTimer;
  function toast(text) {
    var t = $('toast');
    t.textContent = text;
    if (t.showPopover) { if (t.matches(':popover-open')) { t.hidePopover(); } t.showPopover(); }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (t.hidePopover) { t.hidePopover(); } }, 4500);
  }

  /* ---------- scoreboard ---------- */

  function drawMatch() {
    var s = feed.state;
    var h = $('score-h'), a = $('score-a');
    setText(h, String(s.score.H));
    setText(a, String(s.score.A));
    setText($('clock'), s.phase === 'FT' ? 'Full time' : feed.minuteLabel() + "'");
    setText($('latest-min'), s.phase === 'FT' ? 'FT' : s.latest.minute + "'");
    setText($('latest-text'), s.latest.text);

    $('halt').hidden = !s.suspended;
    if (s.suspended) { setText($('halt-text'), 'Odds paused. ' + s.suspended); }

    ['H', 'A'].forEach(function (team) {
      setText($(team === 'H' ? 'scorers-h' : 'scorers-a'), s.goals
        .filter(function (g) { return g.team === team; })
        .map(function (g) { return g.player + ' ' + g.minute + "'"; }).join(', '));
    });

    var rows = [
      ['Possession', s.stats.possession.map(function (v) { return v + '%'; })],
      ['On target', s.stats.onTarget], ['Corners', s.stats.corners], ['Yellows', s.stats.yellows]
    ];
    var dl = $('stats');
    if (!dl.children.length) {
      rows.forEach(function (r) {
        var d = el('div');
        d.append(el('dt', '', r[0]), el('dd'));
        dl.append(d);
      });
    }
    rows.forEach(function (r, i) { setText(dl.children[i].lastChild, r[1].join(' – ')); });
    drawTimeline();
  }

  // The touchline: one bar a minute, Leeds pressure above the line, Everton below.
  function drawTimeline() {
    var box = $('timeline'), w = box.clientWidth, H = box.clientHeight;
    if (!w) { return; }
    var s = feed.state, slots = 90, gap = 8;
    var unit = (w - gap) / slots, mid = H / 2, reach = mid - 5;
    var x = function (minute) { return (minute - 1) * unit + (minute > 45 ? gap : 0); };
    var now = feed.minuteNumber();
    var svg = '', i, v, len;

    for (i = 0; i < s.momentum.length && i < slots; i++) {
      v = s.momentum[i] || 0;
      len = Math.max(1.5, Math.abs(v) * reach);
      svg += '<rect x="' + x(i + 1).toFixed(2) + '" width="' + Math.max(1.5, unit - 1.2).toFixed(2) + '" height="' + len.toFixed(1) +
        '" y="' + (v >= 0 ? mid - 2.5 - len : mid + 2.5).toFixed(1) + '" fill="var(' + (v >= 0 ? '--leeds' : '--everton') + ')"/>';
    }
    var end = x(now) + unit, half = 45 * unit;
    svg += '<path d="M0 ' + mid + 'H' + half + 'M' + (half + gap) + ' ' + mid + 'H' + w + '" stroke="var(--board-line)" stroke-width="3"/>' +
      '<path d="M0 ' + mid + 'H' + half + 'M' + (half + gap) + ' ' + mid + 'H' + end + '" stroke="var(--chalk)" stroke-width="3"/>' +
      '<path d="M' + end + ' ' + (mid - 9) + 'V' + (mid + 9) + '" stroke="var(--chalk)" stroke-width="3" stroke-linecap="round"/>';
    s.goals.forEach(function (g) {
      var cx = x(Math.min(90, parseInt(g.minute, 10))) + unit / 2;
      svg += '<circle cx="' + cx + '" cy="' + mid + '" r="7" fill="var(--board)" stroke="var(' + (g.team === 'H' ? '--leeds' : '--everton') + ')" stroke-width="2"/>' +
        '<circle cx="' + cx + '" cy="' + mid + '" r="3.2" fill="var(--chalk)"/>';
    });
    var recent = s.momentum.slice(-5).reduce(function (t, m) { return t + m; }, 0);
    box.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + H + '" role="img" aria-label="Pressure by minute. ' +
      (recent >= 0 ? feed.teams.H.name : feed.teams.A.name) + ' have had more of the last five minutes.">' + svg + '</svg>';
  }

  /* ---------- market board ---------- */

  var collapsed = {};
  var cells = {};      // selection id -> { button, price }

  function drawMarkets() {
    var grid = $('market-grid');
    var focusId = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.sel : null;
    grid.textContent = '';
    cells = {};

    if (feed.state.phase === 'FT') {
      var over = el('section', 'market over'), sc = feed.state.score;
      over.append(el('h3', '', 'Betting has closed'), el('p', '', 'It finished ' + feed.teams.H.name + ' ' + sc.H + ', ' + feed.teams.A.name + ' ' +
        sc.A + '. ' + (bets.length ? 'Your bets are settled and listed in My bets.' : 'You had no bets on this match.')));
      grid.append(over);
      return;
    }

    feed.markets().forEach(function (m) {
      if (!(m.key in collapsed)) { collapsed[m.key] = !!m.startClosed && !desktop.matches; }
      var sec = el('section', 'market');
      sec.dataset.key = m.key;

      if (m.closed) {
        var head = el('div', 'market-toggle');
        head.append(el('b', '', m.name));
        var h3c = el('h3'); h3c.append(head);
        sec.append(h3c, el('p', 'market-closed', m.closed));
        grid.append(sec);
        return;
      }

      var toggle = el('button', 'market-toggle');
      toggle.type = 'button';
      toggle.append(el('b', '', m.name));
      if (m.note) { toggle.append(el('span', '', m.note)); }
      toggle.append(icon('chev'));
      toggle.setAttribute('aria-expanded', String(!collapsed[m.key]));
      toggle.setAttribute('aria-controls', 'm-' + m.key);
      var h3 = el('h3'); h3.append(toggle);

      var body = el('div', 'market-body');
      body.id = 'm-' + m.key;
      body.hidden = collapsed[m.key];
      toggle.addEventListener('click', function () {
        collapsed[m.key] = !collapsed[m.key];
        body.hidden = collapsed[m.key];
        toggle.setAttribute('aria-expanded', String(!collapsed[m.key]));
      });

      if (m.columns) {
        var cols = el('div', 'score-cols');
        m.columns.forEach(function (c) {
          var col = el('div');
          col.append(el('h4', '', c.name), group('cells', c.selections));
          cols.append(col);
        });
        body.append(cols);
      } else {
        body.append(group('cells ' + m.layout, m.selections));
      }
      sec.append(h3, body);
      grid.append(sec);
    });

    drawPrices([]);
    if (focusId && cells[focusId]) { cells[focusId].button.focus({ preventScroll: true }); }
  }

  function group(cls, selections) {
    var box = el('div', cls);
    selections.forEach(function (s) {
      var b = el('button', 'odd');
      b.type = 'button';
      b.dataset.sel = s.id;
      var price = el('span', 'odd-price');
      b.append(el('span', 'odd-name', s.label), price);
      b.addEventListener('click', function () { togglePick(s.id); });
      cells[s.id] = { button: b, price: price, title: s.title, shown: null, timer: 0 };
      box.append(b);
    });
    return box;
  }

  function drawPrices(changes) {
    var moved = {};
    (changes || []).forEach(function (c) { moved[c.id] = c.direction; });

    Object.keys(cells).forEach(function (id) {
      var c = cells[id], st = feed.status(id), open = st === 'open';
      var text = open ? odds(feed.price(id)) : st;
      if (c.shown !== text) {
        c.shown = text;
        c.price.textContent = '';
        if (open) { c.price.textContent = text; }
        else { c.price.append(icon('lock')); delete c.price.dataset.move; }
        c.button.setAttribute('aria-label', c.title + ', ' + (open ? text : st === 'closed' ? 'closed' : 'paused'));
      }
      // A fading tint must not sit on top of the picked or paused colour.
      if ((!open || picks.has(id)) && c.flash) { c.flash.cancel(); c.flash = null; }
      c.button.setAttribute('aria-disabled', String(!open));
      c.button.setAttribute('aria-pressed', String(picks.has(id)));
      if (open && moved[id]) { flagMove(c, moved[id]); }
    });
  }

  function flagMove(c, direction) {
    c.price.dataset.move = direction;
    clearTimeout(c.timer);
    c.timer = setTimeout(function () { delete c.price.dataset.move; }, 5000);
    if (!reduced.matches && c.button.animate && c.button.getAttribute('aria-pressed') !== 'true') {
      var css = getComputedStyle(document.documentElement);
      c.flash = c.button.animate(
        [{ backgroundColor: css.getPropertyValue('--' + direction + '-tint').trim() }, { backgroundColor: css.getPropertyValue('--cell').trim() }],
        { duration: 1400, easing: 'ease-in' });
    }
  }

  /* ---------- picks ---------- */

  function togglePick(id) {
    if (phase === 'placing') { toast('Wait a moment, your bet is being placed.'); return; }
    if (picks.has(id)) { removePick(id); return; }
    if (feed.status(id) !== 'open') { return; }
    if (phase === 'receipt') { clearReceipt(); }
    var hit = feed.find(id);
    var pick = {
      id: id, title: hit.selection.title, market: hit.selection.market,
      price: feed.price(id), pending: false, raw: '', note: '', noteUntil: 0
    };
    buildPick(pick);
    picks.set(id, pick);
    $('picks').append(pick.node);
    selectTab('slip');
    refresh();
  }

  function removePick(id) {
    var pick = picks.get(id);
    if (!pick || phase === 'placing') { return; }
    var next = pick.node.nextElementSibling || pick.node.previousElementSibling;
    var hadFocus = pick.node.contains(document.activeElement);
    pick.node.remove();
    picks.delete(id);
    if (hadFocus) { (next ? next.querySelector('.pick-remove') : $('tab-slip')).focus(); }
    refresh();
    if (!picks.size && sheetOpen && phase === 'edit') { closeSheet(); }
  }

  function buildPick(p) {
    var li = el('li', 'pick');
    var top = el('div', 'pick-top');
    var words = el('div');
    words.append(el('p', 'pick-name', p.title), el('p', 'pick-market', marketLine(p)));
    p.priceNode = el('p', 'pick-price odd-price');
    var remove = el('button', 'icon-btn pick-remove');
    remove.type = 'button';
    remove.setAttribute('aria-label', 'Remove ' + p.title);
    remove.append(icon('close'));
    remove.addEventListener('click', function () { removePick(p.id); });
    top.append(words, p.priceNode, remove);

    p.noteNode = el('p', 'pick-note');
    p.noteNode.setAttribute('role', 'status');

    var row = el('div', 'pick-stake');
    var money = el('label', 'money');
    money.append(el('b', 'vh', 'Stake on ' + p.title), el('span', '', '£'));
    p.input = el('input');
    p.input.inputMode = 'decimal';
    p.input.autocomplete = 'off';
    p.input.placeholder = 'Stake';
    p.input.maxLength = 8;
    p.input.addEventListener('input', function () { p.raw = p.input.value; stakeChanged(p); });
    p.input.addEventListener('blur', function () {
      var v = stakeOf(p);
      if (v > 0) { p.input.value = p.raw = (v / 100).toFixed(2); }
    });
    p.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { p.input.blur(); $('cta').focus(); } });
    money.append(p.input);
    row.append(money);
    p.chips = [2, 5, 10].map(function (amount) {
      var chip = el('button', 'chip', '£' + amount);
      chip.type = 'button';
      chip.setAttribute('aria-label', 'Set stake to £' + amount);
      chip.addEventListener('click', function () {
        if (phase === 'placing') { return; }
        p.input.value = p.raw = amount.toFixed(2);
        stakeChanged(p);
      });
      row.append(chip);
      return chip;
    });

    p.errorNode = el('p', 'pick-error');
    p.returnsNode = el('p', 'pick-returns');
    li.append(top, p.noteNode, row, p.errorNode, p.returnsNode);
    p.node = li;
  }

  function stakeChanged(p) {
    // The price in front of them when they set the stake is the one they've agreed to.
    if (feed.status(p.id) === 'open' && !p.pending) { p.price = feed.price(p.id); }
    refresh();
  }

  function stakeOf(p) {
    var raw = p.raw.replace(/[£,\s]/g, '');
    if (!raw) { return 0; }
    if (!/^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(raw)) { return -1; }
    return Math.round(parseFloat(raw) * 100);
  }

  // Bring every pick into line with the live price, following the customer's setting.
  function syncPicks() {
    if (phase === 'placing') { return; }
    picks.forEach(function (p) {
      p.state = feed.status(p.id);
      if (p.state !== 'open') { return; }
      var live = feed.price(p.id);
      if (same(live, p.price)) {
        if (p.pending) { p.pending = false; p.note = ''; }
        return;
      }
      var up = better(live, p.price);
      var follow = !(stakeOf(p) > 0) || policy === 'any' || (policy === 'better' && up);
      if (follow) {
        p.note = stakeOf(p) > 0 ? 'Odds went ' + (up ? 'up' : 'down') + ' from ' + odds(p.price) + ' to ' + odds(live) + '.' : '';
        p.noteUntil = Date.now() + 8000;
        p.pending = false;
        p.move = up ? 'up' : 'down';
        p.price = live;
      } else {
        p.pending = true;
        p.move = up ? 'up' : 'down';
        p.note = 'Odds changed from ' + odds(p.price) + ' to ' + odds(live) + '.';
      }
    });
  }

  /* ---------- slip drawing ---------- */

  var cta = { mode: 'stake', label: '', armedAt: 0 };

  function staked() {
    return Array.from(picks.values()).filter(function (p) { return p.state !== 'closed' && stakeOf(p) > 0; });
  }
  function totalStake(list) { return list.reduce(function (t, p) { return t + stakeOf(p); }, 0); }

  function decideCta() {
    var list = staked(), live = Array.from(picks.values()).filter(function (p) { return p.state !== 'closed'; });
    var total = totalStake(list);
    $('foot-error').textContent = '';
    if (phase === 'placing') { return { mode: 'placing', label: 'Placing your bet. About 5 seconds' }; }
    if (!live.length) { return { mode: 'off', label: 'Nothing left to bet on' }; }
    if (live.some(function (p) { return p.bad; })) { return { mode: 'off', label: 'Check your stake' }; }
    if (!list.length) { return { mode: 'stake', label: 'Enter a stake' }; }
    if (total > balance) {
      $('foot-error').textContent = 'Your balance is ' + pounds(balance) + '. Lower your stake to place this.';
      return { mode: 'off', label: 'Not enough balance' };
    }
    if (list.some(function (p) { return p.state === 'suspended'; })) { return { mode: 'off', label: 'Odds paused. Wait for new odds' }; }
    if (list.some(function (p) { return p.pending; })) { return { mode: 'accept', label: 'Accept new odds' }; }
    return { mode: 'place', label: 'Place ' + (list.length > 1 ? list.length + ' bets' : 'bet') + ', ' + pounds(total) };
  }

  function drawSlip() {
    var list = Array.from(picks.values()), many = list.length > 1;

    list.forEach(function (p) {
      var stake = stakeOf(p);
      p.state = feed.status(p.id);
      p.bad = stake < 0 || (stake > 0 && stake < MIN_STAKE);
      var dead = p.state === 'closed', paused = p.state === 'suspended';
      p.node.classList.toggle('dead', dead);

      var text = dead ? 'Closed' : paused ? 'Paused' : odds(feed.price(p.id));
      if (p.shown !== text) {
        p.shown = text;
        p.priceNode.textContent = '';
        if (paused) { p.priceNode.append(icon('lock'), el('span', 'vh', 'Paused')); } else { p.priceNode.textContent = text; }
      }
      if (p.move && !paused && !dead) { p.priceNode.dataset.move = p.move; } else { delete p.priceNode.dataset.move; }

      if (dead) { p.note = 'This has already been decided, so you can\'t bet on it now.'; }
      else if (!p.pending && p.noteUntil && Date.now() > p.noteUntil) { p.note = ''; p.move = null; p.noteUntil = 0; }
      setText(p.noteNode, p.note);
      p.noteNode.hidden = !p.note;

      setText(p.errorNode, stake < 0 ? 'Enter an amount in pounds, like 5 or 2.50.' : p.bad ? 'The smallest stake is 10p.' : '');
      p.errorNode.hidden = !p.bad;
      p.input.setAttribute('aria-invalid', String(p.bad));
      p.input.disabled = phase === 'placing';
      p.returnsNode.hidden = !many || !(stake > 0) || p.bad;
      if (!p.returnsNode.hidden) {
        p.returnsNode.innerHTML = 'Returns <b>' + pounds(returns(stake, feed.price(p.id))) + '</b> if it wins';
      }
    });

    var receipt = phase === 'receipt';
    $('slip-empty').hidden = list.length > 0 || receipt;
    $('singles-note').hidden = !many;
    $('policy-row').hidden = !list.length;
    $('policy').disabled = phase === 'placing';
    $('slip-foot').hidden = !list.length;

    var ready = staked(), total = totalStake(ready);
    setText($('total-stake'), pounds(total));
    $('total-return-row').hidden = many;
    setText($('total-return'), pounds(ready.length === 1 && !ready[0].bad ? returns(total, feed.price(ready[0].id)) : 0));

    var next = decideCta(), button = $('cta');
    if (next.mode !== cta.mode) {
      // If the button turns into "Place bet" under a moving thumb, don't let that tap spend money.
      if (next.mode === 'place' && cta.mode !== 'stake') { cta.armedAt = Date.now() + 700; }
      button.dataset.mode = next.mode;
      if (next.mode === 'accept') { announce('Odds have changed. Accept the new odds to carry on.'); }
    }
    cta.mode = next.mode;
    setText($('cta-label'), next.label);
    button.setAttribute('aria-disabled', String(next.mode === 'off' || next.mode === 'placing' || next.mode === 'stake'));

    setText($('count-slip'), list.length ? '(' + list.length + ')' : '');
    var openBets = bets.filter(function (b) { return b.state === 'open'; }).length;
    setText($('count-open'), openBets ? '(' + openBets + ')' : '');
    drawBar(list, openBets);
  }

  function drawBar(list, openBets) {
    var bar = $('slip-bar');
    var show = list.length > 0 || openBets > 0;
    bar.hidden = !show;
    if (!show) { return; }
    bar.classList.toggle('quiet', !list.length);
    if (list.length) {
      setText($('bar-count'), String(list.length));
      setText($('bar-title'), list.length === 1 ? list[0].title : list.length + ' picks');
      var st = list[0].state, line = marketLine(list[0]);
      setText($('bar-sub'), list.length > 1 ? 'Separate bets' : (line ? line + ', ' : '') +
        (st === 'open' ? odds(feed.price(list[0].id)) : st === 'closed' ? 'closed' : 'odds paused'));
      $('bar-go').firstChild.nodeValue = 'Open slip';
    } else {
      setText($('bar-count'), String(openBets));
      setText($('bar-title'), openBets === 1 ? 'Bet running' : 'Bets running');
      setText($('bar-sub'), openBets === 1 ? bets.filter(function (b) { return b.state === 'open'; })[0].title : 'On this match');
      $('bar-go').firstChild.nodeValue = 'View';
    }
  }

  function refresh() {
    syncPicks();
    drawPrices([]);
    drawSlip();
  }

  /* ---------- placing ---------- */

  $('cta').addEventListener('click', function () {
    if (cta.mode === 'stake') {
      var first = Array.from(picks.values()).filter(function (p) { return p.state !== 'closed'; })[0];
      if (first) { first.input.focus(); }
      return;
    }
    if (cta.mode === 'accept') {
      picks.forEach(function (p) {
        if (p.pending && feed.status(p.id) === 'open') { p.price = feed.price(p.id); p.pending = false; p.note = ''; p.move = null; }
      });
      refresh();
      return;
    }
    if (cta.mode === 'place' && Date.now() > cta.armedAt) { placeBets(); }
  });

  function placeBets() {
    syncPicks();
    var next = decideCta();
    if (next.mode !== 'place') { drawSlip(); return; }

    var list = staked();
    phase = 'placing';
    if (document.activeElement && document.activeElement.blur && document.activeElement.tagName === 'INPUT') { document.activeElement.blur(); }
    drawSlip();
    announce('Placing your bet. This takes about 5 seconds.');
    var bar = $('cta-bar').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: feed.betDelayMs, fill: 'forwards' });

    Promise.all(list.map(function (p) {
      return feed.place({ id: p.id, price: p.price, policy: policy });
    })).then(function (results) {
      bar.cancel();
      var placed = [], failed = 0;
      results.forEach(function (r, i) {
        var p = list[i];
        if (r.ok) {
          var stake = stakeOf(p);
          var bet = { id: p.id, title: p.title, market: p.market, stake: stake, price: r.price, asked: p.price, ref: r.ref, minute: feed.minuteLabel(), state: 'open' };
          placed.push(bet);
          bets.unshift(bet);
          balance -= stake;
          session.staked += stake;
          p.node.remove();
          picks.delete(p.id);
          return;
        }
        failed++;
        p.noteUntil = 0;
        if (r.reason === 'price') {
          p.pending = true;
          p.move = better(r.price, p.price) ? 'up' : 'down';
          p.note = 'Not placed. Odds moved from ' + odds(p.price) + ' to ' + odds(r.price) + '. No money was taken.';
        } else {
          p.note = 'Not placed. Odds were paused before your bet went through. No money was taken.';
          p.noteUntil = Date.now() + 20000;
        }
      });
      phase = placed.length ? 'receipt' : 'edit';
      setText($('balance'), pounds(balance));
      if (placed.length) { drawReceipt(placed, failed); }
      announce(placed.length ? (placed.length > 1 ? placed.length + ' bets placed.' : 'Bet placed.') : 'Bet not placed. No money was taken.');
      settle();
      drawBets();
      if (!placed.length) { drawPrices([]); drawSlip(); } else { refresh(); }
      $('slip-body').scrollTop = 0;
    });
  }

  function drawReceipt(placed, failed) {
    var box = $('receipt'), wrap = el('div', 'receipt');
    var h = el('h3', '', '');
    h.tabIndex = -1;
    h.append(icon('tick'), placed.length > 1 ? placed.length + ' bets placed' : 'Bet placed');
    wrap.append(h);
    var ul = el('ul');
    placed.forEach(function (b) { ul.append(betRow(b, true)); });
    wrap.append(ul);
    if (failed) { wrap.append(el('p', 'pick-note', failed === 1 ? 'One bet wasn\'t placed. It\'s still in your slip below.' : failed + ' bets weren\'t placed. They\'re still in your slip below.')); }
    var done = el('button', 'btn', 'Done');
    done.type = 'button';
    done.addEventListener('click', function () {
      clearReceipt();
      drawSlip();
      if (!picks.size) { closeSheet(); }
    });
    wrap.append(done);
    box.textContent = '';
    box.append(wrap);
    if (sheetOpen || desktop.matches) { h.focus({ preventScroll: true }); }
  }

  function clearReceipt() {
    $('receipt').textContent = '';
    phase = 'edit';
  }

  /* ---------- my bets ---------- */

  function betRow(b, receipt) {
    var li = el('li', 'bet');
    var top = el('div', 'bet-top');
    top.append(el('span', '', b.title), el('span', '', odds(b.price)));
    li.append(top, el('p', 'bet-meta', [marketLine(b), receipt ? 'Placed ' + b.minute + "'" : '', 'Ref ' + b.ref].filter(Boolean).join('. ')));
    if (receipt && !same(b.price, b.asked)) {
      li.append(el('p', 'bet-meta', 'Odds moved from ' + odds(b.asked) + ' to ' + odds(b.price) + ' as it was placed.'));
    }
    var money = el('p', 'bet-money');
    var left = el('span');
    left.append('Stake ', el('b', '', pounds(b.stake)));
    var right = el('span', 'bet-state ' + b.state);
    var back = pounds(returns(b.stake, b.price));
    right.textContent = b.state === 'open' ? 'Returns ' + back + ' if it wins'
      : b.state === 'won' ? 'Won, ' + back + ' returned'
        : b.state === 'void' ? 'Stake returned' : 'Lost';
    money.append(left, right);
    li.append(money);
    return li;
  }

  function drawBets() {
    var ul = $('bets');
    ul.textContent = '';
    bets.forEach(function (b) { ul.append(betRow(b, false)); });
    $('open-empty').hidden = bets.length > 0;
  }

  function settle() {
    var news = [];
    bets.forEach(function (b) {
      if (b.state !== 'open') { return; }
      var out = feed.outcome(b.id);
      if (out === 'open') { return; }
      b.state = out;
      var back = out === 'won' ? returns(b.stake, b.price) : out === 'void' ? b.stake : 0;
      balance += back;
      session.returned += back;
      news.push(b.title + ': ' + (out === 'won' ? 'won, ' + pounds(back) + ' returned' : out === 'void' ? 'stake returned' : 'lost'));
    });
    if (!news.length) { return; }
    setText($('balance'), pounds(balance));
    drawBets();
    toast(news.length === 1 ? news[0] + '.' : news.length + ' bets settled. See My bets.');
  }

  /* ---------- sheet and tabs ---------- */

  function openSheet() {
    if (desktop.matches) { return; }
    sheetOpen = true;
    $('slip').classList.add('on');
    $('scrim').classList.add('on');
    $('slip').setAttribute('role', 'dialog');
    $('slip').setAttribute('aria-modal', 'true');
    $('page').querySelectorAll('.top, .scorebar, .matchdata, main, .foot').forEach(function (n) { n.inert = true; });
    $('slip-bar').inert = true;
    document.documentElement.style.overflow = 'hidden';
    $('slip-close').focus({ preventScroll: true });
  }

  function closeSheet() {
    if (!sheetOpen) { return; }
    sheetOpen = false;
    if (phase === 'receipt') { clearReceipt(); drawSlip(); }
    $('slip').classList.remove('on');
    $('scrim').classList.remove('on');
    $('slip').removeAttribute('role');
    $('slip').removeAttribute('aria-modal');
    document.querySelectorAll('[inert]').forEach(function (n) { n.inert = false; });
    document.documentElement.style.overflow = '';
    if (!$('slip-bar').hidden) { $('slip-bar').focus({ preventScroll: true }); }
  }

  function selectTab(name) {
    ['slip', 'open'].forEach(function (t) {
      var on = t === name;
      $('tab-' + t).setAttribute('aria-selected', String(on));
      $('tab-' + t).tabIndex = on ? 0 : -1;
      $('panel-' + t).hidden = !on;
    });
  }

  // On desktop the slip starts below the scoreboard, so keep its button on screen at any scroll position.
  function fitSlip() {
    if (!desktop.matches) { return; }
    var top = document.querySelector('.layout').getBoundingClientRect().top + 16;
    $('slip').style.setProperty('--slip-max', Math.max(360, window.innerHeight - Math.max(92, top) - 16) + 'px');
  }
  window.addEventListener('scroll', fitSlip, { passive: true });
  window.addEventListener('resize', fitSlip);

  $('slip-bar').addEventListener('click', function () { selectTab(picks.size ? 'slip' : 'open'); openSheet(); });
  $('slip-close').addEventListener('click', closeSheet);
  $('scrim').addEventListener('click', closeSheet);
  $('tab-slip').addEventListener('click', function () { selectTab('slip'); });
  $('tab-open').addEventListener('click', function () { selectTab('open'); });
  document.querySelector('.tabs').addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') { return; }
    var next = $('tab-slip').getAttribute('aria-selected') === 'true' ? 'open' : 'slip';
    selectTab(next);
    $('tab-' + next).focus();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('safer').open) { closeSheet(); } });
  desktop.addEventListener('change', function () { closeSheet(); drawTimeline(); fitSlip(); });

  // iOS lays the keyboard over fixed elements, so lift the slip clear of it.
  if (window.visualViewport) {
    var lift = function () {
      var vv = window.visualViewport;
      var hiddenBelow = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      document.documentElement.style.setProperty('--kb', (hiddenBelow > 80 ? hiddenBelow : 0) + 'px');
    };
    window.visualViewport.addEventListener('resize', lift);
    window.visualViewport.addEventListener('scroll', lift);
  }

  /* ---------- settings ---------- */

  document.querySelectorAll('input[name="fmt"]').forEach(function (r) {
    r.checked = r.value === format;
    r.addEventListener('change', function () {
      format = r.value;
      save('tl-format', format);
      Object.keys(cells).forEach(function (id) { cells[id].shown = null; });
      picks.forEach(function (p) { p.shown = null; if (!p.pending) { p.note = ''; } });
      drawBets();
      refresh();
    });
  });

  $('policy').value = policy;
  $('policy').addEventListener('change', function () {
    policy = this.value;
    save('tl-policy', policy);
    refresh();
  });

  /* ---------- safer gambling ---------- */

  function minutesIn() { return Math.floor((Date.now() - session.started) / 60000); }
  function openSafer(title) {
    $('safer-title').textContent = title || 'Safer gambling';
    $('s-time').textContent = minutesIn() + ' min';
    $('s-staked').textContent = pounds(session.staked);
    $('s-returned').textContent = pounds(session.returned);
    if (!$('safer').open) { $('safer').showModal(); }
  }
  $('open-safer').addEventListener('click', function () { openSafer(); });
  $('close-safer').addEventListener('click', function () { $('safer').close(); });
  $('safer').addEventListener('click', function (e) { if (e.target === this) { this.close(); } });

  var remindAt = +$('reminder').value;
  $('reminder').addEventListener('change', function () {
    var every = +this.value;
    remindAt = (Math.floor(minutesIn() / every) + 1) * every;
  });
  setInterval(function () {
    if (minutesIn() < remindAt || phase === 'placing') { return; }
    openSafer('You\'ve been here ' + minutesIn() + ' minutes');
    remindAt = minutesIn() + +$('reminder').value;
  }, 5000);

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-stub]');
    if (!link) { return; }
    e.preventDefault();
    toast(link.dataset.stub + ': this link isn\'t connected in the demo.');
  });

  /* ---------- wire up ---------- */

  feed.on('match', function (info) {
    drawMatch();
    if (info && info.announce) { announce(info.announce); }
    if (info && info.goal && !reduced.matches) {
      $(info.goal === 'H' ? 'score-h' : 'score-a').animate(
        [{ transform: 'translateY(-60%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' });
    }
  });
  feed.on('prices', function (changes) { syncPicks(); drawPrices(changes); drawSlip(); });
  feed.on('structure', function () { drawMarkets(); syncPicks(); drawSlip(); });
  feed.on('settle', settle);

  drawMatch();
  drawMarkets();
  drawPrices(feed.opening);
  drawSlip();
  drawBets();
  fitSlip();
  new ResizeObserver(drawTimeline).observe($('timeline'));
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(drawTimeline); }
  feed.start();
})();
