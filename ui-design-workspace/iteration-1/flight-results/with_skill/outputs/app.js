'use strict';

/* ---------- state: the address bar is the source, so Back, reload and shared links all work ---------- */

const DEFAULTS = { from: 'KTM', to: 'DOH', date: '2027-03-14', adults: 1, sort: 'price', bag30: false, day: false };
const $ = (id) => document.getElementById(id);
const LIMIT = 4;            // flights with a change shown before "Show more"

let search, lang, data = null, showAll = false, busy = 0, failed = false, lastDays = null;

function readUrl() {
  const q = new URLSearchParams(location.search);
  const pick = (k, list) => (list.includes(q.get(k)) ? q.get(k) : DEFAULTS[k]);
  const adults = Number(q.get('adults'));
  search = {
    from: pick('from', FROM), to: pick('to', TO),
    date: /^\d{4}-\d\d-\d\d$/.test(q.get('date') || '') && !isNaN(Date.parse(q.get('date'))) ? q.get('date') : DEFAULTS.date,
    adults: Number.isInteger(adults) && adults >= 1 && adults <= 9 ? adults : 1,
    sort: pick('sort', ['price', 'early', 'short']), bag30: q.get('bag30') === '1', day: q.get('day') === '1',
  };
  lang = q.get('lang') || remembered() || (/^ne\b/.test(navigator.language) ? 'ne' : 'en');
  if (!TEXT[lang]) lang = 'en';
}
function remembered() { try { return localStorage.getItem('udaan-lang'); } catch { return null; } }

function urlFor(change = {}) {
  const s = { ...search, lang, ...change }, q = new URLSearchParams();
  for (const k of ['from', 'to', 'date', 'adults']) q.set(k, s[k]);
  if (s.sort !== 'price') q.set('sort', s.sort);
  if (s.bag30) q.set('bag30', '1');
  if (s.day) q.set('day', '1');
  q.set('lang', s.lang);
  if (SHOW) q.set('show', SHOW);
  return '?' + q;
}

/* ---------- words, numbers, dates ---------- */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const digits = (s) => (lang === 'ne' ? String(s).replace(/\d/g, (d) => '०१२३४५६७८९'[d]) : String(s));
const t = (key, v = {}) => TEXT[lang][key].replace(/\{(\w+)\}/g, (_, k) => v[k]);
const place = (code) => PLACES[code][lang];
const money = (n) => (lang === 'ne' ? 'रु ' : 'Rs ') + digits(n.toLocaleString('en-IN'));
const people = (n) => (n === 1 ? t('people1') : t('people', { n: digits(n) }));

const DAY = 864e5, toDay = (iso) => Date.parse(iso) / DAY;
const parts = (day) => { const d = new Date(day * DAY); return { w: d.getUTCDay(), d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear() }; };
const iso = (day) => new Date(day * DAY).toISOString().slice(0, 10);

function bs(day) {
  for (const m of BS_MONTHS) { const n = day - toDay(m.start); if (n >= 0 && n < m.days) return { d: n + 1, month: m[lang], monthNe: m.ne, year: m.year }; }
  return null;
}
// Nepali pages lead with the Nepali date. The other calendar stays in Latin figures, as printed on tickets and visas.
function fullDate(day, year) {
  const p = parts(day), b = bs(day);
  if (lang === 'en') return `${NAMES.en.week[p.w]} ${p.d} ${NAMES.en.month[p.m]}${year ? ' ' + p.y : ''}`;
  const ad = `${p.d} ${NAMES.en.month[p.m]}${year || !b ? ' ' + p.y : ''}`;
  return b ? `${NAMES.ne.week[p.w]}, ${digits(b.d)} ${b.month} (${ad})` : `${NAMES.ne.week[p.w]}, ${ad}`;
}
function shortDate(day) {
  const p = parts(day), b = bs(day);
  if (lang === 'en') return `${NAMES.en.weekShort[p.w]} ${p.d} ${NAMES.en.month[p.m]}`;
  return b ? `${NAMES.ne.week[p.w]}, ${digits(b.d)} ${b.month}` : `${NAMES.ne.week[p.w]}, ${p.d} ${NAMES.en.month[p.m]}`;
}
const weekday = (day) => NAMES[lang].week[parts(day).w];

const pad = (n) => String(n).padStart(2, '0');
function clock(min) {
  const m = ((min % 1440) + 1440) % 1440, h = Math.floor(m / 60), h12 = h % 12 || 12, mm = pad(m % 60);
  if (lang === 'en') return `${h12}:${mm} ${h < 12 ? 'am' : 'pm'}`;
  const part = h < 4 ? 'राति' : h < 12 ? 'बिहान' : h < 16 ? 'दिउँसो' : h < 20 ? 'बेलुका' : 'राति';
  return `${part} ${digits(`${h12}:${mm}`)}`;
}
const clock24 = (min) => { const m = ((min % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; };
function span(min) {
  const h = Math.floor(min / 60), m = min % 60;
  return !h ? t('m', { m: digits(m) }) : m ? t('hm', { h: digits(h), m: digits(m) }) : t('h', { h: digits(h) });
}

/* ---------- one flight, worked out from departure and minutes so times can never disagree ---------- */

function plan(f) {
  const [h, m] = f.dep.split(':').map(Number), day0 = toDay(f.date), home = PLACES[f.from].tz;
  const at = (minNepal, code) => { const local = minNepal - home + PLACES[code].tz; return { min: local, day: day0 + Math.floor(local / 1440) }; };
  const dep = h * 60 + m, direct = f.legs.length === 1;
  const landVia = direct ? null : dep + f.legs[0], leaveVia = direct ? null : landVia + f.wait;
  const land = direct ? dep + f.legs[0] : leaveVia + f.legs[1];
  const reach = at(dep - AIRPORT_EARLY, f.from);
  // Overnight: the wait covers 2 am at the airport where it happens.
  let night = false;
  if (!direct) { const a = at(landVia, f.via).min, b = at(leaveVia, f.via).min; for (let two = 120; two < b; two += 1440) if (two >= a) night = true; }
  return { direct, dep: at(dep, f.from), reach, landVia: direct ? null : at(landVia, f.via), leaveVia: direct ? null : at(leaveVia, f.via),
    land: at(land, f.to), landHome: at(land, f.from), total: land - dep, night: night && f.wait >= 300 };
}

const isDay = (f) => f.dep >= '06:00' && f.dep < '20:00';
const keep = (f) => (!search.bag30 || f.bag >= 30) && (!search.day || isDay(f));
const order = { price: (a, b) => a.price - b.price || a.p.total - b.p.total, early: (a, b) => a.p.dep.min - b.p.dep.min, short: (a, b) => a.p.total - b.p.total };

/* ---------- drawing ---------- */

const ARROW = '<svg viewBox="0 0 16 10" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M0 5h14M10.5 1.5 14 5l-3.5 3.5"/></svg>';

function drawFrame() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  $('edit').textContent = t($('search').hidden ? 'edit' : 'editClose');
  $('lang').textContent = lang === 'en' ? 'नेपाली' : 'English';
  $('lang').lang = lang === 'en' ? 'ne' : 'en';
  $('days-nav').setAttribute('aria-label', t('daysLabel'));
  $('ways').setAttribute('aria-label', t('waysLabel'));
  $('tools').setAttribute('aria-label', t('toolsLabel'));

  const day = toDay(search.date), names = { from: place(search.from), to: place(search.to) };
  $('route').textContent = t('route', names);
  $('tripline').textContent = t('tripline', { date: fullDate(day, true), people: people(search.adults) });
  document.title = t('title', { ...names, date: fullDate(day) });

  const options = (codes, now) => codes.map((c) => `<option value="${c}"${c === now ? ' selected' : ''}>${place(c)} (${c})</option>`).join('');
  $('from').innerHTML = options(FROM, search.from);
  $('to').innerHTML = options(TO, search.to);
  $('adults').innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<option value="${n}"${n === search.adults ? ' selected' : ''}>${digits(n)}</option>`).join('');
  $('date').value = search.date;
  $('search-lang').value = lang;
  dateHint();

  $('sort').value = search.sort;
  $('bag30').checked = search.bag30;
  $('day').checked = search.day;
  $('offline').textContent = t('offline');

  $('side').innerHTML = work('h2', 'h3') + `<section><h2>${t('helpHead')}</h2><p>${t('help')}</p>${phone()}</section>`;
  $('foot').innerHTML = `<p>${t('footAbout')} ${t('licence')}: ${SITE.licence ? esc(SITE.licence) : `<span class="gapmark">${t('licenceGap')}</span>`}</p>`;
}

const phone = () => (SITE.phone
  ? `<a class="phone" href="tel:${esc(SITE.phone.replace(/[^\d+]/g, ''))}">${esc(SITE.phone)}</a>${SITE.hours ? `<p>${esc(SITE.hours)}</p>` : ''}`
  : `<p class="phone"><span class="gapmark">${t('phoneGap')}</span></p>`);

function work(h, sub) {
  const country = PLACES[search.to].country;
  if (!country) return '';
  return `<section class="work"><${h}>${t('workHead', { country: country[lang] })}</${h}>
    <${sub}>${t('workPermitHead')}</${sub}><p>${t('workPermit')}</p>
    <${sub}>${t('workPaysHead')}</${sub}><p>${t('workPays')}</p></section>`;
}

function dateHint() {
  const v = $('date').value, b = v ? bs(toDay(v)) : null;
  $('date-ne').textContent = b ? t('dateNe', { bs: `${digits(b.d)} ${b.month} ${digits(b.year)}` }) : '';
}

function drawDays() {
  // While prices load, the days are already there, so nothing jumps and another day can be picked.
  const known = data ? data.days : (lastDays || [-3, -2, -1, 0, 1, 2, 3].map((n) => ({ date: iso(toDay(search.date) + n), offers: null })));
  if (data) lastDays = data.days.map((d) => ({ date: d.date, offers: null }));
  // Same filters as the list, so the price on a day is one you will find when you open it.
  const days = known.map((d) => { if (!d.offers) return { date: d.date }; const p = d.offers.filter(keep).map((f) => f.price); return { date: d.date, low: p.length ? Math.min(...p) : null }; });
  const min = Math.min(...days.map((d) => d.low || Infinity));
  $('days').innerHTML = days.map(({ date, low }) => {
    const day = toDay(date), p = parts(day), b = bs(day), here = date === search.date;
    const ad = `${p.d} ${NAMES.en.monthShort[p.m]}`, neDate = b && `${String(b.d).replace(/\d/g, (x) => '०१२३४५६७८९'[x])} ${b.monthNe}`;
    const [num, mon, other, otherLang] = lang === 'ne' && b ? [digits(b.d), b.month, ad, 'en'] : [p.d, NAMES.en.monthShort[p.m], neDate || '', 'ne'];
    return `<li class="${p.w === 6 ? 'sat' : ''}"><a class="cell" href="${esc(urlFor({ date }))}" data-date="${date}"${here ? ' aria-current="date"' : ''}>
      <span class="cell-top"><span>${NAMES[lang].weekShort[p.w]}</span>${low && low === min ? `<span>${t('lowest')}</span>` : ''}</span>
      <span class="cell-num"><b>${num}</b>${mon}</span>
      <span class="cell-other" lang="${otherLang}">${other}</span>
      <span class="cell-price">${low ? money(low) : low === null ? t('noFlights') : '&nbsp;'}</span></a></li>`;
  }).join('');
  const now = $('days').querySelector('[aria-current]');
  if (now) $('days').scrollLeft = now.parentElement.offsetLeft - $('days').offsetLeft - ($('days').clientWidth - now.offsetWidth) / 2;
}

function wayCell(id, name, list) {
  let price = `<span class="way-price">${t('noneHere')}</span>`, hours = '';
  if (list.length) {
    const hrs = list.map((f) => Math.round(f.p.total / 60)), a = Math.min(...hrs), b = Math.max(...hrs);
    price = `<span class="way-price">${t('fromPrice', { price: `<b>${money(Math.min(...list.map((f) => f.price)))}</b>` })}</span>`;
    hours = `<span>${a === b ? t('about', { a: digits(a) }) : t('range', { a: digits(a), b: digits(b) })}</span>`;
  }
  return `<a href="#${id}"><span class="way-name">${name}</span>${price}${hours}</a>`;
}

function facts(f) {
  const { p } = f, late = p.reach.day !== p.dep.day || p.reach.min < 240;
  const by = late ? `${clock(p.reach.min)}, ${shortDate(p.reach.day)}` : clock(p.reach.min);
  return `<dl class="facts"><div><dt>${t('bags')}</dt><dd>${t('bagsValue', { bag: digits(f.bag), hand: digits(f.hand) })}</dd></div>
    <div><dt>${t('airportBy')}</dt><dd${late ? ' class="late"' : ''}>${t('byTime', { time: by })}</dd></div></dl>`;
}

function warnings(f) {
  const { p } = f, w = [];
  if (p.reach.day !== p.dep.day) w.push(t('warnNight', { eve: weekday(p.reach.day), day: weekday(p.dep.day) }));
  else if (p.reach.min < 240) w.push(t('warnEarly', { eve: weekday(p.reach.day - 1) }));
  if (p.night) w.push(t('warnWait', { city: place(f.via) }));
  return w.map((x) => `<p class="warn">${x}</p>`).join('');
}

function row(f, longest) {
  const { p } = f, total = f.price * search.adults;
  const share = (m) => `style="width:${(100 * m / longest).toFixed(2)}%"`;
  return `<li class="row" id="${f.id}">
    <p class="times">${clock(p.dep.min)} ${ARROW}<span class="vh">${t('arrow')}</span> ${clock(p.land.min)}</p>
    <p class="price">${money(total)}</p>
    <p class="trip-line">${p.land.day !== p.dep.day ? `<span class="next-day">${t('arrives', { date: shortDate(p.land.day) })}</span><br>` : ''}${t(p.direct ? 'tripDirect' : 'tripChange', { dur: span(p.total) })}${p.direct ? '' : `<br>${t('waitIn', { wait: span(f.wait), city: place(f.via) })}`}</p>
    <p class="who">${t('forPeople', { people: people(search.adults) })}</p>
    ${p.direct ? '' : `<div class="bar" aria-hidden="true"><i ${share(f.legs[0])}></i><i class="gap" ${share(f.wait)}></i><i ${share(f.legs[1])}></i></div>`}
    <p class="air" lang="en">${esc(f.airline)}</p>
    ${facts(f)}
    <div class="pickit"><button type="button" class="go" data-flight="${f.id}" aria-label="${esc(t('chooseLabel', { airline: f.airline, time: clock(p.dep.min), price: money(total) }))}">${t('choose')}</button></div>
    ${warnings(f)}</li>`;
}

function drawList() {
  const box = $('list'), has = data && data.flights.length;
  $('ways').hidden = $('tools').hidden = !has;

  if (failed) { box.innerHTML = `<div class="empty" role="alert"><h2>${t('errorHead')}</h2><p>${t('errorText')}</p><button type="button" class="go" data-retry>${t('retry')}</button></div>`; $('count').textContent = ''; return; }
  if (!data) { box.innerHTML = `<div class="wait"><p>${t('loading')}</p><ul aria-hidden="true">${'<li class="row"><i></i><i></i><i></i></li>'.repeat(4)}</ul></div>`; $('count').textContent = t('loading'); return; }
  if (!has) {
    const v = { from: place(search.from), to: place(search.to), date: fullDate(toDay(search.date)) };
    box.innerHTML = `<div class="empty"><h2>${t('noneHead')}</h2><p>${t('noneText', v)}</p>${SAMPLE ? `<p>${t('noneSample')}</p>` : ''}<a class="go" href="${esc(urlFor({ from: 'KTM', to: 'DOH', date: '2027-03-14' }))}">${t('noneLink')}</a></div>`;
    $('count').textContent = t('noneHead'); return;
  }

  const all = data.flights.map((f) => ({ ...f, p: plan(f) })), kept = all.filter(keep).sort(order[search.sort]);
  const direct = kept.filter((f) => f.p.direct), change = kept.filter((f) => !f.p.direct);
  $('bag30-text').textContent = t('bag30', { n: digits(all.filter((f) => f.bag >= 30 && (!search.day || isDay(f))).length) });
  $('day-text').textContent = t('day', { n: digits(all.filter((f) => isDay(f) && (!search.bag30 || f.bag >= 30)).length) });
  $('count').textContent = kept.length === 1 ? t('count1') : t('count', { n: digits(kept.length) });
  $('ways').innerHTML = wayCell('direct', t('direct'), direct.map(withTotal)) + wayCell('change', t('change'), change.map(withTotal));

  const diff = PLACES[search.to].tz - PLACES[search.from].tz;
  const empty = (key) => `<p class="none">${t(key)} <button type="button" class="plain" data-clear>${t('clear')}</button></p>`;
  const longest = Math.max(1, ...change.map((f) => f.p.total)), shown = showAll ? change : change.slice(0, LIMIT), rest = change.length - shown.length;
  box.innerHTML = `
    ${data.silent.length ? `<div class="notice" role="status">${t('partial', { airline: esc(data.silent.join(', ')) })}<button type="button" class="plain" data-retry>${t('retry')}</button></div>` : ''}
    <div class="notes">${SAMPLE ? `<p class="sample">${t('sample')}</p>` : ''}<p>${t('priceNote')}</p><p>${t(diff < 0 ? 'timeNote' : 'timeNoteAhead', { to: place(search.to), diff: span(Math.abs(diff)) })}</p></div>
    <section class="group" aria-labelledby="direct"><h2 id="direct" tabindex="-1">${t('directHead', { to: place(search.to) })}</h2>
      ${direct.length ? `<ul class="flights">${direct.map((f) => row(f)).join('')}</ul>` : empty('emptyDirect')}</section>
    <section class="group" aria-labelledby="change"><h2 id="change" tabindex="-1">${t('changeHead')}</h2>${change.length ? `<p>${t('changeIntro', { to: place(search.to) })}</p><p class="key bar" aria-hidden="true"><i></i>${t('keyFly')} <i class="gap"></i>${t('keyWait')}</p>` : ''}
      ${change.length ? `<ul class="flights">${shown.map((f) => row(f, longest)).join('')}</ul>` : empty('emptyChange')}
      ${rest > 0 ? `<button type="button" class="morebtn" data-more>${t('more', { n: digits(rest) })}</button>` : ''}</section>`;
  markWay();
}
const withTotal = (f) => ({ ...f, price: f.price * search.adults });

function markWay() {
  const links = $('ways').children, second = $('change');
  if (links.length < 2 || !second) return;
  const inSecond = second.getBoundingClientRect().top < $('ways').getBoundingClientRect().bottom + 80;
  links[inSecond ? 1 : 0].setAttribute('aria-current', 'true');
  links[inSecond ? 0 : 1].removeAttribute('aria-current');
}

/* ---------- check this flight ---------- */

let open = null; // { flight, price, was, sold }

function drawSheet() {
  const { flight: f, price, was, sold } = open, p = f.p, n = search.adults, to = place(f.to);
  const step = (at, head, note, cls = '', day = null) => `<li class="${cls}"><time>${clock(at.min)}${day ? `<small>${day}</small>` : ''}</time><div><strong>${head}</strong>${note ? `<p>${note}</p>` : ''}</div></li>`;
  const dayIf = (at, before) => (!before || at.day !== before.day ? shortDate(at.day) : null);
  const steps = [step(p.reach, t('s1', { airport: PLACES[f.from].airport[lang] }), t('s1note'), 'ground', dayIf(p.reach)),
    step(p.dep, t('s2', { city: place(f.from) }), t('s2note', { airline: esc(f.airline), no: f.no[0], t24: clock24(p.dep.min) }), '', dayIf(p.dep, p.reach))];
  if (!p.direct) steps.push(step(p.landVia, t('s3', { city: place(f.via) }), t('s3note', { wait: span(f.wait) }), 'ground', dayIf(p.landVia, p.dep)),
    step(p.leaveVia, t('s4', { city: place(f.via) }), t('s2note', { airline: esc(f.airline), no: f.no[1], t24: clock24(p.leaveVia.min) }), '', dayIf(p.leaveVia, p.landVia)));
  steps.push(step(p.land, t('s5', { city: to }), t(p.landHome.day === p.land.day ? 's5note' : 's5day', { time: clock(p.landHome.min), day: weekday(p.landHome.day) }), '', dayIf(p.land, p.leaveVia || p.dep)));

  const lines = [[t('fare'), price - TAXES - FEE], [t('taxes'), TAXES], [t('fee'), FEE]];
  $('sheet').innerHTML = `
    <div class="sheet-top"><h2 id="sheet-title">${t('sheetTitle')}</h2><button type="button" class="plain" data-close>${t('close')}</button></div>
    <div class="sheet-body" tabindex="-1" id="sheet-body">
      ${sold ? `<p class="notice" role="alert">${t('sold')}</p>` : was ? `<p class="notice" role="alert">${t('changed', { old: money(was * n), now: money(price * n) })}</p>` : ''}
      <p class="sheet-lead">${fullDate(p.dep.day)}<br>${clock(p.dep.min)}, <span lang="en">${esc(f.airline)}</span></p>
      ${sold || was ? '' : `<p>${t('calm')}</p>`}
      ${warnings(f)}
      <section><h3>${t('stepsHead')}</h3><ol class="steps">${steps.join('')}</ol></section>
      <section><h3>${t('bagsHead')}</h3><ul class="lines"><li>${t('bagBig', { n: digits(f.bag) })}</li><li>${t('bagHand', { n: digits(f.hand) })}</li><li class="soft">${t('bagOver')}</li></ul></section>
      <section><h3>${t('rulesHead')}</h3><ul class="lines"><li>${f.change ? t('changeYes', { price: money(f.change) }) : t('changeNo')}</li><li>${f.refund ? t('refundYes', { price: money(f.refund) }) : t('refundNo')}</li></ul></section>
      <section><h3>${t('priceHead')}</h3><table class="sum"><tbody>${lines.map(([a, b]) => `<tr><th scope="row">${a}${n > 1 ? `, ${digits(n)} × ${money(b)}` : ''}</th><td>${money(b * n)}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">${t('total', { people: people(n) })}</th><td>${money(price * n)}</td></tr></tfoot></table></section>
      ${work('h3', 'h4')}
      ${sold ? '' : `<section><p>${t('readyNote')}</p></section>
      <section><button type="button" class="share" data-share>${t('share')}</button><p class="share-say" id="share-say" role="status"></p></section>`}
    </div>
    <div class="sheet-end"><p class="say" id="say" role="status"></p>
      ${sold ? '' : `<div><p class="total">${money(price * n)}</p><p class="who">${t('forPeople', { people: people(n) })}</p></div>`}
      <button type="button" class="go" ${sold ? `data-close>${t('back')}` : `data-next>${t('next')}`}</button></div>`;
}

async function openFlight(id, button) {
  const base = data && data.flights.find((f) => f.id === id);
  if (!base) return;
  if (button) button.setAttribute('aria-busy', 'true');
  const answer = await checkFlight(base).catch(() => null);
  if (button) button.removeAttribute('aria-busy');
  const flight = { ...base, p: plan(base) };
  open = { flight, price: answer && answer.ok ? answer.price : base.price, was: answer && answer.ok && answer.price !== base.price ? base.price : 0, sold: !!answer && !answer.ok };
  drawSheet();
  if (!$('sheet').open) $('sheet').showModal();
  $('sheet-body').scrollTop = 0;
}

function shareText() {
  const { flight: f, price } = open, p = f.p, n = search.adults;
  return t('shareText', {
    from: place(f.from), to: place(f.to), date: fullDate(p.dep.day, true), airline: f.airline, dep: clock(p.dep.min),
    arr: clock(p.land.min) + (p.land.day !== p.dep.day ? `, ${shortDate(p.land.day)}` : ''),
    trip: t(p.direct ? 'tripDirect' : 'tripChange', { dur: span(p.total) }) + (p.direct ? '' : `, ${t('waitIn', { wait: span(f.wait), city: place(f.via) })}`),
    bags: t('bagsValue', { bag: digits(f.bag), hand: digits(f.hand) }), airport: `${clock(p.reach.min)}, ${shortDate(p.reach.day)}`,
    price: money(price * n), people: people(n),
  });
}
async function share() {
  const text = shareText(), say = $('share-say');
  if (navigator.share) { try { await navigator.share({ text, url: /^http/.test(location.protocol) ? location.href : undefined }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); say.textContent = t('shared'); } catch { say.textContent = `${t('shareFail')}\n\n${text}`; }
}

/* ---------- moving around ---------- */

// Old file viewers refuse history changes; then a normal page load does the same job.
function push(url, replace) { try { history[replace ? 'replaceState' : 'pushState']({}, '', url); return true; } catch { return false; } }
const flightInUrl = () => (location.hash.match(/^#flight=(\w+)$/) || [])[1];

async function load(retry) {
  const mine = ++busy;
  failed = false; data = null; showAll = false;
  drawFrame(); drawDays();
  const slow = setTimeout(() => { if (mine === busy && !data) drawList(); }, 150);
  try { const got = await getFlights(search, retry); if (mine !== busy) return; data = got; } catch { if (mine !== busy) return; failed = true; }
  clearTimeout(slow);
  drawDays(); drawList();
}
function go(change) { const url = urlFor(change); if (!push(url)) { location.href = url; return; } readUrl(); return load(); }
function refine(change) { Object.assign(search, change); push(urlFor(), true); drawDays(); drawList(); }

function redrawAll() { drawFrame(); drawDays(); drawList(); if (open && $('sheet').open) drawSheet(); }

document.addEventListener('click', (e) => {
  // A tap anywhere on a flight opens it; the button is there for everyone who looks for one.
  const near = e.target.closest('button, a, input, select, label'), onRow = !near && !String(getSelection()) && e.target.closest('#list .row[id]');
  const el = near || (onRow && onRow.querySelector('[data-flight]'));
  if (!el) return;
  const d = el.dataset;
  if (d.date) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (d.date !== search.date) go({ date: d.date }).then(() => { const c = $('days').querySelector('[aria-current]'); if (c) c.focus({ preventScroll: true }); }); }
  else if (d.flight) { push(`${location.search}#flight=${d.flight}`); openFlight(d.flight, el); }
  else if ('close' in d) $('sheet').close();
  else if ('share' in d) share();
  else if ('next' in d) {
    if (SITE.nextPage) location.href = `${SITE.nextPage}?flight=${open.flight.id}&date=${search.date}&adults=${search.adults}&lang=${lang}`;
    else $('say').textContent = t('nextMissing');
  }
  else if ('more' in d) { const first = data.flights.map((f) => ({ ...f, p: plan(f) })).filter((f) => !f.p.direct && keep(f)).sort(order[search.sort])[LIMIT]; showAll = true; drawList(); $(first.id).querySelector('button').focus({ preventScroll: true }); }
  else if ('clear' in d) { refine({ bag30: false, day: false }); drawFrame(); $('direct').focus({ preventScroll: true }); }
  else if ('retry' in d) load(true);
  else if (el.closest('#ways')) { e.preventDefault(); const h = $(el.hash.slice(1)); h.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); }
});

$('edit').addEventListener('click', () => {
  const show = $('search').hidden;
  $('search').hidden = !show;
  $('edit').setAttribute('aria-expanded', show);
  $('edit').textContent = t(show ? 'editClose' : 'edit');
});
$('date').addEventListener('input', dateHint);
$('search').addEventListener('submit', (e) => {
  e.preventDefault();
  $('search').hidden = true; $('edit').setAttribute('aria-expanded', 'false');
  go({ from: $('from').value, to: $('to').value, date: $('date').value, adults: Number($('adults').value) }).then(() => $('results').focus());
});
$('sort').addEventListener('change', (e) => refine({ sort: e.target.value }));
$('bag30').addEventListener('change', (e) => refine({ bag30: e.target.checked }));
$('day').addEventListener('change', (e) => refine({ day: e.target.checked }));
$('tools').addEventListener('submit', (e) => e.preventDefault());

$('lang').addEventListener('click', () => {
  lang = lang === 'en' ? 'ne' : 'en';
  try { localStorage.setItem('udaan-lang', lang); } catch { /* private mode: the address still carries it */ }
  push(urlFor() + location.hash, true);
  redrawAll();
});

// Android's Back button closes the sheet; closing the sheet by hand steps back over it.
$('sheet').addEventListener('close', () => {
  const id = open && open.flight.id; open = null;
  if (flightInUrl()) push(location.search || location.pathname, true);
  const b = id && document.querySelector(`[data-flight="${id}"]`); if (b) b.focus();
});
$('sheet').addEventListener('click', (e) => { if (e.target === $('sheet')) $('sheet').close(); });
addEventListener('popstate', async () => {
  const before = JSON.stringify(search); readUrl();
  if (JSON.stringify(search) !== before) await load(); else redrawAll();
  const id = flightInUrl();
  if (id) openFlight(id); else if ($('sheet').open) $('sheet').close();
});

let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; markWay(); }); } }, { passive: true });
const online = () => { $('offline').hidden = navigator.onLine; };
addEventListener('online', online); addEventListener('offline', online); online();

readUrl();
load().then(() => { const id = flightInUrl(); if (id) openFlight(id); });
