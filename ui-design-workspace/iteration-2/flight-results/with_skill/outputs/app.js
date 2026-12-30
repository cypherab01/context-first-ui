/* Udaan flight results. Reads data.js and strings.js. State lives in the address, so Back, reload and shared links work. */

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode: the choice lasts for this page */ } },
};

/* ---------- state ---------- */
const q = new URLSearchParams(location.search);
const today = () => new Date(Date.now() + ZONES.KTM * 6e4).toISOString().slice(0, 10);
const validDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s || '') && !Number.isNaN(dayNo(s));
const pick = (v, list, or) => (list.includes(v) ? v : or);
const FILTERS = ['daytime', 'noindia', 'refund'];

const s = {
  lang: pick(q.get('lang') || store.get('udaan-lang'), ['en', 'ne'], DEFAULT_LANG),
  to: pick(q.get('to'), ['DOH', 'DXB', 'KUL'], 'DOH'),
  date: validDate(q.get('date')) ? q.get('date') : FIRST_DAY,
  people: Math.min(9, Math.max(1, parseInt(q.get('people'), 10) || 1)),
  sort: pick(q.get('sort'), ['cheap', 'short', 'early'], 'cheap'),
  bag: Number(pick(q.get('bag'), ['0', '30', '40'], '0')),
  only: (q.get('only') || '').split(',').filter((f) => FILTERS.includes(f)),
  open: q.get('flight'),
};
let passed = s.date < today();
if (passed) s.date = today();
let flights = [], missing = [], phase = 'loading', linkGone = false, week = null, searchNo = 0;
const trouble = {};                                     // flight id -> 'sold' | { was }
const T = () => STR[s.lang];

function address(extra = {}) {
  const p = new URLSearchParams();
  const v = { to: s.to, date: s.date, people: s.people, bag: s.bag, sort: s.sort, only: s.only.join(','), flight: s.open, lang: s.lang, ...extra };
  for (const [k, x] of Object.entries(v)) if (x && x !== '0') p.set(k, x);
  if (DEMO) p.set('demo', DEMO);
  return `?${p}`;
}
const saveAddress = () => { try { history.replaceState(null, '', address()); } catch { /* opened as a file */ } };

/* ---------- time and money ---------- */
const clock = (t) => { const [hm, plus] = t.split('+'); const [h, m] = hm.split(':').map(Number); return h * 60 + m + (plus ? plus * 1440 : 0); };
const utc = (t, city) => clock(t) - ZONES[city];
const isoAt = (min) => addDays(s.date, Math.floor(min / 1440));
const hourOf = (min) => Math.floor((((min % 1440) + 1440) % 1440) / 60);
const dur = (min) => T().dur(Math.floor(min / 60), min % 60);
function timeParts(min) {
  const h = hourOf(min), m = ((min % 60) + 60) % 60;
  return { n: T().num(`${h % 12 || 12}:${String(m).padStart(2, '0')}`), part: T().dayPart(h) };
}
const timeText = (min) => { const { n, part } = timeParts(min); return T().dayPartFirst ? `${part} ${n}` : `${n} ${part}`; };
const timeHTML = (min) => { const { n, part } = timeParts(min); return T().dayPartFirst ? `<small>${part}</small> ${n}` : `${n} <small>${part}</small>`; };
const dateText = (iso) => T().date(T().days[weekday(iso)], Number(iso.slice(8)), T().months[iso.slice(5, 7) - 1]);
const dateShort = (iso) => T().date(T().daysShort[weekday(iso)], Number(iso.slice(8)), T().months[iso.slice(5, 7) - 1]);
const dayShort = (iso) => `${T().daysShort[weekday(iso)]} ${T().num(Number(iso.slice(8)))}`;
function bsText(iso) {
  for (const [first, name, len] of BS_MONTHS) { const n = dayNo(iso) - dayNo(first); if (n >= 0 && n < len) return `${T().num(n + 1)} ${T().bs[name]}`; }
  return '';
}
const money = (n) => T().money(n);

const first = (f) => f.legs[0], last = (f) => f.legs[f.legs.length - 1];
const dep = (f) => clock(first(f).dep), arr = (f) => clock(last(f).arr);
const legMin = (l) => utc(l.arr, l.to) - utc(l.dep, l.from);
const waitMin = (f) => (f.legs[1] ? clock(f.legs[1].dep) - clock(f.legs[0].arr) : 0);
const total = (f) => utc(last(f).arr, last(f).to) - utc(first(f).dep, first(f).from);
const bagAdd = (f) => (s.bag > f.bag ? f.more[s.bag] : 0);
const bagKg = (f) => Math.max(s.bag, f.bag);
const each = (f) => f.fare + f.tax + UDAAN_FEE + bagAdd(f);
const price = (f) => each(f) * s.people;

/* ---------- choosing and ordering ---------- */
const TEST = {
  daytime: (f) => hourOf(arr(f)) >= 6 && hourOf(arr(f)) < 20,
  noindia: (f) => !f.legs.some((l) => l.to === 'DEL'),
  refund: (f) => f.cancel !== null,
};
const ORDER = { cheap: (a, b) => each(a) - each(b), short: (a, b) => total(a) - total(b), early: (a, b) => dep(a) - dep(b) };
const fits = (f) => s.only.every((k) => TEST[k](f));
const lane = (list, n) => list.filter((f) => f.legs.length === n && fits(f)).sort((a, b) => ORDER[s.sort](a, b) || each(a) - each(b));
const cheapest = (list) => { const on = list.filter((f) => trouble[f.id] !== 'sold'); return on.length ? Math.min(...on.map(price)) : null; };

/* ---------- pieces ---------- */
function bar(f) {
  const [a, b] = f.legs;
  return b ? `<i style="flex-grow:${legMin(a)}"></i><u style="flex-grow:${waitMin(f)}"></u><i style="flex-grow:${legMin(b)}"></i>` : '<i></i>';
}
const overnight = (f) => f.legs[1] && isoAt(clock(f.legs[0].arr)) !== isoAt(clock(f.legs[1].dep));
function changeText(f) {
  if (!f.legs[1]) return '';
  return T().changeIn(T().city[f.legs[0].to], dur(waitMin(f)));
}
function bagText(f) { return bagAdd(f) ? T().bagAdded(bagKg(f), money(bagAdd(f))) : T().bagKg(bagKg(f)); }
function noteText(f) {
  if (dep(f) < 4 * 60) { const at = dep(f) - AIRPORT_HOURS * 60; return T().nightBefore(dateText(isoAt(at)), timeText(at)); }
  if (overnight(f)) return T().nightWait(T().city[f.legs[0].to]);
  if (!TEST.noindia(f)) return T().indiaNote;
  return '';
}

function row(f) {
  const t = T(), open = s.open === f.id, sold = trouble[f.id] === 'sold', nextDay = isoAt(arr(f)) !== s.date;
  const change = changeText(f), note = noteText(f);
  return `<li class="flight${open ? ' open' : ''}${sold ? ' sold' : ''}" id="f-${f.id}">
    <div class="row">
      <div class="when">
        <span class="time">${timeHTML(dep(f))}</span>
        <span class="bar" aria-hidden="true">${bar(f)}</span>
        <span class="time end">${timeHTML(arr(f))}</span>
        <span class="place">${t.city.KTM}</span>
        <span class="place mid">${dur(total(f))}</span>
        <span class="place end">${t.city.DOH}${nextDay ? `, <b>${dayShort(isoAt(arr(f)))}</b>` : ''}</span>
      </div>
      ${change ? `<p class="change">${change}</p>` : ''}
      <div class="what">
        <div>
          <h3 lang="en">${esc(f.airline)}</h3>
          <p>${bagText(f)}</p>
        </div>
        <div class="price"><p>${sold ? `<b>${t.soldTag}</b>` : `<b>${money(price(f))}</b>${s.people > 1 ? `<span>${t.forPeople(s.people)}</span>` : ''}`}</p>
        <button class="more" type="button" data-open="${f.id}" aria-expanded="${open}" aria-controls="p-${f.id}">${open ? t.hide : t.details}<span class="vh">: ${esc(t.detailsFor(f.airline, timeText(dep(f))))}</span></button></div>
      </div>
      ${note ? `<p class="note">${note}</p>` : ''}
    </div>
    <div class="panel" id="p-${f.id}"${open ? '' : ' hidden'}>${open ? panel(f) : ''}</div>
  </li>`;
}

function steps(f) {
  const t = T(), out = [];
  let day = '';
  const add = (min, city, html, no) => {
    const iso = isoAt(min), showDay = iso !== day; day = iso;
    out.push(`<li><div class="at"><b>${timeText(min)}</b>${showDay ? `<span>${dateShort(iso)}</span>` : ''}${city ? `<span>${t.localTime(t.city[city])}</span>` : ''}</div><p>${html}${no ? ` <span lang="en">${no[0]}</span>, ${t.printed(no[1])}.` : ''}</p></li>`);
  };
  add(dep(f) - AIRPORT_HOURS * 60, '', t.beAt(AIRPORT_HOURS));
  f.legs.forEach((l, i) => {
    add(clock(l.dep), '', t.leaves(t.city[l.from]), [l.no, l.dep.split('+')[0]]);
    if (i < f.legs.length - 1) add(clock(l.arr), l.to, `${t.lands(t.city[l.to])} ${t.transfer(dur(waitMin(f)))}`);
  });
  add(arr(f), 'DOH', t.arrives);
  return out.join('');
}

function panel(f) {
  const t = T(), sold = trouble[f.id] === 'sold', was = trouble[f.id] && trouble[f.id].was;
  const line = (a, b, c = '') => `<div${c}><dt>${a}</dt><dd>${b}</dd></div>`;
  let act;
  if (sold) {
    const next = lane(flights, f.legs.length).find((x) => trouble[x.id] !== 'sold');
    act = `<p class="alert" role="alert">${t.soldOut}</p>${next ? `<button class="primary" type="button" data-open="${next.id}" data-jump>${t.nextBest(esc(next.airline), timeText(dep(next)), money(price(next)))}</button>` : ''}`;
  } else {
    act = `<button class="second" type="button" data-share="${f.id}">${t.share}</button>
      <p class="said" role="status"></p>
      <a href="#work">${t.workLink}</a>`;
  }
  return `<h4>${t.steps}</h4>
    <ol class="steps">${steps(f)}</ol>
    <h4>${t.rules}</h4>
    <dl class="rules">
      ${line(t.ruleBag, t.bagRule(bagKg(f), bagAdd(f) && money(bagAdd(f))))}${line(t.ruleCabin, t.cabinText(f.cabin))}
      ${line(t.ruleMove, t.moveText(money(f.change)))}${line(t.ruleCancel, f.cancel === null ? t.cancelNo : t.cancelText(money(f.cancel)))}
    </dl>
    <h4>${t.price}</h4>
    <dl class="sum">
      ${line(t.pFare, money(f.fare))}${line(t.pTax, money(f.tax))}${bagAdd(f) ? line(t.pBag(bagKg(f)), money(bagAdd(f))) : ''}${line(t.pFee, money(UDAAN_FEE))}
      ${s.people > 1 ? line(t.pEach, money(each(f))) : ''}${line(s.people > 1 ? t.pTimes(s.people) : t.pTotal, money(price(f)), ' class="total"')}
    </dl>
    <p class="example">${t.example}</p>
    ${was ? `<p class="alert changed" role="alert">${t.priceUp(money(was), money(price(f)))}</p>` : ''}
    ${sold ? '' : `<div class="pin"><button class="primary" type="button" data-choose="${f.id}">${t.choose(money(price(f)))}</button></div>`}
    <div class="act">${act}</div>`;
}

const shape = '<li class="flight shape" aria-hidden="true"><div class="row"><div class="when"><span class="time">&nbsp;</span><span class="bar"><i></i></span><span class="time">&nbsp;</span></div><p>&nbsp;</p><p>&nbsp;</p></div></li>';

/* ---------- drawing ---------- */
function drawTrip() {
  const t = T(), route = t.route(t.city.KTM, t.city[s.to]);
  document.documentElement.lang = s.lang;
  document.title = t.pageTitle(route, dateText(s.date));
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
  $('switch').textContent = t.switchTo; $('switch').lang = s.lang === 'en' ? 'ne' : 'en';
  $('fewer').ariaLabel = t.fewer; $('more').ariaLabel = t.more1;
  $('route').textContent = route;
  $('tripline').innerHTML = t.tripLine(dateText(s.date), bsText(s.date), t.people(s.people)).map((x) => `<span>${x}</span>`).join(' ');
  $('strip').ariaLabel = t.strip; $('fork').ariaLabel = t.fork;
  for (const o of $('to').options) o.textContent = t.city[o.value];
  const options = (map, order, now) => order.map((k) => `<option value="${k}"${String(k) === String(now) ? ' selected' : ''}>${map[k]}</option>`).join('');
  $('sort').innerHTML = options(t.sorts, ['cheap', 'short', 'early'], s.sort);
  $('bag').innerHTML = options(t.bagOpts, [0, 30, 40], s.bag);
  $('filter-list').innerHTML = FILTERS.map((k) => `<label class="check"><input type="checkbox" value="${k}"${s.only.includes(k) ? ' checked' : ''}><span>${t.filters[k]}</span></label>`).join('');
  $('work-list').innerHTML = t.work.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('');
  if (HELP_PHONE) { $('call').hidden = false; $('call').href = `tel:${HELP_PHONE.replace(/[^+\d]/g, '')}`; $('call').textContent = `${t.call} ${HELP_PHONE}`; }
  const id = [LICENCE && t.licence(LICENCE), HELP_PHONE && `${t.call} ${HELP_PHONE}`].filter(Boolean);
  $('foot-id').hidden = !id.length; $('foot-id').textContent = id.join(', ');
}

/* Seven days around the search date. The window stays put while the chosen day is inside it. */
async function drawDays() {
  if (!week || !week.includes(s.date)) {
    const start = Math.max(dayNo(s.date) - 3, dayNo(today()));
    week = Array.from({ length: 7 }, (_, i) => new Date((start + i) * 864e5).toISOString().slice(0, 10));
  }
  const t = T(), mine = week;
  const draw = (lows) => {
    const held = document.activeElement.dataset.day;
    $('days').innerHTML = mine.map((iso, i) => {
      const low = lows[i];
      return `<li><button type="button" data-day="${iso}"${iso === s.date ? ' aria-current="date"' : ''}><span>${dateShort(iso)}</span><span class="low">${low === undefined ? '&nbsp;' : low === null ? t.noneShort : money(low)}</span></button></li>`;
    }).join('');
    if (held) $('days').querySelector(`[data-day="${held}"]`)?.focus({ preventScroll: true });
    const now = $('days').querySelector('[aria-current]');
    if (now) $('strip').scrollLeft = now.offsetLeft - ($('strip').clientWidth - now.offsetWidth) / 2;
  };
  draw([]);
  const no = searchNo;
  const lows = await Promise.all(mine.map((date) => searchFlights({ to: s.to, date }).then((r) => cheapest(r.flights.filter(fits)), () => undefined)));
  if (no === searchNo && mine === week) draw(lows);
}

function drawResults() {
  const t = T(), wrap = $('lanes'), one = lane(flights, 1), two = lane(flights, 2);
  wrap.setAttribute('aria-busy', phase === 'loading');
  const noRoute = phase === 'done' && !flights.length, broken = phase === 'failed' || noRoute;
  wrap.hidden = broken; $('fork').hidden = broken; $('tools').hidden = broken; $('work').hidden = s.to !== 'DOH';
  document.body.classList.toggle('bare', broken);

  const notes = [];
  const note = (text, btn, act, kind = '') => notes.push(`<div class="notice ${kind}"><p>${text}</p>${btn ? `<button class="second" type="button" data-act="${act}">${btn}</button>` : ''}</div>`);
  if (!navigator.onLine || DEMO === 'offline') note(t.offline);
  if (phase === 'failed') note(t.failed, t.retry, 'retry', 'bad');
  if (missing.length) note(t.missing(missing.join(', ')), t.retry, 'retry');
  if (passed) note(t.passed);
  if (linkGone) note(t.gone);
  if (noRoute) note(`${t.noRoute(t.city[s.to], dateText(s.date))} ${t.noRouteHint}`, t.backDoha, 'doha');
  $('notices').innerHTML = notes.join('');

  $('chips').innerHTML = broken ? '' : s.only.map((k) => `<li><button type="button" data-drop="${k}"><span class="vh">${t.removeChip('')}</span>${t.chips[k]}<span aria-hidden="true">&times;</span></button></li>`).join('');
  $('filter-state').textContent = s.only.length ? t.filterOn(one.length + two.length, flights.length) : t.filterNone;
  $('filter-open').classList.toggle('on', s.only.length > 0);
  $('bag').parentElement.classList.toggle('on', s.bag > 0);
  $('filter-show').textContent = t.showN(one.length + two.length);

  const fill = (id, list, n) => {
    const low = cheapest(list), all = flights.some((f) => f.legs.length === n);
    $(`fork-${id}-p`).textContent = phase === 'loading' ? '\u00a0' : low === null ? t.none : t.from(money(low));
    $(`${id}-list`).innerHTML = phase === 'loading' ? `<ul>${shape.repeat(3)}</ul>`
      : list.length ? `<ul>${list.map(row).join('')}</ul>`
        : `<div class="empty"><p>${all ? t.laneFiltered : t.laneEmpty(dateText(s.date))}</p>${all ? `<button class="second" type="button" data-act="clear">${t.clear}</button>` : ''}</div>`;
  };
  fill('one', one, 1); fill('two', two, 2);
  reading.disconnect(); document.body.classList.remove('reading');
  if (s.open && $(`p-${s.open}`)) reading.observe($(`p-${s.open}`));
  $('status').textContent = phase === 'loading' ? t.loading : phase === 'done' && !noRoute ? t.status(one.length, two.length) : '';
}

/* On phones the sort, bag and filter bar gives its place to "Choose this flight" while an opened flight is on screen. */
const reading = new IntersectionObserver(([x]) => document.body.classList.toggle('reading', x.isIntersecting), { rootMargin: '0px 0px -25% 0px' });

function drawAll() { drawTrip(); drawDays(); drawResults(); saveAddress(); }

async function load() {
  const no = ++searchNo, wanted = s.open;
  phase = 'loading'; flights = []; missing = []; linkGone = false;
  for (const k of Object.keys(trouble)) delete trouble[k];
  drawAll();
  try {
    const r = await searchFlights({ to: s.to, date: s.date });
    if (no !== searchNo) return;
    ({ flights, missing } = r); phase = 'done';
    if (wanted && !flights.some((f) => f.id === wanted)) { s.open = null; linkGone = true; }
  } catch { if (no !== searchNo) return; phase = 'failed'; }
  drawResults(); saveAddress();
}

/* ---------- acting ---------- */
/* Redraw, then put the focus back on the control that was used. */
function keepFocus(find, draw) { draw(); const e = find && document.querySelector(find); if (e) e.focus({ preventScroll: true }); }

function toggle(id, jump) {
  const before = document.querySelector(`#f-${id} .row`).getBoundingClientRect().top;
  s.open = s.open === id && !jump ? null : id;
  keepFocus(`[data-open="${id}"]:not([data-jump])`, drawResults);
  const el = $(`f-${id}`);
  if (jump) el.scrollIntoView({ block: 'start' });
  else scrollBy(0, el.querySelector('.row').getBoundingClientRect().top - before);     // the tapped row stays under the finger
  saveAddress();
}

async function choose(id, btn) {
  const f = flights.find((x) => x.id === id);
  if (btn.getAttribute('aria-disabled') === 'true') return;
  btn.setAttribute('aria-disabled', 'true'); btn.textContent = T().checking;
  let r;
  try { r = await recheckFlight(f); } catch { btn.removeAttribute('aria-disabled'); btn.textContent = T().choose(money(price(f))); btn.closest('.panel').querySelector('.said').textContent = T().offline; return; }
  if (r.ok) { location.href = `next.html${address({ total: price(f) })}`; return; }
  if (r.soldOut) trouble[id] = 'sold';
  else { trouble[id] = { was: price(f) }; flights = flights.map((x) => (x.id === id ? r.flight : x)); }
  keepFocus(`#p-${id} .primary`, drawResults);
  document.querySelector(`#p-${id} .alert`).scrollIntoView({ block: 'center' });
}

async function share(id, btn) {
  const t = T(), f = flights.find((x) => x.id === id), said = btn.parentElement.querySelector('.said');
  const night = dep(f) < 4 * 60 ? `\n${noteText(f)}` : '';
  const text = t.shareText({
    route: t.route(t.city.KTM, t.city.DOH), date: dateText(s.date), airline: f.airline, nos: f.legs.map((l) => l.no).join(' + '),
    dep: timeText(dep(f)), arr: `${isoAt(arr(f)) !== s.date ? `${dateText(isoAt(arr(f)))} ` : ''}${timeText(arr(f))}`,
    change: (changeText(f) || t.onePlane) + night, bag: bagText(f), price: money(price(f)), people: t.people(s.people), url: location.href.split('?')[0] + address(),
  });
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); said.textContent = t.copied; } catch {
    said.innerHTML = `${t.copyThis}<textarea rows="8" readonly>${esc(text)}</textarea>`; said.querySelector('textarea').select();
  }
}

function setFilters(list) { s.only = FILTERS.filter((k) => list.includes(k)); drawResults(); drawDays(); saveAddress(); }

function openEdit(show) {
  $('edit').hidden = !show; $('edit-open').ariaExpanded = String(show);
  ['date', 'people'].forEach((k) => fieldError(k, ''));
  if (show) { $('to').value = s.to; $('date').value = s.date; $('date').min = today(); $('people').value = s.people; $('to').focus(); } else $('edit-open').focus();
}
function fieldError(id, text) { const e = $(`${id}-error`); e.hidden = !text; e.textContent = text; $(id).setAttribute('aria-invalid', Boolean(text)); }

function events() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.open) toggle(d.open, 'jump' in d);
    else if (d.choose) choose(d.choose, b);
    else if (d.share) share(d.share, b);
    else if (d.day) { s.date = d.day; passed = false; b.focus({ preventScroll: true }); load(); }
    else if (d.drop) { setFilters(s.only.filter((k) => k !== d.drop)); $('filter-open').focus({ preventScroll: true }); }
    else if (d.act === 'retry') load();
    else if (d.act === 'clear') { setFilters([]); drawTrip(); $('filter-open').focus({ preventScroll: true }); }
    else if (d.act === 'doha') { s.to = 'DOH'; load(); $('edit-open').focus(); }
  });
  $('switch').onclick = () => { s.lang = s.lang === 'en' ? 'ne' : 'en'; store.set('udaan-lang', s.lang); drawAll(); };
  $('edit-open').onclick = () => openEdit($('edit').hidden);
  $('edit-close').onclick = () => openEdit(false);
  const people = () => parseInt(neToLatin($('people').value), 10);
  $('fewer').onclick = () => { $('people').value = Math.max(1, (people() || 2) - 1); };
  $('more').onclick = () => { $('people').value = Math.min(9, (people() || 0) + 1); };
  $('edit').onsubmit = (e) => {
    e.preventDefault();
    const date = $('date').value, n = people();
    fieldError('date', validDate(date) && date >= today() ? '' : T().badDate);
    fieldError('people', n >= 1 && n <= 9 ? '' : T().badPeople);
    const bad = $('edit').querySelector('[aria-invalid="true"]');
    if (bad) { bad.focus(); return; }
    passed = false; s.to = $('to').value; s.date = date; s.people = n;
    openEdit(false); load();
  };
  $('sort').onchange = (e) => { s.sort = e.target.value; drawResults(); saveAddress(); };
  $('bag').onchange = (e) => { s.bag = Number(e.target.value); drawResults(); drawDays(); saveAddress(); };
  $('filter-open').onclick = () => { drawTrip(); $('filters').showModal(); };
  $('filter-list').onchange = () => setFilters([...$('filter-list').querySelectorAll(':checked')].map((i) => i.value));
  $('filter-clear').onclick = () => { $('filter-list').querySelectorAll('input').forEach((i) => { i.checked = false; }); setFilters([]); };
  $('filters').onclick = (e) => { if (e.target === $('filters')) $('filters').close(); };
  addEventListener('online', drawResults); addEventListener('offline', drawResults);
  const seen = new IntersectionObserver((list) => list.forEach((x) => {
    if (x.target.id === 'two') { const two = x.isIntersecting; $('fork-two').ariaCurrent = two ? 'true' : null; $('fork-one').ariaCurrent = two ? null : 'true'; }
  }), { rootMargin: '-40% 0px -60% 0px' });
  $('fork-one').ariaCurrent = 'true'; seen.observe($('two'));
}
const neToLatin = (v) => v.replace(/[०-९]/g, (c) => DEVA.indexOf(c));

/* ---------- the unbuilt next page ---------- */
async function nextPage() {
  const t = T(); drawTripNext(t);
  const r = await searchFlights({ to: s.to, date: s.date }).catch(() => ({ flights: [] }));
  const f = r.flights.find((x) => x.id === s.open);
  $('back').href = `index.html${address()}`;
  $('chosen').innerHTML = f ? `<h2>${t.nextChosen}</h2><p><b>${t.route(t.city.KTM, t.city.DOH)}, ${dateText(s.date)}</b><br><span lang="en">${esc(f.airline)}</span>, ${timeText(dep(f))}<br>${changeText(f) || t.onePlane}<br>${bagText(f)}, ${t.people(s.people)}</p><p class="price"><b>${money(Number(q.get('total')) || price(f))}</b></p>` : `<p>${t.nextNone}</p>`;
}
function drawTripNext(t) {
  document.documentElement.lang = s.lang; document.title = `${t.nextTitle} | ${t.brand}`;
  document.querySelectorAll('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
}

if ($('lanes')) { events(); load(); if (s.open) requestAnimationFrame(() => $(`f-${s.open}`)?.scrollIntoView()); } else nextPage();
