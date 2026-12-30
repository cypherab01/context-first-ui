(function () {
  "use strict";

  var D = window.UDAAN_DATA, STR = window.UDAAN_STRINGS, DAY = 86400000, MIN = 60000;
  var $ = function (id) { return document.getElementById(id); };
  var desktop = window.matchMedia("(min-width: 960px)");

  /* ---------- State ---------- */

  var search = readSearch();
  var stripStart = addDays(search.date, -3); // the strip stays put while you tap along it
  var sortBy = "price";
  var filters = { direct: false, bag30: false, parts: [], airlines: [] };
  var T = STR[readLang()];

  function readLang() {
    var saved = null;
    try { saved = localStorage.getItem("udaan-lang"); } catch (e) {}
    if (saved && STR[saved]) return saved;
    return /^ne\b/i.test(navigator.language || "") ? "ne" : "en";
  }

  function readSearch() {
    var q = new URLSearchParams(location.search), d = D.search;
    function code(key, list) { return list.indexOf(q.get(key)) >= 0 ? q.get(key) : d[key]; }
    function num(key, min, max) {
      var n = parseInt(q.get(key), 10);
      return isNaN(n) ? d[key] : Math.min(max, Math.max(min, n));
    }
    var date = q.get("date") || "";
    var s = {
      from: code("from", D.fromList), to: code("to", D.toList),
      date: /^\d{4}-\d{2}-\d{2}$/.test(date) && !isNaN(Date.parse(date)) ? date : d.date,
      adults: num("adults", 1, 9), children: num("children", 0, 8), infants: num("infants", 0, 9)
    };
    s.infants = Math.min(s.infants, s.adults); // one baby per lap
    return s;
  }

  /* ---------- Dates, times, money ---------- */

  function dayMs(iso) { return Date.parse(iso + "T00:00:00Z"); }
  function addDays(iso, n) { return new Date(dayMs(iso) + n * DAY).toISOString().slice(0, 10); }
  function weekday(iso) { return new Date(dayMs(iso)).getUTCDay(); }
  function shortDate(iso) {
    var d = new Date(dayMs(iso));
    return T.wd[d.getUTCDay()] + " " + d.getUTCDate() + " " + T.month[d.getUTCMonth()];
  }

  // Bikram Sambat for Fagun and Chait 2083 only (Fagun 1 = 13 Feb 2027, 30 days each).
  // Outside that range the Nepali date is left out. Use your calendar service for the rest.
  function bikram(iso) {
    var n = (dayMs(iso) - dayMs("2027-02-13")) / DAY;
    if (n < 0 || n >= 60) return null;
    return { month: n < 30 ? T.bs.fagun : T.bs.chait, day: n % 30 + 1 };
  }
  function nepaliDigits(n) { return String(n).replace(/\d/g, function (c) { return "०१२३४५६७८९"[c]; }); }

  // A moment, as seen on the clock at one airport
  function at(utc, airport) {
    var iso = new Date(utc + D.airports[airport].tz * MIN).toISOString();
    return { date: iso.slice(0, 10), time: iso.slice(11, 16), hour: +iso.slice(11, 13) };
  }
  function partOf(hour) { return hour < 4 || hour >= 20 ? "night" : hour < 12 ? "morning" : hour < 17 ? "day" : "evening"; }
  function dur(mins) { return T.dur(Math.floor(mins / 60), mins % 60); }
  function rs(n) { return T.rs + n.toLocaleString("en-IN"); } // 1,27,600 grouping
  function city(code) { return D.airports[code].city[T.lang]; }
  function headcount() { return search.adults + search.children + search.infants; }

  /* ---------- Flights for a day ---------- */

  function flightsOn(date) {
    return D.flights.filter(function (f) {
      return f.from === search.from && f.to === search.to && f.days.indexOf(weekday(date)) >= 0;
    }).map(function (f) { return build(f, date); });
  }

  function build(f, date) {
    var t = dayMs(date) + (+f.leaves.slice(0, 2) * 60 + +f.leaves.slice(3)) * MIN - D.airports[f.from].tz * MIN;
    var start = t, from = f.from;
    var legs = f.legs.map(function (l) {
      var leg = { no: l.no, from: from, to: l.to, mins: l.mins, wait: l.wait || 0, dep: at(t, from) };
      t += l.mins * MIN;
      leg.arr = at(t, l.to);
      if (l.wait) {
        var next = at(t + l.wait * MIN, l.to);
        leg.overnight = l.wait >= 240 && (next.date !== leg.arr.date || leg.arr.hour < 4);
        t += l.wait * MIN;
      }
      from = l.to;
      return leg;
    });
    var base = f.fare.base + D.dayFareChange[weekday(date)];
    var r10 = function (n) { return Math.round(n / 10) * 10; };
    var lines = [["adults", base], ["children", r10(base * D.childShare)], ["infants", r10(base * D.infantShare)]]
      .filter(function (x) { return search[x[0]] > 0; })
      .map(function (x) { return { kind: x[0], n: search[x[0]], sum: x[1] * search[x[0]] }; });
    var tax = f.fare.tax * (search.adults + search.children);
    var airport = at(start - 180 * MIN, f.from);
    return {
      id: f.id, airline: D.airlines[f.airline], code: f.airline, bags: f.bags, change: f.change, cancel: f.cancel,
      legs: legs, direct: legs.length === 1, dep: legs[0].dep, arr: legs[legs.length - 1].arr,
      mins: (t - start) / MIN, reach: airport, nightBefore: airport.date !== date,
      lines: lines, tax: tax, total: lines.reduce(function (s, l) { return s + l.sum; }, tax)
    };
  }

  function lowest(list) { return list.reduce(function (m, f) { return !m || f.total < m.total ? f : m; }, null); }

  function passes(f) {
    return (!filters.direct || f.direct) && (!filters.bag30 || f.bags.checked >= 30) &&
      (!filters.parts.length || filters.parts.indexOf(partOf(f.dep.hour)) >= 0) &&
      (!filters.airlines.length || filters.airlines.indexOf(f.code) >= 0);
  }

  var sorters = {
    price: function (a, b) { return a.total - b.total || a.mins - b.mins; },
    time: function (a, b) { return a.mins - b.mins || a.total - b.total; },
    early: function (a, b) { return a.dep.time < b.dep.time ? -1 : 1; }
  };

  /* ---------- Drawing ---------- */

  function icon(name) { return '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  function drawAll() {
    document.documentElement.lang = T.lang;
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = T[el.dataset.t]; });
    var other = T.lang === "en" ? "ne" : "en";
    $("langBtn").lang = other;
    $("langBtn").textContent = other === "ne" ? "नेपाली" : "English";
    drawHeader(); drawEdit(); drawDays(); drawFilters(); drawList(); drawFoot();
    if ($("flight").open) drawFlight(openId());
  }

  function drawHeader() {
    var bs = bikram(search.date);
    document.title = T.pageTitle(city(search.from), city(search.to), shortDate(search.date));
    $("route").innerHTML = city(search.from) + ' <span class="sr">' + T.to + "</span>" + icon("arrow") + " " + city(search.to);
    $("when").innerHTML = "<span>" + shortDate(search.date) + " " + search.date.slice(0, 4) + "</span> <span>" +
      (bs ? bs.month + " " + (T.bsDigits ? nepaliDigits(bs.day) : bs.day) + " · " : "") + T.oneWay + " · " + T.people(search) + "</span>";
  }

  function drawDays() {
    var days = [0, 1, 2, 3, 4, 5, 6].map(function (n) {
      var iso = addDays(stripStart, n);
      return { iso: iso, best: lowest(flightsOn(iso)) };
    });
    var low = Math.min.apply(null, days.map(function (d) { return d.best ? d.best.total : Infinity; }));
    $("days").innerHTML = days.map(function (d) {
      var bs = bikram(d.iso), on = d.iso === search.date;
      return '<li><button type="button" class="day' + (weekday(d.iso) === 6 ? " sat" : "") + '" data-date="' + d.iso + '"' + (on ? ' aria-current="date"' : "") + ">" +
        '<span class="wd">' + T.wd[weekday(d.iso)] + "</span>" +
        '<span class="bs" aria-hidden="true">' + (bs ? nepaliDigits(bs.day) : "") + "</span>" +
        '<span class="ad">' + (+d.iso.slice(8)) + '<span class="sr"> ' + T.month[+d.iso.slice(5, 7) - 1] + "</span></span>" +
        (d.best ? '<span class="fare' + (d.best.total === low ? " low" : "") + '">' + d.best.total.toLocaleString("en-IN") + "</span>"
                : '<span class="fare none">' + T.noFlight + "</span>") + "</button></li>";
    }).join("");
  }

  function drawFilters() {
    var all = flightsOn(search.date);
    function opt(name, value, label, note, on) {
      return '<label class="opt"><input type="checkbox" name="' + name + '" value="' + value + '"' + (on ? " checked" : "") + "><span>" + label + "</span>" + (note ? "<small>" + note + "</small>" : "") + "</label>";
    }
    $("filterForm").innerHTML =
      "<fieldset><legend>" + T.routeAndBag + "</legend>" +
        opt("direct", "1", T.directOnlyLong, "", filters.direct) + opt("bag30", "1", T.bag30, "", filters.bag30) + "</fieldset>" +
      "<fieldset><legend>" + T.leaves + "</legend>" + ["morning", "day", "evening", "night"].map(function (p) {
        return opt("parts", p, T.parts[p][0], T.parts[p][1], filters.parts.indexOf(p) >= 0);
      }).join("") + "</fieldset>" +
      "<fieldset><legend>" + T.airline + "</legend>" + Object.keys(D.airlines).map(function (code) {
        var best = lowest(all.filter(function (f) { return f.code === code; }));
        return best ? opt("airlines", code, D.airlines[code], T.fromPrice(rs(best.total)), filters.airlines.indexOf(code) >= 0) : "";
      }).join("") + "</fieldset>";
  }

  function drawList() {
    var all = flightsOn(search.date), list = all.filter(passes).sort(sorters[sortBy]);
    var active = filters.direct + filters.bag30 + filters.parts.length + filters.airlines.length;

    $("sort").setAttribute("aria-label", T.sortLabel);
    $("sort").innerHTML = ["price", "time", "early"].map(function (k) {
      return '<button type="button" data-sort="' + k + '" aria-pressed="' + (k === sortBy) + '">' + T.sort[k] + "</button>";
    }).join("");
    $("chips").innerHTML = [["direct", T.directOnly], ["bag30", T.bag30]].map(function (c) {
      return '<button type="button" class="chip" data-chip="' + c[0] + '" aria-pressed="' + filters[c[0]] + '">' + c[1] + "</button>";
    }).join("");
    $("filterCount").hidden = !active;
    $("filterCount").textContent = active || "";
    $("filterDone").textContent = T.showN(list.length);
    document.querySelector("[data-clear]").hidden = !active;

    $("count").textContent = all.length ? T.count(list.length, all.length) : "";
    var gap = D.airports[search.from].tz - D.airports[search.to].tz, abs = Math.abs(gap);
    $("clockNote").textContent = all.length && gap ? T.clockNote(city(search.to), T.durLong(Math.floor(abs / 60), abs % 60), gap > 0) : "";

    $("page").classList.toggle("none", !all.length);
    if (!all.length) {
      $("flights").innerHTML = '<li class="empty"><h3>' + T.noneTitle(city(search.from), city(search.to), shortDate(search.date)) + "</h3><p>" + T.noneText +
        '</p><button type="button" class="btn" data-edit>' + T.changeSearch + "</button></li>";
      return;
    }
    if (!list.length) {
      $("flights").innerHTML = '<li class="empty"><h3>' + T.noMatchTitle + "</h3><p>" + T.noMatchText(all.length) +
        '</p><button type="button" class="btn" data-clear-list>' + T.clear + "</button></li>";
      return;
    }

    // Labels compare against every flight that day, not just the filtered ones
    var cheap = lowest(all), direct = lowest(all.filter(function (f) { return f.direct; }));
    var quick = all.slice().sort(sorters.time)[0];
    $("flights").innerHTML = list.map(function (f) {
      return card(f, f.id === cheap.id ? T.tagCheapest : direct && f.id === direct.id ? T.tagDirect : f.id === quick.id ? T.tagShortest : "");
    }).join("");
  }

  function card(f, tag) {
    var stops = f.legs.filter(function (l) { return l.wait; });
    var line = f.legs.map(function (l) {
      return '<i style="flex:' + l.mins + '"></i>' + (l.wait ? '<i class="w" style="flex:' + l.wait + '"></i>' : "");
    }).join("");
    return '<li class="flight"><div class="info">' + (tag ? '<p class="tag">' + tag + "</p>" : "") +
      '<div class="who"><h3>' + f.airline + "</h3><span>" + f.legs[0].no + "</span></div>" +
      '<div class="trip">' +
        '<div class="end">' + T.leaves + "<b>" + f.dep.time + "</b>" + T.partOf[partOf(f.dep.hour)] + "</div>" +
        '<div class="path"><span class="dur">' + dur(f.mins) + '</span><span class="line" aria-hidden="true">' + line + "</span>" +
          (f.direct ? '<span class="how direct">' + T.direct + "</span>" : '<span class="how">' + T.stop(city(stops[0].to)) + "</span>") + "</div>" +
        '<div class="end">' + T.arrives + "<b>" + f.arr.time + "</b>" + T.partOf[partOf(f.arr.hour)] +
          (f.arr.date !== f.dep.date ? "<em>" + shortDate(f.arr.date) + "</em>" : "") + "</div>" +
      "</div>" +
      '<div class="facts">' +
        stops.map(function (l) { return '<p class="wait"><span>' + T.waitLine(city(l.to), dur(l.wait), l.overnight) + "</span></p>"; }).join("") +
        "<p>" + icon("bag") + "<span>" + T.bagLine(f.bags.checked, f.bags.cabin) + "</span></p>" +
        (f.nightBefore ? '<p class="night">' + icon("moon") + "<span>" + T.nightLine(shortDate(f.reach.date), f.reach.time) + "</span></p>" : "") +
      "</div></div>" +
      '<div class="buy"><p class="price"><b>' + rs(f.total) + "</b><span>" + T.total(headcount()) + "</span></p>" +
      '<button type="button" class="btn" data-flight="' + f.id + '" aria-label="' + T.chooseLabel(f.airline, f.legs[0].no, f.dep.time, rs(f.total)) + '">' + T.choose + "</button></div></li>";
  }

  function drawFlight(id) {
    var f = flightsOn(search.date).filter(function (x) { return x.id === id; })[0];
    if (!f) return false;
    var many = headcount() > 1, name = function (c) { return D.airports[c].name[T.lang]; };
    function stepTime(p, code, title, sub, cls) {
      return "<li" + (cls ? ' class="' + cls + '"' : "") + "><time>" + p.time + "</time><div><b>" + title + '</b><small class="date' + (p.date !== search.date ? " next" : "") + '">' +
        shortDate(p.date) + (code ? ", " + T.localTime(city(code)) : "") + "</small>" + sub + "</div></li>";
    }
    var steps = stepTime(f.reach, "", T.reachAirport, "<small>" + T.reachWhy + "</small>", "go");
    f.legs.forEach(function (l, i) {
      steps += stepTime(l.dep, l.from, T.leaves + ": " + city(l.from), "<small>" + name(l.from) + " (" + l.from + ')</small><small class="air">' + l.no + ", " + T.flying(dur(l.mins)) + "</small>");
      steps += stepTime(l.arr, l.to, T.arrives + ": " + city(l.to), "<small>" + name(l.to) + " (" + l.to + ")</small>", l.wait ? "go" : "");
      if (l.wait) steps += '<li class="pause"><div><b>' + T.changePlane(dur(l.wait), city(l.to)) + "</b><small>" + T.changePlaneHelp(city(search.to)) + "</small></div></li>";
    });
    function row(label, hint, value, cls) {
      return "<div><dt>" + label + (hint ? "<small>" + hint + "</small>" : "") + "</dt><dd" + (cls ? ' class="' + cls + '"' : "") + ">" + value + "</dd></div>";
    }
    var kg = function (n) { return n + (T.lang === "ne" ? " केजी" : " kg") + (many ? " " + T.each : ""); };

    $("flight").innerHTML =
      '<div class="sheet-head"><h2 id="flightTitle" tabindex="-1" autofocus>' + f.airline + "<span>" + city(search.from) + " – " + city(search.to) + ", " + shortDate(search.date) + "</span></h2>" +
        '<button type="button" class="icon-btn" data-close>' + icon("close") + '<span class="sr">' + T.close + "</span></button></div>" +
      '<div class="sheet-body">' +
        '<ol class="steps">' + steps + "</ol>" +
        '<button type="button" class="btn-line send" data-send="' + f.id + '">' + icon("send") + T.send + "</button>" +
        '<p class="said" role="status"></p>' +
        '<section class="block"><h3>' + T.bags + '</h3><dl class="rows">' +
          row(T.checkedBag, T.checkedHint, kg(f.bags.checked)) + row(T.handBag, T.handHint, kg(f.bags.cabin)) +
          row(T.moreBag(f.bags.more.kg), T.moreHint, "+ " + rs(f.bags.more.price)) + "</dl></section>" +
        '<section class="block"><h3>' + T.plans + '</h3><dl class="rows">' +
          row(T.changeDate, T.plusFare, f.change ? T.fee(rs(f.change)) : T.free) +
          row(T.cancelTicket, "", f.cancel === null ? T.noRefund : T.fee(rs(f.cancel)), f.cancel === null ? "bad" : "") + "</dl></section>" +
        '<section class="block"><h3>' + T.price + '</h3><dl class="rows">' +
          f.lines.map(function (l) { return row(T.fareFor(l.n, l.kind), "", rs(l.sum)); }).join("") +
          row(T.tax, "", rs(f.tax)) + '<div class="sum"><dt>' + T.totalWord + "</dt><dd>" + rs(f.total) + "</dd></div></dl></section>" +
        '<section class="checks"><h3>' + T.check + "</h3><ul>" + T.checks(D.airports[search.to].country[T.lang]).map(function (c) {
          return "<li><b>" + c[0] + "</b>" + c[1] + "</li>"; }).join("") + "</ul></section>" +
      "</div>" +
      '<div class="sheet-foot"><p class="price"><b>' + rs(f.total) + "</b><span>" + T.total(headcount()) + "</span></p>" +
        '<button type="button" class="btn" data-continue="' + f.id + '">' + T.goOn + '</button><p class="warn" role="status" hidden></p></div>';
    return true;
  }

  function drawFoot() {
    var html = "", tel = D.config.supportPhone;
    if (tel) html += '<p><a href="tel:' + tel.replace(/[^\d+]/g, "") + '">' + T.callUs(tel) + "</a></p>";
    if (D.sample) html += "<p>" + T.sample + "</p>";
    $("foot").innerHTML = html;
  }

  /* ---------- Change search form ---------- */

  function drawEdit() {
    function options(list, chosen) {
      return list.map(function (c) {
        var a = D.airports[c];
        return '<option value="' + c + '"' + (c === chosen ? " selected" : "") + ">" + a.city[T.lang] + (a.country ? ", " + a.country[T.lang] : "") + "</option>";
      }).join("");
    }
    $("fFrom").innerHTML = options(D.fromList, search.from);
    $("fTo").innerHTML = options(D.toList, search.to);
    $("fDate").value = search.date;
    var now = new Date(Date.now() + 345 * MIN).toISOString().slice(0, 10); // today in Nepal
    $("fDate").min = now < search.date ? now : search.date;
    $("steppers").innerHTML = ["adults", "children", "infants"].map(function (k) {
      return '<div class="stepper"><span><b id="l-' + k + '">' + T[k] + "</b><small>" + T[k + "Hint"] + '</small></span><div role="group" aria-labelledby="l-' + k + '">' +
        '<button type="button" data-step="-1" data-kind="' + k + '" aria-label="' + T.less + '">' + icon("minus") + "</button>" +
        "<output>" + search[k] + '</output><input type="hidden" name="' + k + '" value="' + search[k] + '">' +
        '<button type="button" data-step="1" data-kind="' + k + '" aria-label="' + T.more + '">' + icon("plus") + "</button></div></div>";
    }).join("");
    limitSteppers();
  }

  function stepValue(k) { return +$("edit").elements[k].value; }
  function setStep(k, n) {
    var input = $("edit").elements[k];
    input.value = n;
    input.previousElementSibling.textContent = n;
  }
  function limitSteppers() {
    var a = stepValue("adults"), c = stepValue("children");
    if (stepValue("infants") > a) setStep("infants", a);
    var b = stepValue("infants");
    var max = { adults: 9 - c, children: 9 - a, infants: a }, val = { adults: a, children: c, infants: b };
    $("steppers").querySelectorAll("button").forEach(function (btn) {
      var k = btn.dataset.kind;
      btn.disabled = btn.dataset.step === "1" ? val[k] >= max[k] : val[k] <= (k === "adults" ? 1 : 0);
    });
  }
  function toggleEdit(open) {
    $("edit").hidden = !open;
    $("editBtn").hidden = open;
    $("editBtn").setAttribute("aria-expanded", open);
    if (open) { drawEdit(); $("fFrom").focus({ preventScroll: true }); window.scrollTo(0, 0); } else { $("editBtn").focus(); }
  }

  /* ---------- Sheets follow the address bar, so the phone's Back button closes them ---------- */

  var openedHere = false, lastFlight = null, filterModal = false;

  function openId() { var m = location.hash.match(/^#flight-(\w+)$/); return m && m[1]; }
  function openSheet(hash) { openedHere = true; location.hash = hash; }
  function closeSheet() {
    if (openedHere) { openedHere = false; history.back(); return; }
    // Arrived on a shared link: there is nothing to go back to
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = "#-"; }
    route();
  }
  function route() {
    var id = openId(), flight = $("flight"), filter = $("filters");
    if (id && drawFlight(id)) {
      lastFlight = id;
      if (!flight.open) flight.showModal();
    } else if (flight.open) {
      flight.close();
      var back = document.querySelector('[data-flight="' + lastFlight + '"]');
      if (back) back.focus({ preventScroll: true });
    }
    // Filters: a sheet on phones, part of the page on wide screens
    var wantModal = !desktop.matches && location.hash === "#filters";
    if (filterModal !== wantModal || filter.open !== (wantModal || desktop.matches)) {
      if (filter.open) { if (filterModal) filter.close(); else filter.removeAttribute("open"); }
      if (wantModal) filter.showModal();
      else if (desktop.matches) filter.setAttribute("open", "");
      if (filterModal && !wantModal) $("filterBtn").focus({ preventScroll: true });
      filterModal = wantModal;
    }
    filter.classList.toggle("modal", filterModal);
    flight.classList.toggle("modal", flight.open);
    document.body.classList.toggle("lock", flight.open || filterModal);
    if (!location.hash || location.hash === "#-") openedHere = false;
  }

  /* ---------- Sharing ---------- */

  function shareUrl(id) {
    var q = new URLSearchParams();
    Object.keys(search).forEach(function (k) { q.set(k, search[k]); });
    return location.href.split(/[?#]/)[0] + "?" + q + "#flight-" + id;
  }
  function send(id) {
    var f = flightsOn(search.date).filter(function (x) { return x.id === id; })[0], said = $("flight").querySelector(".said");
    var text = f.airline + " " + f.legs[0].no + "\n" +
      city(search.from) + " " + f.dep.time + " – " + city(search.to) + " " + f.arr.time + (f.arr.date !== f.dep.date ? " (" + shortDate(f.arr.date) + ")" : "") + "\n" +
      shortDate(search.date) + ", " + (f.direct ? T.direct : T.stop(city(f.legs[0].to))) + "\n" +
      rs(f.total) + " " + T.total(headcount());
    if (navigator.share) { navigator.share({ text: text, url: shareUrl(id) }).catch(function () {}); return; }
    var ok = function () { said.textContent = T.sent; }, bad = function () { said.textContent = T.sendFail; };
    if (navigator.clipboard) navigator.clipboard.writeText(text + "\n" + shareUrl(id)).then(ok, bad); else bad();
  }

  /* ---------- Events ---------- */

  function resetFilters() { filters = { direct: false, bag30: false, parts: [], airlines: [] }; drawFilters(); drawList(); }

  function pickDate(iso) {
    search.date = iso;
    try { var q = new URLSearchParams(location.search); q.set("date", iso); history.replaceState(null, "", "?" + q); } catch (e) {}
    // An airline that does not fly on the new day should not silently hide everything
    var codes = flightsOn(iso).map(function (f) { return f.code; });
    filters.airlines = filters.airlines.filter(function (c) { return codes.indexOf(c) >= 0; });
    drawHeader(); drawDays(); drawFilters(); drawList();
    $("days").querySelector("[aria-current]").focus({ preventScroll: true });
    centreDay(true);
  }
  function centreDay(smooth) {
    var on = $("days").querySelector("[aria-current]");
    if (!on) return;
    var ul = $("days"), li = on.parentNode;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    ul.scrollTo({ left: li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2, behavior: smooth && !calm ? "smooth" : "auto" });
  }

  document.addEventListener("click", function (e) {
    if (e.target.nodeName === "DIALOG" && e.target.classList.contains("modal")) { closeSheet(); return; } // tap outside
    var b = e.target.closest("button");
    if (!b) return;
    var d = b.dataset;
    if (d.flight) openSheet("#flight-" + d.flight);
    else if (d.date) pickDate(d.date);
    else if (d.sort) { sortBy = d.sort; drawList(); $("sort").querySelector('[data-sort="' + d.sort + '"]').focus({ preventScroll: true }); }
    else if (d.chip) { filters[d.chip] = !filters[d.chip]; drawFilters(); drawList(); $("chips").querySelector('[data-chip="' + d.chip + '"]').focus({ preventScroll: true }); }
    else if (d.step) { setStep(d.kind, stepValue(d.kind) + +d.step); limitSteppers(); }
    else if (d.send) send(d.send);
    else if (d.continue) goOn(d.continue);
    else if ("close" in d) closeSheet();
    else if ("clear" in d) resetFilters();
    else if ("clearList" in d) { resetFilters(); $("list").focus({ preventScroll: true }); }
    else if ("edit" in d) toggleEdit(true);
  });

  function goOn(id) {
    if (D.config.nextStepUrl) {
      location.href = D.config.nextStepUrl + "?" + new URLSearchParams({ flight: id, date: search.date, adults: search.adults, children: search.children, infants: search.infants });
      return;
    }
    var warn = $("flight").querySelector(".warn");
    warn.hidden = false;
    warn.textContent = T.notConnected;
  }

  $("filterForm").addEventListener("change", function (e) {
    var i = e.target;
    if (i.name === "direct" || i.name === "bag30") filters[i.name] = i.checked;
    else filters[i.name] = Array.from(this.querySelectorAll('[name="' + i.name + '"]:checked')).map(function (x) { return x.value; });
    drawList();
  });
  $("filterForm").addEventListener("submit", function (e) { e.preventDefault(); });
  $("filterBtn").addEventListener("click", function () { openSheet("#filters"); });
  $("editBtn").addEventListener("click", function () { toggleEdit(true); });
  $("editCancel").addEventListener("click", function () { toggleEdit(false); });
  $("langBtn").addEventListener("click", function () {
    T = STR[this.lang];
    try { localStorage.setItem("udaan-lang", T.lang); } catch (e) {}
    drawAll();
  });
  [$("filters"), $("flight")].forEach(function (d) {
    d.addEventListener("cancel", function (e) { e.preventDefault(); closeSheet(); });
  });
  window.addEventListener("hashchange", route);
  desktop.addEventListener("change", route);

  drawAll();
  route();
  centreDay();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { centreDay(); });
})();
