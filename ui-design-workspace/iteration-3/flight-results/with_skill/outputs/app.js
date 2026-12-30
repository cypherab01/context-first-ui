/* Udaan flight results. The address holds everything (date, people, bag, filters, language), so Back, reload and shared links work. */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const FIRST_DAY = '2027-03-14';
const PARTS = ['morning', 'day', 'evening', 'night'];
const BAGS = [0, 20, 30, 40];

let q, t, found = { flights: [], silent: [] }, openRows = new Set(), status = 'loading', run = 0;

/* ---------- address ---------- */
function readAddress() {
  const p = new URLSearchParams(location.search);
  const list = (k, ok) => (p.get(k) || '').split('.').filter((x) => ok.includes(x));
  const saved = store('lang');
  const lang = p.get('lang') || saved || ((navigator.language || '').startsWith('ne') ? 'ne' : 'en');
  const people = parseInt(p.get('people'), 10), bag = parseInt(p.get('bag'), 10);
  return {
    lang: STRINGS[lang] ? lang : 'en',
    date: /^\d{4}-\d\d-\d\d$/.test(p.get('date') || '') && !isNaN(Date.parse(p.get('date'))) ? p.get('date') : FIRST_DAY,
    people: people >= 1 && people <= 9 ? people : 1,
    bag: BAGS.includes(bag) ? bag : 30,
    stops: list('stops', ['0', '1']), part: list('part', PARTS), air: list('air', Object.keys(AIRLINES)),
    noNight: p.get('nonight') === '1',
    sort: ['price', 'time', 'dep'].includes(p.get('sort')) ? p.get('sort') : 'price',
    flight: p.get('flight'), state: p.get('state'),
  };
}
function address(over = {}) {
  const s = { ...q, ...over }, p = new URLSearchParams();
  p.set('date', s.date); p.set('people', s.people); p.set('bag', s.bag);
  if (s.stops.length) p.set('stops', s.stops.join('.'));
  if (s.part.length) p.set('part', s.part.join('.'));
  if (s.air.length) p.set('air', s.air.join('.'));
  if (s.noNight) p.set('nonight', '1');
  if (s.sort !== 'price') p.set('sort', s.sort);
  if (s.flight) p.set('flight', s.flight);
  if (s.state) p.set('state', s.state);
  p.set('lang', s.lang);
  return '?' + p;
}
function remember(push) { store('last', address()); try { history[push ? 'pushState' : 'replaceState'](null, '', address()); } catch { /* opened from a file */ } }
function store(k, v) { try { if (v === undefined) return localStorage.getItem('udaan-' + k); localStorage.setItem('udaan-' + k, v); } catch { return null; } }

/* ---------- dates, money, clocks ---------- */
const day = (iso) => new Date(iso + 'T00:00:00Z');
const shift = (iso, n) => new Date(day(iso).getTime() + n * 864e5).toISOString().slice(0, 10);
const longDate = (iso, year = true) => { const d = day(iso); return `${t.days[d.getUTCDay()]}${t.lang === 'ne' ? ',' : ''} ${t.n(d.getUTCDate())} ${t.months[d.getUTCMonth()]}${year ? ' ' + t.n(d.getUTCFullYear()) : ''}`; };
const midDate = (iso) => { const d = day(iso); return `${t.days3[d.getUTCDay()]} ${t.n(d.getUTCDate())} ${t.months3[d.getUTCMonth()]}`; };
const tie = (s) => s.replace(/ /g, '\u00a0');                       // keeps “Rs 12,000” and “4 h 5 min” on one line
const money = (x) => tie(t.rs(x.toLocaleString('en-IN')));        // 1,29,600 as written in Nepal
const clockParts = (min) => { const m = ((min % 1440) + 1440) % 1440; return t.time(Math.floor(m / 60), m % 60); };
const clock = (min) => { const c = clockParts(min); return tie(c.before ? `${c.small} ${c.big}` : `${c.big} ${c.small}`); };
const dur = (min) => tie(t.dur(min));
const clockHTML = (min) => { const c = clockParts(min); const s = `<small>${c.small}</small>`; return c.before ? `${s} ${c.big}` : `${c.big} ${s}`; };
const partOf = (min) => { const h = Math.floor(min / 60) % 24; return h < 4 || h >= 20 ? 'night' : h < 12 ? 'morning' : h < 16 ? 'day' : 'evening'; };

/* Works out every clock and price of a flight once, for the bag and people chosen. */
function work(f) {
  let utc = f.dep - ZONES.KTM;
  const start = utc, stopsAt = [];
  const legs = f.legs.map(([from, to, mins, no], i) => {
    if (i) {
      const local = utc + ZONES[from], end = local + f.waits[i - 1];
      let dark = 0; for (let m = local; m < end; m += 5) if ((m % 1440) < 300) dark += 5;      // minutes between midnight and 5 am
      stopsAt.push({ at: from, wait: f.waits[i - 1], night: dark >= 180 });
      utc += f.waits[i - 1];
    }
    const leg = { from, to, mins, no, dep: utc + ZONES[from], arr: utc + mins + ZONES[to] };
    utc += mins;
    return leg;
  });
  const arr = utc + ZONES.DOH, nepal = utc + ZONES.KTM;
  const extraKg = Math.max(0, q.bag - f.kg);
  const extra = Math.round(extraKg / 10 * f.extraBag / 100) * 100;
  const each = f.fare + f.tax + extra + UDAAN_FEE;
  return { ...f, legs, stopsAt, arr, nepal, total: utc - start, arrDate: shift(f.date, Math.floor(arr / 1440)), nepalDate: shift(f.date, Math.floor(nepal / 1440)),
    extraKg, extra, each, price: each * q.people, big: q.bag ? Math.max(q.bag, f.kg) : 0, night: stopsAt.some((s) => s.night), part: partOf(f.dep) };
}
const fits = (f, skip) =>
  (skip === 'stops' || !q.stops.length || q.stops.includes(String(f.stopsAt.length))) &&
  (skip === 'part' || !q.part.length || q.part.includes(f.part)) &&
  (skip === 'air' || !q.air.length || q.air.includes(f.air)) &&
  (skip === 'night' || !q.noNight || !f.night);
const ORDER = { price: (a, b) => a.price - b.price, time: (a, b) => a.total - b.total || a.price - b.price, dep: (a, b) => a.dep - b.dep };
const filterCount = () => q.stops.length + q.part.length + q.air.length + (q.noNight ? 1 : 0);

/* ---------- the wall calendar ---------- */
let calendarStart = null;
function paintCalendar() {
  if (!calendarStart || q.date < calendarStart || q.date > shift(calendarStart, 12)) calendarStart = shift(q.date, -4);
  $('#patro').setAttribute('aria-label', `${t.stripLabel}. ${t.stripNote}`);
  $('#days').innerHTML = Array.from({ length: 13 }, (_, i) => {
    const iso = shift(calendarStart, i), d = day(iso), bs = toBS(iso), on = iso === q.date;
    const direct = (on && q.state === 'none' ? [] : flightsOn(iso)).map(work).filter((f) => !f.stopsAt.length).map((f) => f.price);
    const price = direct.length ? money(Math.min(...direct)) : t.noFlightDay;
    const month = bs ? BS_NAMES.ne[bs.m] : '';
    const spoken = `${longDate(iso)}${bs ? `, ${BS_NAMES[t.lang][bs.m]} ${t.n(bs.d)}` : ''}, ${price}`;
    return `<li><a class="leaf${d.getUTCDay() === 6 ? ' sat' : ''}" href="${esc(address({ date: iso, flight: null }))}" data-date="${iso}"${on ? ' aria-current="date"' : ''} aria-label="${esc(spoken)}">
      <span class="leaf-top">${on && bs ? `<span lang="ne">${month} ${deva(bs.y)}</span>` : t.days3[d.getUTCDay()]}</span>
      <span class="leaf-num" lang="ne">${bs ? deva(bs.d) : d.getUTCDate()}</span>
      <span class="leaf-ad">${on ? midDate(iso) : (bs && bs.d === 1 ? `<span lang="ne">${month}</span>, ` : '') + `${t.n(d.getUTCDate())} ${t.months3[d.getUTCMonth()]}`}</span>
      <span class="leaf-price">${on && direct.length ? t.straightPrice(price) : price}</span></a></li>`;
  }).join('');
  const strip = $('#patro'), now = $('[aria-current]', strip);
  strip.scrollLeft = now.offsetLeft - (strip.clientWidth - now.offsetWidth) / 2;
}

/* ---------- one flight ---------- */
const miniLeaf = (iso) => `<span class="mini-leaf">${midDate(iso)}</span>`;
function pathHTML(f) {
  const seg = [];
  f.legs.forEach((l, i) => {
    if (i) seg.push(`<i class="wait" style="flex-grow:${f.waits[i - 1]}"></i>`);
    seg.push(`<i class="fly" style="flex-grow:${l.mins}"></i>`);
  });
  return `<span class="path"><span class="dur">${dur(f.total)}</span><span class="line" aria-hidden="true">${seg.join('')}</span><span class="via">${f.stopsAt.length ? f.stopsAt.map((s) => t.place[s.at]).join(', ') : t.noChange}</span></span>`;
}
/* A flight at 1:20 am on Sunday means going to the airport on Saturday evening. The classic way to miss a plane. */
const nightText = (f) => t.nightDeparture(t.days[day(shift(f.date, -1)).getUTCDay()], clock(f.dep - 180));
function rowHTML(f, mark) {
  const air = AIRLINES[f.air][t.lang], open = openRows.has(f.id), notes = [];
  if (f.dep < 240) notes.push(nightText(f));
  f.stopsAt.forEach((s) => notes.push((s.night ? t.nightWait : t.wait)(t.place[s.at], dur(s.wait))));
  return `<li class="flight" id="f-${f.id}">
    ${mark ? `<p class="mark">${mark}</p>` : ''}
    <div class="who"><h3>${air}</h3><button type="button" class="more" data-more="${f.id}" aria-expanded="${open}" aria-controls="d-${f.id}" aria-label="${esc(t.detailsOf(air + ' ' + clock(f.dep)))}">${open ? t.hide : t.details}</button></div>
    <div class="trip">
      <p class="end"><span class="time">${clockHTML(f.dep)}</span><span class="place">${t.place.KTM}</span></p>
      ${pathHTML(f)}
      <p class="end last"><span class="time">${clockHTML(f.arr)}</span><span class="arrival">${f.arrDate !== f.date ? miniLeaf(f.arrDate) : ''}<span class="place">${t.place.DOH}</span></span><span class="home">${t.inNepal(clock(f.nepal))}</span></p>
    </div>
    ${notes.length ? `<div class="notes">${notes.map((n, i) => `<p class="${f.night || (f.dep < 240 && !i) ? 'warn' : ''}">${n}</p>`).join('')}</div>` : ''}
    <div class="buy">
      <p class="cost"><strong>${money(f.price)}</strong><span>${t.forPeople(q.people)}, ${t.withTax}</span><span>${t.bagRow(f.big, f.hand)}</span></p>
      <button type="button" class="go" data-choose="${f.id}" aria-label="${esc(t.chooseOf(air, clock(f.dep), money(f.price)))}">${t.choose}</button>
    </div>
    <div class="inside" id="d-${f.id}"${open ? '' : ' hidden'}>${open ? insideHTML(f) : ''}</div>
  </li>`;
}
function insideHTML(f) {
  const at = f.dep - 180, steps = []; let shown = f.date;
  const dated = (min) => { const iso = shift(f.date, Math.floor(min / 1440)), leaf = iso !== shown ? miniLeaf(iso) : ''; shown = iso; return leaf; };   // a leaf each time the day turns
  steps.push([clock(at), dated(at), t.beAt, t.beAtSub]);
  f.legs.forEach((l, i) => {
    if (i) steps.push(['', '', t.waitHere(dur(f.waits[i - 1])), t.waitHelp]);
    steps.push([clock(l.dep), dated(l.dep), t.leave(t.place[l.from]), `${t.airport[l.from]}. ${t.onBoard(l.no, dur(l.mins))}`]);
  });
  steps.push([clock(f.arr), dated(f.arr), t.arrive(t.place.DOH), `${t.airport.DOH}. ${t.nepalClock(clock(f.nepal))}`]);
  return `<ol class="steps">${steps.map(([time, leaf, head, sub]) => `<li><span class="when">${time}${leaf}</span><span class="what"><b>${head}</b><span>${sub}</span></span></li>`).join('')}</ol>
    <div class="rules"><div><h4>${t.bagsTitle}</h4><p>${bagText(f)}</p></div>
    <div><h4>${t.plansTitle}</h4><p>${t.changeRule(money(f.change))}</p><p>${t.cancelRule(money(f.cancel))}</p></div></div>`;
}
const bagText = (f) => (!q.bag ? t.handOnly(f.hand, f.kg) : t.bagIncl(f.big, f.hand) + (f.extraKg ? ' ' + t.bagAdded(q.bag, f.kg, money(f.extra)) : ''));

/* ---------- results ---------- */
function paintResults() {
  const box = $('#results'), all = found.flights.map(work), list = all.filter((f) => fits(f)).sort(ORDER[q.sort]);
  paintChips();
  if (status === 'loading') { box.innerHTML = `<p class="loading">${t.loading}</p><div class="bones" aria-hidden="true"><i></i><i></i><i></i></div>`; return; }
  if (status === 'failed') { box.innerHTML = emptyHTML(t.failTitle, t.failText, `<button type="button" class="go" data-retry>${t.retry}</button>`); return; }
  if (!all.length) {
    box.innerHTML = emptyHTML(t.noneTitle(longDate(q.date, false)), t.noneText,
      `<a class="go" href="${esc(address({ date: shift(q.date, -1), state: null }))}" data-date="${shift(q.date, -1)}">${t.prevDay}</a><a class="go" href="${esc(address({ date: shift(q.date, 1), state: null }))}" data-date="${shift(q.date, 1)}">${t.nextDay}</a>`);
    return;
  }
  if (!list.length) { box.innerHTML = emptyHTML(t.filteredTitle, t.filteredText(all.length), `<button type="button" class="go" data-clear>${t.clear}</button>`); return; }

  const direct = list.filter((f) => !f.stopsAt.length), one = list.filter((f) => f.stopsAt.length);
  const least = (a) => a.reduce((m, f) => (!m || f.price < m.price ? f : m), null);
  const cheapest = least(all), cheapestDirect = least(all.filter((f) => !f.stopsAt.length));
  const markFor = (f) => (f.id === cheapest.id ? (f.night ? t.lowAll : f.stopsAt.length ? t.lowAllDay : t.lowAllDirect) : cheapestDirect && f.id === cheapestDirect.id ? t.lowDirect : '');
  const rows = (a) => `<ul class="flights">${a.map((f) => rowHTML(f, markFor(f))).join('')}</ul>`;
  const jump = direct.length && one.length && least(one).price < least(direct).price ? `<a href="#one-change">${t.toOneStop(money(least(one).price))}</a>` : '';
  const silent = found.silent.map((a) => `<p class="silent"><span>${t.silent(AIRLINES[a][t.lang])}</span><button type="button" data-ask="${a}">${t.ask}</button></p>`).join('');

  box.innerHTML =
    (direct.length ? `<section aria-labelledby="straight"><div class="group"><h2 id="straight">${t.directTitle}</h2><p>${t.directSub(direct.length)} ${jump}</p></div>${rows(direct)}</section>` + workHTML() : '') +
    (one.length ? `<section aria-labelledby="one-change"><div class="group"><h2 id="one-change" tabindex="-1">${t.oneTitle}</h2><p>${t.oneSub(one.length)}</p></div>${rows(one)}</section>` : '') +
    silent + (direct.length ? '' : workHTML());
}
const emptyHTML = (h, p, act) => `<div class="empty"><h2>${h}</h2><p>${p}</p><div class="acts">${act}</div></div>`;
const workHTML = () => `<section class="work" aria-labelledby="work-title"><h2 id="work-title">${t.workTitle}</h2>
  <p><b>${t.workAskB}</b> ${t.workAsk}</p><p><b>${t.workPermitB}</b> ${t.workPermit} <a href="https://dofe.gov.np" rel="noopener">${t.workLink}</a></p></section>`;

/* ---------- filters ---------- */
function filterForm() {
  const all = found.flights.map(work), n = (key, test) => all.filter((f) => fits(f, key) && test(f)).length;
  const box = (name, value, label, count, on) => `<label class="tick"><input type="checkbox" name="${name}" value="${value}"${on ? ' checked' : ''}><span>${label}</span><span class="num">${t.n(count)}</span></label>`;
  const airlines = [...new Set(all.map((f) => f.air))];
  return `<form id="filters"><fieldset><legend>${t.order}</legend>${['price', 'time', 'dep'].map((s) => `<label class="tick"><input type="radio" name="sort" value="${s}"${q.sort === s ? ' checked' : ''}><span>${t.sort[s]}</span></label>`).join('')}</fieldset>
    <fieldset><legend>${t.stops}</legend>${box('stops', '0', t.stop0, n('stops', (f) => !f.stopsAt.length), q.stops.includes('0'))}${box('stops', '1', t.stop1, n('stops', (f) => f.stopsAt.length), q.stops.includes('1'))}
      <label class="tick"><input type="checkbox" name="nonight" value="1"${q.noNight ? ' checked' : ''}><span>${t.noNight}</span></label></fieldset>
    <fieldset><legend>${t.when}</legend>${PARTS.map((p) => box('part', p, t.part[p], n('part', (f) => f.part === p), q.part.includes(p))).join('')}</fieldset>
    <fieldset><legend>${t.airline}</legend>${airlines.map((a) => box('air', a, AIRLINES[a][t.lang], n('air', (f) => f.air === a), q.air.includes(a))).join('')}</fieldset></form>`;
}
const wide = matchMedia('(min-width: 60rem)');
function paintFilters() {
  const focus = document.activeElement && document.activeElement.closest('#filters') ? [document.activeElement.name, document.activeElement.value] : null;
  const shown = found.flights.map(work).filter((f) => fits(f)).length, sheet = $('#filter-sheet');
  const ready = status === 'ready' && found.flights.length;
  $('#open-filter').hidden = !ready;
  if (wide.matches && sheet.open) sheet.close();
  $('#side').innerHTML = wide.matches && ready ? `<h2 class="visually-hidden">${t.filterTitle}</h2>` + filterForm() : '';
  const scroll = $('.sheet-body', sheet) ? $('.sheet-body', sheet).scrollTop : 0;
  sheet.innerHTML = wide.matches ? '' : `<div class="sheet-head"><h2 id="filter-title">${t.filterTitle}</h2><button type="button" class="more" data-close>${t.close}</button></div>
    <div class="sheet-body">${filterForm()}</div>
    <div class="sheet-foot">${filterCount() ? `<button type="button" class="quiet" data-clear>${t.clear}</button>` : ''}<button type="button" class="go" data-close>${t.show(shown)}</button></div>`;
  if (!wide.matches) $('.sheet-body', sheet).scrollTop = scroll;
  if (focus) { const el = document.querySelector(`#filters [name="${focus[0]}"][value="${focus[1]}"]`); if (el) el.focus(); }
  const c = $('#filter-count'); c.hidden = !filterCount(); c.textContent = t.n(filterCount());
}
function paintChips() {
  const chips = [];
  q.stops.forEach((s) => chips.push(['stops', s, s === '0' ? t.stop0 : t.stop1]));
  if (q.noNight) chips.push(['nonight', '1', t.noNight]);
  q.part.forEach((p) => chips.push(['part', p, t.part[p]]));
  q.air.forEach((a) => chips.push(['air', a, AIRLINES[a][t.lang]]));
  const el = $('#chips'); el.hidden = !chips.length || status !== 'ready';
  el.innerHTML = chips.map(([k, v, l]) => `<button type="button" data-unfilter="${k}:${v}" aria-label="${esc(t.remove(l))}">${l} <span aria-hidden="true">×</span></button>`).join('') + (chips.length && found.flights.map(work).some((f) => fits(f)) ? `<button type="button" class="plain" data-clear>${t.clear}</button>` : '');
}
function filtersChanged() { remember(false); paintResults(); paintFilters(); const n = found.flights.map(work).filter((f) => fits(f)).length; $('#say').textContent = t.found(n); }

/* ---------- change the search ---------- */
function openEdit() {
  const s = $('#edit-sheet');
  s.innerHTML = `<form method="dialog" id="edit-form"><div class="sheet-head"><h2 id="edit-title">${t.editTitle}</h2><button type="button" class="more" data-close>${t.close}</button></div>
    <div class="sheet-body"><p class="fixed-route">${t.route}</p>
      <p class="field"><label for="e-date">${t.date}</label><input type="date" id="e-date" value="${q.date}" min="${today()}" required><span class="hint" id="e-echo">${bothDates(q.date)}</span></p>
      <div class="field"><span class="label" id="e-who">${t.who}</span><div class="stepper" role="group" aria-labelledby="e-who"><button type="button" data-step="-1" aria-label="${t.fewer}">−</button><output id="e-people" data-n="${q.people}">${t.n(q.people)}</output><button type="button" data-step="1" aria-label="${t.more}">+</button></div><p class="hint" id="e-max" role="status"></p></div>
      <fieldset class="field"><legend>${t.bagQ}</legend><p class="hint">${t.bagHelp}</p><div class="pick">${BAGS.map((b) => `<label><input type="radio" name="bag" value="${b}"${q.bag === b ? ' checked' : ''}><span>${t.bagOpt(b)}</span></label>`).join('')}</div></fieldset>
      <p><a href="next.html?what=search&amp;lang=${q.lang}">${t.otherRoute}</a></p></div>
    <div class="sheet-foot"><button type="submit" class="go">${t.update}</button></div></form>`;
  s.showModal();
}
const bothDates = (iso) => { const bs = toBS(iso); return longDate(iso) + (bs ? ` (${BS_NAMES[t.lang][bs.m]} ${t.n(bs.d)}, ${t.n(bs.y)})` : ''); };
const today = () => { const d = new Date(Date.now() + 345 * 6e4); return d.toISOString().slice(0, 10); };

/* ---------- check before going on ---------- */
async function openCheck(id, button) {
  const base = found.flights.find((f) => f.id === id), old = work(base), s = $('#check-sheet');
  button.setAttribute('aria-busy', 'true'); $('#say').textContent = t.checking;
  let answer; try { answer = await confirmFlight(base, q.state); } catch { answer = { ok: true, fare: base.fare }; }
  button.removeAttribute('aria-busy');
  if (!answer.ok) {
    found.flights = found.flights.filter((f) => f.id !== id);
    s.innerHTML = `<div class="sheet-head"><h2 id="check-title">${t.soldTitle}</h2></div><div class="sheet-body"><p>${t.soldText}</p></div><div class="sheet-foot"><button type="button" class="go" data-close>${t.back}</button></div>`;
    s.showModal(); paintResults(); paintFilters(); return;
  }
  const changed = answer.fare !== base.fare; base.fare = answer.fare;
  const f = work(base), air = AIRLINES[f.air][t.lang], bs = toBS(f.date), at = f.dep - 180;
  const x = (v) => (q.people > 1 ? ` <span class="mult">${t.times(q.people)}</span>` : '');
  const share = location.href.split('?')[0] + address({ flight: f.id, state: null });
  s.innerHTML = `<div class="sheet-head"><h2 id="check-title">${t.checkTitle}</h2><button type="button" class="more" data-close>${t.close}</button></div>
    <div class="sheet-body">
      ${changed ? `<p class="alert" role="alert">${t.priceUp(money(old.price), money(f.price))}</p>` : ''}
      <div class="ticket-day">${bs ? `<div class="leaf big" aria-hidden="true"><span class="leaf-top" lang="ne">${BS_NAMES.ne[bs.m]} ${deva(bs.y)}</span><span class="leaf-num" lang="ne">${deva(bs.d)}</span></div>` : ''}
        <div><p class="when-big">${longDate(f.date)}</p><p>${t.route}, ${clock(f.dep)}</p></div></div>
      ${f.dep < 240 ? `<p class="warn">${nightText(f)}</p>` : ''}
      <p>${t.checkLead(`${air} ${f.legs.map((l) => l.no).join(', ')}`)}</p>
      <dl class="facts">
        <div><dt>${t.atAirport}</dt><dd><b>${clock(at)}, ${longDate(at < 0 ? shift(f.date, -1) : f.date, false)}</b></dd></div>
        <div><dt>${t.leaves}</dt><dd>${clock(f.dep)}, ${t.airport.KTM}</dd></div>
        ${f.stopsAt.map((p) => `<div><dt>${t.changes}</dt><dd>${(p.night ? t.nightWait : t.wait)(t.place[p.at], dur(p.wait))}</dd></div>`).join('')}
        <div><dt>${t.arrives}</dt><dd>${clock(f.arr)}, ${longDate(f.arrDate, false)}, ${t.airport.DOH}</dd></div>
        <div><dt>${t.bag}</dt><dd>${t.bagRow(f.big, f.hand)}</dd></div>
        <div><dt>${t.plansTitle}</dt><dd>${t.changeRule(money(f.change))} ${t.cancelRule(money(f.cancel))}</dd></div>
      </dl>
      <table class="sum"><caption class="visually-hidden">${t.total}</caption><tbody>
        <tr><th scope="row">${t.fare}${x()}</th><td>${money(f.fare * q.people)}</td></tr>
        <tr><th scope="row">${t.tax}${x()}</th><td>${money(f.tax * q.people)}</td></tr>
        ${f.extra ? `<tr><th scope="row">${t.bagLine(f.extraKg)}${x()}</th><td>${money(f.extra * q.people)}</td></tr>` : ''}
        <tr><th scope="row">${t.fee}${x()}</th><td>${money(UDAAN_FEE * q.people)}</td></tr></tbody>
        <tfoot><tr><th scope="row">${t.total}</th><td>${money(f.price)}</td></tr></tfoot></table>
      <p class="papers">${t.workShort}</p>
      <p class="small">${t.sample}</p>
      <p id="shared" role="status"></p>
    </div>
    <div class="sheet-foot"><button type="button" class="quiet" data-share="${esc(share)}" data-text="${esc(t.shareText(`${air} ${f.legs[0].no}`, longDate(f.date), clock(f.dep), money(f.price)))}">${t.share}</button>
      <a class="go" href="next.html?what=names&amp;flight=${f.id}&amp;lang=${q.lang}">${changed ? t.takeNew(money(f.price)) : t.next}</a></div>`;
  s.showModal();
  if (changed) { paintResults(); }
}
async function share(b) {
  const text = b.dataset.text, url = b.dataset.share, say = $('#shared');
  if (navigator.share) { try { await navigator.share({ text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); say.textContent = t.copied; }
  catch { say.innerHTML = `${t.copyFail} <textarea readonly rows="3">${esc(text + '\n' + url)}</textarea>`; $('textarea', say).select(); }
  say.scrollIntoView({ block: 'nearest' });
}

/* ---------- whole page ---------- */
function paintFrame() {
  t = STRINGS[q.lang];
  document.documentElement.lang = q.lang;
  document.title = t.pageTitle(longDate(q.date));
  document.querySelectorAll('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
  const l = $('#lang'); l.textContent = t.other; l.lang = l.hreflang = t.otherLang; l.href = address({ lang: t.otherLang });
  $('#route').textContent = t.route;
  $('#summary').innerHTML = `<b>${longDate(q.date)}</b><span>${t.people(q.people)}, ${t.oneWay}, ${t.bagShort(q.bag)}</span>`;
  $('#foot').innerHTML = `<p class="person">${t.phoneLead} <a href="tel:+97710000000">${t.phone}</a><span>${t.phoneHours}</span></p><p>${t.licence}</p><p>${t.sample}</p>`;
  net();
}
function net() { const o = $('#offline'); o.hidden = navigator.onLine !== false; o.textContent = o.hidden ? '' : t.offline; }

async function search() {
  store('last', address());
  const me = ++run; status = 'loading'; found = { flights: [], silent: [] };
  paintFrame(); paintCalendar();
  const slow = setTimeout(() => { if (me === run) { paintResults(); paintFilters(); } }, 120);   // no flash of grey for quick answers
  try { const r = await searchFlights(q.date, q.state); if (me !== run) return; found = r; status = 'ready'; }
  catch { if (me !== run) return; status = 'failed'; }
  clearTimeout(slow);
  if (q.flight && found.flights.some((f) => f.id === q.flight)) openRows.add(q.flight);
  paintResults(); paintFilters();
  $('#say').textContent = status === 'ready' ? t.found(found.flights.length) : '';
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('a, button'); if (!el) { if (e.target.matches('dialog') && !$('#edit-form', e.target)) e.target.close(); return; }
  const d = el.dataset;
  if (d.date && !e.metaKey && !e.ctrlKey) {
    e.preventDefault(); if (d.date === q.date && status === 'ready' && found.flights.length) return;
    q.date = d.date; q.flight = null; if (q.state === 'none') q.state = null; openRows.clear(); remember(true);
    search().then(() => { const now = $('#patro [aria-current]'); if (now) now.focus({ preventScroll: true }); });
  } else if (el.id === 'lang') { e.preventDefault(); q.lang = t.otherLang; store('lang', q.lang); remember(false); paintFrame(); paintCalendar(); paintResults(); paintFilters(); }
  else if (d.more) {
    const id = d.more, open = !openRows.has(id), panel = $('#d-' + id); open ? openRows.add(id) : openRows.delete(id);
    el.setAttribute('aria-expanded', open); el.textContent = open ? t.hide : t.details;
    panel.innerHTML = open ? insideHTML(work(found.flights.find((f) => f.id === id))) : ''; panel.hidden = !open;
  } else if (d.choose) { if (el.getAttribute('aria-busy') !== 'true') openCheck(d.choose, el); }
  else if ('close' in d) el.closest('dialog').close();
  else if (el.id === 'edit') openEdit();
  else if (el.id === 'open-filter') $('#filter-sheet').showModal();
  else if ('clear' in d) { q.stops = []; q.part = []; q.air = []; q.noNight = false; filtersChanged(); }
  else if (d.unfilter) { const [k, v] = d.unfilter.split(':'); if (k === 'nonight') q.noNight = false; else q[k] = q[k].filter((x) => x !== v); filtersChanged(); }
  else if ('retry' in d) { q.state = null; remember(false); search(); }
  else if (d.ask) { q.state = null; remember(false); searchFlights(q.date).then((r) => { found = r; paintResults(); paintFilters(); $('#say').textContent = t.askedNew(AIRLINES[d.ask][t.lang]); const row = found.flights.find((f) => f.air === d.ask); if (row) $(`#f-${row.id} .more`).focus(); }); }
  else if (d.step) { const o = $('#e-people'), n = +o.dataset.n + +d.step; $('#e-max').textContent = n > 9 ? t.maxPeople : ''; if (n >= 1 && n <= 9) { o.dataset.n = n; o.textContent = t.n(n); } }
  else if (d.share) share(el);
});
document.addEventListener('input', (e) => { if (e.target.id === 'e-date') $('#e-echo').textContent = e.target.value ? bothDates(e.target.value) : ''; });
document.addEventListener('change', (e) => {
  if (!e.target.closest('#filters')) return;
  const f = new FormData(e.target.form);
  q.sort = f.get('sort'); q.stops = f.getAll('stops'); q.part = f.getAll('part'); q.air = f.getAll('air'); q.noNight = f.has('nonight');
  filtersChanged();
});
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'edit-form') return;
  const f = new FormData(e.target);
  q.people = +$('#e-people').dataset.n; q.bag = +f.get('bag'); q.date = $('#e-date').value || q.date; q.flight = null; openRows.clear();
  remember(true); search();
});
addEventListener('popstate', () => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); q = readAddress(); openRows.clear(); search(); });
addEventListener('online', net); addEventListener('offline', net);
wide.addEventListener('change', () => { paintFilters(); });

q = readAddress();
search().then(() => { if (q.flight) { const row = $('#f-' + q.flight); if (row) row.scrollIntoView({ block: 'start' }); } });
