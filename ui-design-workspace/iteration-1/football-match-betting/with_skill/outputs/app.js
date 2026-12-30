// The match page: prices, slip, bets, limits. All money is in whole pence.
(() => {
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const el = (tag, props = {}, ...kids) => { const n = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in n && k !== 'list' ? (n[k] = v) : n.setAttribute(k, v); n.append(...kids.filter((k) => k != null)); return n; };
  const icon = (name) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'i'); s.innerHTML = `<use href="#i-${name}"/>`; return s; };
  const put = (n, t) => { if (n.textContent !== t) n.textContent = t; };
  const m = Feed.match, LADDER = Feed.LADDER;

  const S = {
    fmt: 'frac', policy: 'ask', balance: 3750, picks: [], mode: 'edit', receipt: null, cleared: null,
    start: Date.now() - 48 * 60000 - 20000, every: 60, nextCheck: 60, signedOut: false, breakUntil: null, notPlaced: '',
    limits: {
      loss: { title: 'Loss limit', label: 'New daily limit', per: 'a day', now: 2500, next: null, note: 'The most you can lose in a day. Money on open bets counts.' },
      deposit: { title: 'Deposit limit', label: 'New weekly limit', per: 'a week', now: 6000, next: null, used: 4500, note: 'The most you can pay in during a week.' },
    },
    bets: [
      { id: 'ft:D', full: 'Draw', market: 'Full-time result', idx: LADDER.findIndex((p) => p.n === 12 && p.d === 5), stake: 500, min: 28, state: null },
      { id: 'fg:E', full: 'Everton to score first', market: 'First goal', idx: LADDER.findIndex((p) => p.n === 2 && p.d === 1), stake: 500, min: 6, state: 'lost' },
    ],
  };

  // ---- words and sums ----
  const gbp = (p) => (p < 0 ? '−' : '') + '£' + (Math.abs(p) / 100).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const signed = (p) => (p > 0 ? '+' : '') + gbp(p);
  const price = (i, f = S.fmt) => { const p = LADDER[i]; return f === 'dec' ? p.dec.toFixed(2) : p.n === p.d ? 'Evens' : `${p.n}/${p.d}`; };
  const profit = (stake, i) => Math.round(stake * LADDER[i].n / LADDER[i].d);
  const net = () => S.bets.reduce((t, b) => t + (b.state === 'won' ? profit(b.stake, b.idx) : b.state === 'lost' ? -b.stake : 0), 0);
  const atRisk = () => S.bets.filter((b) => !b.state).reduce((t, b) => t + b.stake, 0);
  const lossLeft = () => Math.max(0, S.limits.loss.now + Math.min(0, net()) - atRisk());
  const mins = () => Math.floor((Date.now() - S.start) / 60000);
  const span = (n) => n < 60 ? `${n} min` : `${Math.floor(n / 60)} h ${n % 60} min`;
  const say = (t) => { $('#say').textContent = ''; setTimeout(() => { $('#say').textContent = t; }, 60); };
  const when = (d) => d.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  // Takes 5, 5.5, £5, 5,50 and 1,000. Returns pence, null for empty, NaN for anything else.
  function pence(t) {
    let s = t.replace(/[£\s]/g, ''); if (!s) return null;
    s = /^\d+,\d{1,2}$/.test(s) ? s.replace(',', '.') : s.replace(/,(?=\d{3}(\D|$))/g, '');
    return /^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(s) ? Math.round(parseFloat(s) * 100) : NaN;
  }

  // Why nothing can be placed right now, strongest reason first.
  function blocked() {
    if (S.breakUntil) return { word: 'Closed', head: 'You are on a break', text: `Betting is off until ${when(S.breakUntil)}.`, short: 'Betting is off.' };
    if (S.signedOut) return { word: 'Paused', head: 'You are signed out', text: 'Nothing was sent. Your slip is kept.', short: 'Your slip is kept.' };
    if (m.status === 'offline') { const s = Math.max(1, Math.round((Date.now() - m.heardAt) / 1000)); return { word: 'Paused', head: 'Connection lost', text: `Last update ${s} s ago. Nothing can be placed until it is back.`, short: `Last update ${s} s ago.` }; }
    if (m.status === 'ended') return { word: 'Closed', head: 'Full time', text: 'All markets are closed.' };
    if (m.status === 'paused') return { word: 'Paused', head: 'Prices paused', text: m.reason + '.' };
    return null;
  }

  // ---- score ----
  function drawScore() {
    const t = `${Math.floor(m.sec / 60)}:${String(m.sec % 60).padStart(2, '0')}`, min = Math.floor(m.sec / 60), over = m.status === 'ended';
    put($('#clock'), over ? '90 min' : t); put($('#half'), over ? 'Full time' : min >= 90 ? 'Stoppage time' : `${Feed.ordinal(Feed.minute())} minute`); put($('#barC'), over ? 'Full time' : t);
    put($('#numL'), String(m.L)); put($('#numE'), String(m.E)); $('#numL').dataset.first = String(m.L)[0]; $('#numE').dataset.first = String(m.E)[0]; put($('#barL'), String(m.L)); put($('#barE'), String(m.E));
    for (const k of ['L', 'E']) { const by = {}; m.goals.filter((g) => g.team === k).forEach((g) => (by[g.who] ||= []).push(`${g.min}'`)); put($('#who' + k), Object.entries(by).map(([w, t]) => `${w} ${t.join(', ')}`).join('; ')); }
    const b = blocked(), now = $('#now'), last = m.log[0];
    now.classList.toggle('is-off', !!b);
    const said = b ? (over ? 'All markets are closed.' : `${b.head}. ${b.short || b.text}`) : last.team ? `${last.min}' ${Feed.TEAM[last.team]}: ${last.text.charAt(0).toLowerCase()}${last.text.slice(1)}` : last.text;
    if (now.dataset.said !== said) { now.dataset.said = said; const cut = b && !over ? said.indexOf('. ') + 1 : 0; now.replaceChildren(...(cut ? [el('span', {}, said.slice(0, cut)), ' ', el('span', {}, said.slice(cut + 1))] : [said])); }
    const done = Math.min(100, m.sec / 54); $('#line').style.setProperty('--done', done + '%');
    $('#line').setAttribute('aria-label', `${Math.min(90, min)} of 90 minutes played. Goals at ${m.goals.map((g) => g.min).join(', ')} minutes.`);
    $$('[data-mini]').forEach((n) => put(n, `${over ? 'Full time' : t}, Leeds ${m.L}–${m.E} Everton`));
    const title = `Leeds ${m.L}–${m.E} Everton, ${over ? 'full time' : Feed.minute() + "'"} | Touchline`; if (document.title !== title) document.title = title;
  }
  function drawGoals() { const line = $('#line'); $$('.ball', line).forEach((n) => n.remove()); m.goals.forEach((g) => { const b = el('i', { className: 'ball' }); b.style.setProperty('--at', Math.min(100, g.min / 0.9) + '%'); line.append(b); }); }
  function drawLog() {
    $('#log').replaceChildren(...m.log.map((x) => { const li = el('li', { className: x.goal ? 'goal' : '' });
      li.append(el('span', {}, x.team === 'L' ? x.text : ''), el('b', {}, x.team ? `${x.min}'` : x.text), el('span', {}, x.team === 'E' ? x.text : ''));
      if (x.team) li.prepend(el('span', { className: 'vh' }, Feed.TEAM[x.team] + ': ')); return li; }));
    $('#facts').replaceChildren(...Object.entries(m.stats).map(([k, [a, b]]) => el('tr', {}, el('td', {}, String(a)), el('th', { scope: 'row' }, k), el('td', {}, String(b)))));
  }

  // ---- prices ----
  let cells = new Map();
  function drawBook() {
    cells = new Map();
    $('#book').replaceChildren(...Feed.book().map((mk) => el('section', { className: 'market', 'aria-labelledby': 'm-' + mk.id },
      el('div', { className: 'market-head' }, el('h3', { id: 'm-' + mk.id }, mk.title), el('p', {}, mk.note)),
      ...mk.rows.map((r) => el('div', { className: 'cols row' }, ...r.map((c) => {
        if (!c.sel) return el('div', { className: 'fixed' }, el('b', {}, c.fixed), c.sub ? el('span', {}, c.sub) : null);
        const s = Feed.sel(c.sel), name = el('span', { className: 'name' }, s.name), tick = icon('tick'), p = el('b', { className: 'price' }), was = el('span', { className: 'was' });
        const b = el('button', { type: 'button', className: 'odd', 'aria-pressed': 'false' }, name, tick, el('span', { className: 'at' }, p, was));
        b.addEventListener('click', () => toggle(c.sel)); cells.set(c.sel, { b, p, was }); return b;
      }))))));
    drawCells();
  }
  function drawCells() {
    const off = blocked();
    for (const [id, c] of cells) {
      const s = Feed.sel(id), moved = !off && s.was !== null && Date.now() - s.movedAt < 7000 && s.was !== s.idx;
      c.b.setAttribute('aria-pressed', String(S.picks.some((p) => p.id === id)));
      c.b.classList.toggle('is-off', !!off); off ? c.b.setAttribute('aria-disabled', 'true') : c.b.removeAttribute('aria-disabled');
      put(c.p, off ? off.word : price(s.idx));
      const key = moved ? `${s.was}>${s.idx}${S.fmt}` : '';
      if (c.was.dataset.key !== key) { c.was.dataset.key = key; c.was.replaceChildren(...(moved ? [icon(s.idx > s.was ? 'up' : 'down'), el('span', { className: 'was-word' }, 'was '), price(s.was)] : [])); }
    }
  }
  function toggle(id) {
    if (blocked()) { say(`${blocked().head}. ${blocked().text}`); return; }
    if (S.mode === 'checking') return;
    const at = S.picks.findIndex((p) => p.id === id);
    if (at >= 0) { S.picks.splice(at, 1); say('Taken off your slip.'); }
    else { const s = Feed.sel(id); S.receipt = null; S.mode = 'edit'; S.cleared = null; S.picks.push({ id, full: s.full, market: s.market, first: s.idx, idx: s.idx, ask: null, stake: '', err: '', gone: false }); say(`${s.full}, ${price(s.idx)}, is on your slip.`); }
    drawSlip(); drawCells();
  }

  // ---- slip ----
  const views = new Map();
  function pickView(p) {
    const n = views.size + 1, uid = 'p' + p.id.replace(/\W/g, '');
    const v = { price: el('b', { className: 'pick-price' }), was: el('p', { className: 'pick-was' }), note: el('div', { className: 'ask-box' }), out: el('dl', { className: 'out' }), err: el('p', { className: 'err', id: uid + 'e' }) };
    v.input = el('input', { id: uid, type: 'text', inputMode: 'decimal', autocomplete: 'off', enterKeyHint: 'done', 'aria-describedby': uid + 'e' }); v.input.value = p.stake;
    v.input.addEventListener('input', () => { if (v.input.value.includes('£')) v.input.value = v.input.value.replace(/£\s*/g, ''); p.stake = v.input.value; S.notPlaced = ''; if (p.err) p.err = problem(p); drawSlip(); });
    v.input.addEventListener('blur', () => { if (S.picks.includes(p) && p.stake.trim()) { p.err = problem(p); drawSlip(); } });
    v.input.addEventListener('keydown', (e) => { if (e.key === 'Enter') v.input.blur(); });
    const rm = el('button', { type: 'button', className: 'link', 'aria-label': `Remove ${p.full}` }, 'Remove'); rm.addEventListener('click', () => remove(p));
    v.root = el('article', { className: 'pick' }, el('div', { className: 'pick-top' }, el('div', {}, el('h3', {}, p.full), el('p', {}, p.market)), v.price), v.was, v.note,
      el('div', { className: 'stake' }, el('label', { htmlFor: uid }, 'Stake'), el('span', { className: 'money' }, el('span', { 'aria-hidden': 'true' }, '£'), v.input), rm), v.err, v.out);
    v.uid = uid; return v;
  }
  function problem(p) { const s = pence(p.stake); return s === null ? '' : Number.isNaN(s) ? 'Enter an amount in pounds, like 5 or 5.50.' : s === 0 ? 'Enter more than £0.00.' : ''; }
  function remove(p) { S.notPlaced = ''; S.picks = S.picks.filter((x) => x !== p); drawSlip(); drawCells(); say(`${p.full} removed.`); (S.picks[0] ? views.get(S.picks[0].id).input : $('#slip-h')).focus({ preventScroll: true }); }

  // Before a stake is typed the slip follows the market. After that, any change has to be agreed to.
  function follow() {
    if (S.mode === 'checking') return;
    const off = blocked();
    for (const p of S.picks) {
      const s = Feed.sel(p.id);
      if (!s || s.closed) { p.gone = true; p.ask = null; continue; }
      if (off || p.gone) continue;
      if (s.idx === p.idx) { p.ask = null; continue; }
      if (!(pence(p.stake) > 0) || (S.policy === 'higher' && s.idx > p.idx)) { p.idx = s.idx; p.ask = null; }
      else if (p.ask !== s.idx) { p.ask = s.idx; say(`${p.full}: ${price(p.idx)} is now ${price(s.idx)}. Accept or remove it.`); }
    }
  }
  const staked = () => S.picks.filter((p) => pence(p.stake) > 0);
  const total = () => staked().reduce((t, p) => t + pence(p.stake), 0);

  // The one line above the buttons: what stops the bet, or what it leaves. "stop" means it cannot be placed.
  function verdict() {
    const off = blocked(), t = total();
    if (S.signedOut) return { stop: true, text: 'Log in to place this. Nothing was sent.' };
    if (off) return { stop: true, text: `${off.head}. ${off.text}` };
    if (S.picks.some((p) => p.ask !== null)) return { stop: true, text: 'A price has changed. Accept or remove it first.' };
    if (S.picks.some((p) => p.gone)) return { stop: true, text: 'A market on your slip has closed. Remove it first.' };
    if (S.picks.some((p) => p.err)) return { stop: true, text: 'Fix the stake first.' };
    if (t > S.balance) return { stop: true, text: `Your balance is ${gbp(S.balance)}. Lower the total to ${gbp(S.balance)} or less.` };
    if (t > lossLeft()) return { stop: true, text: `You have ${gbp(lossLeft())} left on today’s loss limit. Lower the total to that or less.` };
    return { stop: false, text: t ? `Leaves ${gbp(lossLeft() - t)} of today’s loss limit.` : `${gbp(lossLeft())} left on today’s loss limit.` };
  }

  let policyBox;
  function drawSlip() {
    const body = $('#slip-body'), foot = $('#slip-foot'), many = S.picks.length;
    const live = S.picks[0] && !S.picks[0].gone ? price(S.picks[0].idx) : '';
    const busy = S.mode === 'checking';
    put($('#dock-picks'), S.receipt ? 'Accepted' : busy ? 'Checking' : many === 1 ? `1 pick, ${live || 'closed'}` : many ? `${many} picks` : 'Empty');
    $('#dock-slip').classList.toggle('has', many > 0 || !!S.receipt);
    if (S.receipt) { foot.hidden = true; if (body.dataset.view !== 'receipt') { body.dataset.view = 'receipt'; views.clear(); body.replaceChildren(receiptView()); } return; }
    if (!many) {
      foot.hidden = true; const shut = S.breakUntil || m.status === 'ended', key = 'empty' + !!S.cleared + S.signedOut + !!shut;
      if (body.dataset.view !== key) { body.dataset.view = key; views.clear();
        body.replaceChildren(S.cleared ? el('p', {}, 'Slip cleared. ', button('Undo', 'link', () => { S.picks = S.cleared; S.cleared = null; follow(); drawSlip(); drawCells(); $('#slip-h').focus(); })) : el('p', {}, shut ? `${blocked().head}. ${blocked().text}` : 'Tap a price to put it here. Nothing is placed until you enter a stake and press “Place bet”.'), S.signedOut ? loginView() : ''); }
      return;
    }
    if (body.dataset.view !== 'picks') { body.dataset.view = 'picks'; views.clear(); body.replaceChildren(el('div', { id: 'pick-list' }), el('p', { id: 'same' }), policyBox ||= policyView(), el('div', { id: 'login' })); }
    const list = $('#pick-list'), off = blocked();
    for (const [id, v] of views) if (!S.picks.some((p) => p.id === id)) { v.root.remove(); views.delete(id); }
    for (const p of S.picks) { let v = views.get(p.id); if (!v) { v = pickView(p); views.set(p.id, v); } if (v.root.parentNode !== list) list.append(v.root); drawPick(p, v, off, busy); }
    put($('#same'), many > 1 ? 'These are separate bets. Picks from one match cannot be joined into a multiple.' : '');
    $('#login').replaceChildren(...(S.signedOut ? [loginView()] : []));
    foot.hidden = false;
    const v = verdict(), n = staked().length, place = $('#place');
    put($('#total'), gbp(total())); put($('#why'), busy ? 'Not placed yet. Checking the price, up to 5 seconds.' : S.notPlaced ? `${S.notPlaced} ${v.stop ? v.text : ''}` : v.text);
    $('#why').classList.toggle('stop', (v.stop || !!S.notPlaced) && !busy);
    put(place, busy ? 'Checking' : n > 1 ? `Place ${n} bets, ${gbp(total())}` : n ? `Place bet, ${gbp(total())}` : 'Place bet');
    place.setAttribute('aria-disabled', String(busy || v.stop)); $('#clear').disabled = busy; policyBox.classList.toggle('busy', busy);
  }
  function drawPick(p, v, off, busy) {
    const s = Feed.sel(p.id), stake = pence(p.stake), ok = stake > 0;
    v.root.classList.toggle('is-off', !!off || p.gone); v.input.readOnly = busy;
    put(v.price, p.gone ? 'Closed' : off ? off.word : price(p.idx));
    put(v.was, p.gone ? 'This market has closed. No bet was placed.' : p.first !== p.idx && p.ask === null && !off ? `Was ${price(p.first)} when you picked it` : '');
    const key = p.ask === null || off || p.gone ? '' : `${p.ask}|${p.stake}|${S.fmt}`;
    if (v.note.dataset.key !== key) {
      v.note.dataset.key = key;
      v.note.replaceChildren(...(key ? [
        el('p', {}, icon(p.ask > p.idx ? 'up' : 'down'), el('b', {}, `${price(p.idx)} is now ${price(p.ask)}`)),
        el('p', {}, `${gbp(stake)} would get you ${gbp(stake + profit(stake, p.ask))}, not ${gbp(stake + profit(stake, p.idx))}.`),
        el('div', { className: 'pair' }, button('Remove', 'btn', () => remove(p)), button(`Accept ${price(p.ask)}`, 'btn', () => { p.idx = p.ask; p.first = p.idx; p.ask = null; S.notPlaced = ''; follow(); drawSlip(); say(`${price(p.idx)} accepted. The bet is not placed yet.`); v.input.focus({ preventScroll: true }); v.input.blur(); }))] : []));
    }
    put(v.err, p.err); v.input.setAttribute('aria-invalid', String(!!p.err));
    const okey = ok && !p.gone ? `${stake}|${p.idx}` : '';
    if (v.out.dataset.key !== okey) { v.out.dataset.key = okey; v.out.replaceChildren(...(okey ? outcome(stake, p.idx) : [])); }
  }
  const outcome = (stake, i) => [
    el('div', {}, el('dt', {}, 'If it wins you get'), el('dd', {}, el('b', {}, gbp(stake + profit(stake, i))), el('span', {}, `${gbp(profit(stake, i))} profit`), el('span', {}, `${gbp(stake)} stake back`))),
    el('div', {}, el('dt', {}, 'If not you lose'), el('dd', {}, el('b', {}, gbp(stake)), el('span', {}, 'all of your stake')))];
  const button = (t, c, fn) => { const b = el('button', { type: 'button', className: c }, t); b.addEventListener('click', fn); return b; };
  function policyView() {
    const words = { ask: 'ask me every time', higher: 'take a higher price, ask about a lower one' }, sum = el('summary', {}, 'If a price moves: ', el('b', {}, words.ask));
    const radio = (v, t) => { const i = el('input', { type: 'radio', name: 'policy', value: v }); i.checked = S.policy === v; i.addEventListener('change', () => { S.policy = v; $('b', sum).textContent = words[v]; follow(); drawSlip(); }); return el('label', { className: 'radio' }, i, ' ' + t); };
    return el('details', { className: 'policy' }, sum, el('fieldset', {}, el('legend', { className: 'vh' }, 'If a price moves before the bet is placed'), radio('ask', 'Ask me every time'), radio('higher', 'Take a higher price, ask me about a lower one')));
  }
  const loginView = () => el('div', { className: 'ask-box' }, el('h3', {}, 'You are signed out'), el('p', {}, 'Your slip is kept and nothing was sent.'), button('Log in', 'btn', () => { S.signedOut = false; follow(); all(); say('Signed in. Check your slip, prices may have moved.'); $('#slip-h').focus(); }));

  // ---- placing ----
  $('#place').addEventListener('click', () => {
    if (S.mode === 'checking') return;
    follow();
    for (const p of S.picks) p.err = problem(p);
    if (!staked().length && !S.picks.some((p) => p.err || p.gone)) S.picks[0].err = 'Enter how much you want to stake.';
    drawSlip();
    const bad = S.picks.find((p) => p.err); if (bad) { views.get(bad.id).input.focus(); return; }
    const v = verdict(); if (v.stop) { say(v.text); const b = S.picks.find((p) => p.ask !== null); if (b) $('.ask-box .btn', views.get(b.id).root)?.focus(); return; }
    const batch = staked().map((p) => ({ p, stake: pence(p.stake), idx: p.idx }));
    S.mode = 'checking'; S.notPlaced = ''; drawSlip(); say('Checking the price. Not placed yet.');
    setTimeout(() => finish(batch), 3200);
  });
  function finish(batch) {
    S.mode = 'edit'; const off = blocked(), done = [], left = [];
    for (const { p, stake, idx } of batch) {
      const s = Feed.sel(p.id);
      if (off || s.closed) { left.push(p); continue; }
      if (s.idx !== idx && !(S.policy === 'higher' && s.idx > idx)) { left.push(p); continue; }
      const bet = { id: p.id, full: p.full, market: p.market, idx: s.idx, stake, min: Feed.minute(), state: null, clock: $('#barC').textContent, at: new Date(), ref: 'TL-' + Array.from({ length: 4 }, () => 'ACDEFGHJKLMNPQRTUVWXY'[Math.floor(Math.random() * 21)]).join('') + '-' + String(Math.floor(Math.random() * 9000) + 1000) };
      S.bets.unshift(bet); S.balance -= stake; done.push(bet);
    }
    S.picks = S.picks.filter((p) => !done.some((b) => b.id === p.id));
    if (done.length) { S.receipt = { done, left: left.length }; say(`Bet accepted. Reference ${done.map((b) => b.ref).join(', ')}.`); }
    else say(off ? `Not placed. ${off.head}. ${off.text} No money was taken.` : 'Not placed. The price changed while we checked. No money was taken.');
    S.notPlaced = done.length ? '' : 'Not placed, no money taken.';
    follow(); all();
    if (done.length) $('#slip-body h3')?.focus({ preventScroll: true });
  }
  function receiptView() {
    const { done, left } = S.receipt;
    return el('div', { className: 'receipt' }, el('h3', { tabIndex: -1 }, done.length > 1 ? `${done.length} bets accepted` : 'Bet accepted'),
      ...done.map((b) => el('article', {}, el('div', { className: 'pick-top' }, el('div', {}, el('h4', {}, b.full), el('p', {}, b.market)), el('b', { className: 'pick-price' }, price(b.idx))),
        el('dl', { className: 'rows' }, ...[['Stake', gbp(b.stake)], ['Reference', b.ref], ['Accepted', `${b.clock} on the clock, ${b.at.toLocaleTimeString('en-GB')}`]].map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v)))),
        el('dl', { className: 'out' }, ...outcome(b.stake, b.idx)))),
      left ? el('p', { className: 'why stop' }, `${left} not placed, because the price or the market changed. No money was taken for it. It is still on your slip.`) : '',
      button('Done', 'btn', () => { S.receipt = null; drawSlip(); innerWidth < 900 ? shut() : $('#slip-h').focus({ preventScroll: true }); }));
  }
  $('#clear').addEventListener('click', () => { S.cleared = S.picks; S.picks = []; drawSlip(); drawCells(); say('Slip cleared.'); $('#slip-body button')?.focus(); });

  // ---- my bets ----
  function settle() {
    for (const b of S.bets) { if (b.state) continue; const r = Feed.result(b.id); if (!r) continue; b.state = r; if (r === 'won') S.balance += b.stake + profit(b.stake, b.idx); if (r === 'void') S.balance += b.stake; say(`${b.full}: ${r === 'won' ? `won, ${gbp(b.stake + profit(b.stake, b.idx))} back` : r === 'void' ? `stake of ${gbp(b.stake)} returned` : `lost ${gbp(b.stake)}`}.`); }
  }
  function drawBets() {
    const end = (b) => b.state === 'won' ? ['Won', `${gbp(b.stake + profit(b.stake, b.idx))} back`] : b.state === 'lost' ? ['Lost', gbp(b.stake)] : b.state === 'void' ? ['Stake back', gbp(b.stake)] : ['Open', `${gbp(b.stake + profit(b.stake, b.idx))} if it wins`];
    $('#bets-body').replaceChildren(el('ul', { className: 'bets' }, ...S.bets.map((b) => { const [a, c] = end(b); return el('li', {}, el('div', {}, el('b', {}, b.full), el('span', {}, `${b.market}, ${b.min}'`), el('span', {}, `${gbp(b.stake)} at ${price(b.idx)}`)), el('div', { className: 'end' }, el('b', {}, a), el('span', {}, c))); })),
      el('p', { className: 'sum' }, el('span', {}, 'Settled bets this session'), el('b', {}, signed(net()))));
    const n = S.bets.filter((b) => !b.state).length; put($('#dock-bets'), n ? `${n} open` : 'None open');
  }

  // ---- account, limits, breaks ----
  function drawAccount() {
    put($('#balance-label'), S.signedOut ? 'Signed out' : 'Balance'); put($('#balance'), S.signedOut ? '' : gbp(S.balance)); put($('#dock-session'), S.signedOut ? 'Signed out' : `${span(mins())}, ${signed(net())}`);
    const rows = [['Time this session', span(mins())], ['Settled result', signed(net())], ['On open bets', gbp(atRisk())]];
    const key = rows.join(); if ($('#session').dataset.key !== key) { $('#session').dataset.key = key; $('#session').replaceChildren(...rows.map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v)))); }
  }
  function drawLimits() {
    $('#limit-rows').replaceChildren(...Object.entries(S.limits).map(([k, L]) => {
      const left = () => k === 'loss' ? lossLeft() : Math.max(0, L.now - L.used), id = 'lim-' + k, out = el('p', { className: 'hint', id: id + 'h' }), err = el('p', { className: 'err', role: 'alert' });
      const input = el('input', { id, type: 'text', inputMode: 'decimal', autocomplete: 'off', 'aria-describedby': id + 'h' }), go = el('button', { className: 'btn' }, 'Set limit');
      const read = () => { const v = pence(input.value); err.textContent = ''; out.textContent = v > 0 ? (v < L.now ? `${gbp(v)} ${L.per} is lower than now. It starts at once.` : v > L.now ? `${gbp(v)} ${L.per} is higher than now. It starts after 24 hours, and only if you say yes again then.` : 'That is your limit now.') : ''; put(go, v > 0 ? `Set ${gbp(v)} ${L.per}` : 'Set limit'); return v; };
      input.addEventListener('input', read);
      const now = el('p', { className: 'lim-now' }, el('b', {}, `${gbp(L.now)} ${L.per}`), ` ${gbp(left())} left`), next = el('p', { className: 'ok', role: 'status' }, L.next || '');
      const f = el('form', { className: 'block', noValidate: true }, el('h3', {}, L.title), now, el('p', {}, L.note), el('label', { className: 'field', htmlFor: id }, L.label), el('div', { className: 'lim-set' }, el('span', { className: 'money' }, el('span', { 'aria-hidden': 'true' }, '£'), input), go), out, err, next);
      f.addEventListener('submit', (e) => { e.preventDefault(); const v = read(); if (!(v > 0)) { err.textContent = 'Enter an amount in pounds, like 20.'; input.focus(); return; } if (v < L.now) { L.now = v; L.next = `Your limit is now ${gbp(v)} ${L.per}.`; } else if (v > L.now) L.next = `We will ask you about ${gbp(v)} ${L.per} in 24 hours. Until then it stays at ${gbp(L.now)}.`; else return; drawLimits(); drawSlip(); $('#lim-' + k).focus(); });
      return f; }));
  }
  $('#every').addEventListener('change', (e) => { S.every = +e.target.value; S.nextCheck = mins() + S.every; put($('#every-ok'), `Set. The next one is in ${span(S.every)}.`); });
  $$('[name=len]').forEach((r) => r.addEventListener('change', () => { put($('#break-err'), ''); const end = new Date(Date.now() + r.value * 864e5); put($('#break-go'), `Start a break until ${when(end)}`); }));
  $('#break').addEventListener('submit', (e) => { e.preventDefault(); const r = $('[name=len]:checked'); if (!r) { put($('#break-err'), 'Choose how long.'); $('[name=len]').focus(); return; } S.breakUntil = new Date(Date.now() + r.value * 864e5); S.picks = []; S.receipt = null; S.cleared = null; const t = `You are on a break until ${when(S.breakUntil)}.`; $('#break').replaceChildren(el('h3', { tabIndex: -1 }, t), el('p', {}, 'Betting and deposits are off. Your open bets still run, winnings go to your balance, and you can still withdraw.')); $('#break h3').focus(); all(); });
  $('#reality').addEventListener('click', (e) => { const a = e.target.closest('[data-rc]')?.dataset.rc; if (!a) return; $('#reality').close(); if (a === 'break') { open('limits'); $('#break').scrollIntoView(); $('[name=len]')?.focus(); } if (a === 'bets') open('bets'); if (a === 'out') { S.signedOut = true; all(); } });
  $('#reality').addEventListener('cancel', (e) => e.preventDefault());   // needs an answer
  function timeCheck() { S.nextCheck = mins() + S.every; if ($('#reality').open) return; $('#limits').close(); const out = S.bets.reduce((t, b) => t + b.stake, 0); $('#reality-text').replaceChildren(`You have been here for ${span(mins())} and staked ${gbp(out)}. Your settled bets come to `, el('b', { className: 'nb' }, signed(net())), `. Another ${gbp(atRisk())} is on open bets.`); $('#reality').showModal(); }

  // ---- sheets on phones, columns on wide screens ----
  const phone = matchMedia('(max-width: 899px)'); let from = null;
  function open(name) {
    if (name === 'limits') { shut(); drawLimits(); drawAccount(); $('#limits').showModal(); $('#limits-h').focus(); return; }
    if (!phone.matches) { $('#' + name + '-h').focus(); return; }
    from = document.activeElement; $$('.panel').forEach((p) => p.classList.toggle('open', p.id === name)); $('#scrim').hidden = false;
    $$('[aria-controls]').forEach((b) => b.setAttribute('aria-expanded', String(b.getAttribute('aria-controls') === name)));
    $('#markets').inert = $('.story').inert = $('.foot').inert = $('#top').inert = true; document.documentElement.classList.add('held'); $('#' + name + '-h').focus({ preventScroll: true });
  }
  function shut() {
    if (!$('.panel.open')) return; $$('.panel').forEach((p) => p.classList.remove('open')); $('#scrim').hidden = true; $$('[aria-controls]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    $('#markets').inert = $('.story').inert = $('.foot').inert = $('#top').inert = false; document.documentElement.classList.remove('held'); from?.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'), c = e.target.closest('[data-close]'); if (o) open(o.dataset.open); if (c) { const d = c.closest('dialog'); d ? d.close() : shut(); } });
  $('#scrim').addEventListener('click', shut); document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); }); phone.addEventListener('change', shut);
  // Keep the slip above the on-screen keyboard where the browser does not do it.
  if (window.visualViewport) visualViewport.addEventListener('resize', () => document.documentElement.style.setProperty('--keys', Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + 'px'));
  new IntersectionObserver(([x]) => $('#bar').classList.toggle('on', !x.isIntersecting && x.boundingClientRect.top < 0)).observe($('#score'));
  $$('[name=fmt]').forEach((r) => r.addEventListener('change', () => { S.fmt = r.value; $('#slip-body').dataset.view = ''; all(); }));

  // ---- prototype controls ----
  $('.proto-b').addEventListener('click', (e) => { const a = e.target.dataset?.demo; if (!a) return; const p = S.picks[0]?.id || 'ft:L';
    ({ shorter: () => Feed.demo.move(p, -1), longer: () => Feed.demo.move(p, 1), corner: () => Feed.demo.corner('E'), goalL: () => Feed.demo.goal('L'), goalE: () => Feed.demo.goal('E'),
      offline: () => Feed.demo.offline(m.status !== 'offline'), signout: () => { S.signedOut = true; all(); }, reality: timeCheck, finish: () => Feed.demo.finish(), reset: () => location.reload() })[a](); });

  function all() { drawScore(); drawCells(); drawSlip(); drawBets(); drawAccount(); }
  let wasOff = false;
  Feed.on('book', () => { follow(); drawBook(); drawSlip(); });
  Feed.on('prices', () => { follow(); drawCells(); drawSlip(); });
  Feed.on('log', drawLog); Feed.on('goal', () => { settle(); drawGoals(); drawBets(); drawAccount(); });
  Feed.on('status', () => { settle(); follow(); all(); const b = blocked(); if (b) say(`${b.head}. ${b.text}`); else if (wasOff) say(`Prices are back. Leeds ${m.L}, Everton ${m.E}.`); wasOff = !!b; });
  Feed.on('second', () => { drawScore(); drawCells(); drawAccount(); if (m.status === 'offline') drawSlip(); if (!S.signedOut && !S.breakUntil && S.mode === 'edit' && mins() >= S.nextCheck) timeCheck(); });
  Feed.start(); drawGoals(); drawLog(); all();
})();
