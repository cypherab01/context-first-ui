(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const M = Feed.match;
  const LADDER = Feed.ladder;
  const wide = matchMedia("(min-width: 48em)");
  const CHECK_MS = 4500; // in-play acceptance delay

  /* ---------- helpers ---------- */

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    n.append(...kids.flat().filter((x) => x !== null && x !== undefined && x !== false));
    return n;
  }
  const text = (node, t) => { if (node.textContent !== t) node.textContent = t; };
  const money = (p) => (p < 0 ? "−" : "") + "£" + (Math.abs(p) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("touchline." + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("touchline." + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  const day = (d) => d.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const hours = (min) => (min < 60 ? min + " min" : Math.floor(min / 60) + " h " + (min % 60) + " min");
  const teams = [M.home, M.away];
  const scoreWords = () => M.home + " " + M.score[0] + ", " + M.away + " " + M.score[1];
  const tick = () => {
    const t = document.createElement("template");
    t.innerHTML = '<svg class="tick" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M1.5 6.5 4.5 9.5 10.5 2.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
    return t.content.firstChild;
  };
  const say = (msg) => { $("say").textContent = ""; setTimeout(() => { $("say").textContent = msg; }, 40); };

  /* ---------- account (sample data) ---------- */

  const now = Date.now();
  const acct = {
    in: true,
    balance: 4260,
    breakUntil: null,
    start: now - 24 * 60000,
    session: { staked: 1000, back: 500 },
    month: { staked: 8400, back: 4650, minutes: 320 },
    weekLost: 1250,
    limits: {
      deposit: { amount: 5000, days: 7, next: null },
      loss: { amount: 3000, days: 7, next: null }
    },
    every: 30,
    checked: 0
  };
  const bets = []; // accepted bets on this match
  const PERIOD = { 1: "every 24 hours", 7: "every 7 days", 30: "a month" };

  const minutesHere = () => Math.floor((Date.now() - acct.start) / 60000);
  const openStakes = () => bets.filter((b) => b.state === "open").reduce((t, b) => t + b.stake, 0);
  const lossLeft = () => Math.max(0, acct.limits.loss.amount - acct.weekLost - openStakes());
  const net = (o) => o.back - o.staked;
  const netWords = (p) => (p === 0 ? "level" : money(Math.abs(p)) + (p < 0 ? " down" : " up"));

  function drawAccount() {
    if (acct.breakUntil) {
      text($("balance"), "Balance " + money(acct.balance));
      text($("session"), "On a break until " + day(acct.breakUntil));
    } else if (!acct.in) {
      if (!$("balance").querySelector("button")) $("balance").replaceChildren(el("button", { type: "button", class: "text-btn", onclick: logIn }, "Log in"));
      text($("session"), "Logged out" + (slip.items.length ? ", slip kept" : ""));
    } else {
      text($("balance"), "Balance " + money(acct.balance));
      text($("session"), hours(minutesHere()) + " here, " + netWords(net(acct.session)));
    }
  }

  /* ---------- odds ---------- */

  let format = store.get("format", "frac");
  const frac = (i) => (LADDER[i].n === LADDER[i].d ? "Evens" : LADDER[i].n + "/" + LADDER[i].d);
  const odds = (i) => (format === "dec" ? LADDER[i].dec.toFixed(2) : frac(i));
  const returns = (stake, i) => Math.floor((stake * (LADDER[i].n + LADDER[i].d)) / LADDER[i].d + 1e-9);

  document.querySelectorAll("[name=format]").forEach((r) => {
    r.checked = r.value === format;
    r.addEventListener("change", () => {
      format = r.value;
      store.set("format", format);
      updateMarkets();
      drawSlip();
      drawMine();
    });
  });

  /* ---------- match ---------- */

  const EVENT = {
    goal: (e) => "Goal, " + teams[e.side] + ". " + scoreWords(),
    card: (e) => "Yellow card, " + teams[e.side],
    corner: (e) => "Corner, " + teams[e.side],
    nogoal: () => "No goal. Still " + scoreWords()
  };
  let latest = M.events[M.events.length - 1];

  function drawMatch() {
    $("score").querySelectorAll("dd").forEach((d, i) => text(d, String(M.score[i])));
    const pos = (m) => Math.min(100, (m / 90) * 100).toFixed(2) + "%";
    const played = M.clock / 60;
    const over = M.status === "closed";
    const line = $("line");
    line.replaceChildren(...[
      el("span", { class: "lane lane-0", "aria-hidden": "true" }, M.home),
      el("span", { class: "lane lane-1", "aria-hidden": "true" }, M.away),
      el("span", { class: "chalk", "aria-hidden": "true" }, el("span", { class: "played", style: "width:" + pos(played) })),
      el("span", { class: "half", "aria-hidden": "true" }, el("span", {}, "HT")),
      played < 84 ? el("span", { class: "full", "aria-hidden": "true" }, "90") : null,
      ...M.events.filter((e) => e.type === "goal" || e.type === "card").map((e) =>
        el("span", { class: "mark mark-" + e.type + " side-" + e.side, style: "left:" + pos(e.min - 0.5), "aria-hidden": "true" }, e.type === "goal" ? el("span", { class: "at" }, e.min + "′") : null)),
      el("span", { class: "nowpin" + (played > 84 ? " is-late" : ""), style: "left:" + pos(played), "aria-hidden": "true" }, el("span", {}, over ? "Full time" : played > 90 ? "90+" : Feed.minute() + "′")),
      el("ol", { class: "sr" },
        ...M.events.filter((e) => e.type !== "corner").map((e) => el("li", {}, e.min + " min: " + (e.type === "goal" ? "goal, " : "yellow card, ") + teams[e.side])),
        el("li", {}, over ? "Full time" : "Now: " + Feed.minute() + " min"))
    ].filter(Boolean));
    drawFacts();
    drawState();
  }

  function stateWords() {
    const age = Math.max(0, Math.round((Date.now() - M.updatedAt) / 1000));
    if (M.status === "checking") return ["Possible goal. Betting is paused.", slip.items.length ? "Your slip is kept while it is checked." : "Prices come back once it is checked."];
    if (M.status === "reopening") return [latest.min + "′ " + EVENT.goal(latest), "Betting is paused. New prices in a few seconds."];
    if (M.status === "offline") return ["Prices paused, last update " + age + " s ago.", "Betting is off until the connection is back."];
    if (M.status === "closed") return ["Full time. " + scoreWords(), "Betting on this match has closed."];
    return [latest.min + "′ " + EVENT[latest.type](latest), "Updated " + (age < 2 ? "just now" : age + " s ago") + ". May run behind live play."];
  }

  function drawState() {
    const s = $("state");
    if (!s.firstChild) s.append(el("p", { class: "state-a" }), el("p", { class: "state-b" }));
    const [a, b] = stateWords();
    text(s.children[0], a);
    text(s.children[1], b);
    s.classList.toggle("is-stop", M.status !== "open");
    const strip = $("strip");
    if (!strip.firstChild) strip.append(el("span", { class: "strip-score" }), el("span", { class: "strip-min" }));
    text(strip.children[0], M.home + " " + M.score[0] + "  " + M.away + " " + M.score[1]);
    text(strip.children[1], M.status === "open" ? Feed.minute() + "′" : M.status === "closed" ? "Full time" : M.status === "offline" ? "Prices paused" : "Betting paused");
    strip.classList.toggle("is-stop", M.status !== "open");
  }

  function drawFacts() {
    const f = M.facts;
    const row = (name, v, unit) => el("tr", {}, el("th", { scope: "row" }, name), el("td", {}, v[0] + (unit || "")), el("td", {}, v[1] + (unit || "")));
    for (const id of ["factsWide", "factsPhone"]) {
      $(id).replaceChildren(el("table", {},
        el("caption", {}, "The match so far"),
        el("thead", {}, el("tr", {}, el("td", {}), el("th", { scope: "col" }, M.home), el("th", { scope: "col" }, M.away))),
        el("tbody", {}, row("Shots on target", f.target), row("Corners", f.corners), row("Possession", f.possession, "%"))));
    }
  }

  /* ---------- markets ---------- */

  const FULLTIME = "90 minutes and stoppage time";
  const MARKETS = [
    { id: "result", name: "Match result", sub: () => FULLTIME },
    { id: "next", name: "Next goal", sub: () => "Who scores goal " + (M.score[0] + M.score[1] + 1) + " of the match" },
    { id: "total", name: "Total goals", sub: () => M.score[0] + M.score[1] + " so far. Over 2.5 means 3 or more" },
    { id: "btts", name: "Both teams to score", sub: () => FULLTIME },
    { id: "double", name: "Double chance", sub: () => "Two of the three results in one bet" },
    { id: "dnb", name: "Draw no bet", sub: () => "If it ends level, your stake comes back" },
    { id: "score", name: "Correct score", sub: () => "The score after " + FULLTIME }
  ];
  const marketName = (id) => MARKETS.find((m) => m.id === id).name;
  const priceNodes = new Map();

  function priceCell(s) {
    return el("span", { class: "price" }, el("span", { class: "price-now" }), el("small", { class: "price-was" }));
  }

  function selButton(s, cls, ...inner) {
    const cell = priceCell(s);
    const b = el("button", { type: "button", class: cls, "data-sel": s.id, "aria-pressed": "false", onclick: () => toggle(s.id) }, ...inner, cell);
    priceNodes.set(s.id, { b, now: cell.children[0], was: cell.children[1] });
    return b;
  }

  const rowButton = (s) => selButton(s, "row",
    el("span", { class: "row-text" }, el("span", { class: "row-name" }, s.row), el("span", { class: "row-now" + (s.now === "Wins as it stands" ? " is-now" : "") }, s.now)));

  function finalWord(s) {
    const [h, a] = M.score;
    if (s.next !== undefined) return s.next === 1 ? "Won" : "Lost";
    if (s.void && s.void(h, a)) return "Stake back";
    return s.test(h, a) ? "Won" : "Lost";
  }

  function buildMarkets() {
    const keep = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.sel : null;
    priceNodes.clear();
    const all = Feed.selections();
    if (M.status === "closed") all.forEach((s) => { s.now = finalWord(s); });
    $("grid").replaceChildren(...MARKETS.map((m) => {
      const list = all.filter((s) => s.market === m.id);
      const head = el("div", { class: "market-head" }, el("h3", { id: "m-" + m.id }, m.name), el("p", {}, m.sub()));
      let body;
      if (list.every((s) => s.decided)) {
        const won = list.find((s) => s.decided === "won");
        body = el("p", { class: "settled" }, "Settled: " + won.row.toLowerCase() + ". Both teams have scored.");
      } else if (m.id === "total") {
        const lines = [...new Set(list.map((s) => s.line))];
        body = el("table", { class: "totals" },
          el("thead", {}, el("tr", {}, el("td", {}), el("th", { scope: "col" }, "Over"), el("th", { scope: "col" }, "Under"))),
          el("tbody", {}, lines.map((ln) => {
            const pair = list.filter((s) => s.line === ln);
            return el("tr", {},
              el("th", { scope: "row" }, el("span", { class: "row-name" }, String(ln)), el("span", { class: "row-now" }, pair[0].decided ? "Over won" : M.status === "closed" ? "Under won" : pair[0].label)),
              ...pair.map((s) => el("td", {}, s.decided ? el("span", { class: "price is-shut" }, s.decided === "won" ? "Won" : "Lost") : selButton(s, "cell", el("span", { class: "sr" }, s.name + " ")))));
          })));
      } else if (m.id === "score") {
        const col = (c) => list.filter((s) => s.col === c).sort((x, y) => x.order - y.order || (c === 0 ? x.row[0] - y.row[0] : 0)).slice(0, 5);
        body = el("div", { class: "scores" },
          [M.home + " win", "Draw", M.away + " win"].map((t, c) => el("div", { class: "score-col" }, el("h4", {}, t),
            col(c).length ? el("ul", {}, col(c).map((s) => el("li", {}, selButton(s, "duo", el("span", { class: "duo-name" }, s.row))))) : el("p", {}, "No longer possible"))),
          el("div", { class: "score-other" }, list.filter((s) => s.col === 3).map((s) => rowButton(s))));
      } else {
        body = el("ul", { class: "rows" }, list.map((s) => el("li", {}, rowButton(s))));
      }
      return el("section", { class: "market market-" + m.id, "aria-labelledby": "m-" + m.id }, head, body);
    }));
    updateMarkets();
    if (keep && priceNodes.has(keep)) priceNodes.get(keep).b.focus({ preventScroll: true });
  }

  function updateMarkets() {
    const shut = M.status !== "open" || !!acct.breakUntil;
    const paused = M.status === "checking" || M.status === "reopening";
    document.body.classList.toggle("is-shut", shut);
    priceNodes.forEach((n, id) => {
      const p = Feed.price(id);
      const chosen = slip.items.some((x) => x.id === id);
      const fresh = p && p.was !== null && Date.now() - p.movedAt < 9000 && !shut;
      if (M.status === "closed") text(n.now, "Closed");
      else if (paused) text(n.now, "Paused");
      else text(n.now, p ? odds(p.i) : "–");
      n.now.classList.toggle("is-word", paused || M.status === "closed");
      text(n.was, fresh ? "was " + odds(p.was) : "");
      n.was.className = "price-was" + (fresh ? (p.i > p.was ? " is-up" : " is-down") : "");
      n.b.classList.toggle("is-moved", !!fresh);
      n.b.setAttribute("aria-pressed", String(chosen));
      if (shut) n.b.setAttribute("aria-disabled", "true"); else n.b.removeAttribute("aria-disabled");
      const has = n.b.querySelector(".tick");
      if (chosen && !has) n.now.parentNode.prepend(tick());
      if (!chosen && has) has.remove();
    });
  }

  /* ---------- slip ---------- */

  const slip = {
    items: [], // { id, name, market, i, stake, err, note, why }
    phase: "edit", // edit | checking | receipt
    receipt: [],
    policy: store.get("policy", "ask"), // ask | better
    message: ""
  };
  let refuseNext = false;

  const saveSlip = () => { try { sessionStorage.setItem("touchline.slip", JSON.stringify(slip.items.map(({ id, i, stake }) => ({ id, i, stake })))); } catch { /* no storage */ } };

  function toggle(id) {
    if (acct.breakUntil) return say("You are on a break until " + day(acct.breakUntil) + ".");
    if (M.status !== "open") return say(stateWords().join(" "));
    if (slip.phase === "checking") return say("Wait until your bet has been checked.");
    if (slip.phase === "receipt") { slip.phase = "edit"; slip.receipt = []; }
    const at = slip.items.findIndex((x) => x.id === id);
    if (at >= 0) {
      say(slip.items[at].name + " removed from your slip.");
      slip.items.splice(at, 1);
    } else {
      const s = Feed.get(id);
      if (!s) return;
      slip.items.push({ id, name: s.name, market: marketName(s.market), i: Feed.price(id).i, stake: "", err: "", note: "", why: "" });
      say(s.name + " added to your slip at " + odds(Feed.price(id).i) + ".");
    }
    changed();
  }

  function changed() {
    saveSlip();
    updateMarkets();
    drawSlip();
    drawBar();
  }

  /* Accepts 5, 5.5, £5.00, 1,000 and spaces. Returns pence, null when empty, or an error. */
  function readStake(raw) {
    const t = raw.replace(/[£\s]/g, "");
    if (!t) return { empty: true };
    if (/^\d{1,3}(,\d{3})+(\.\d{1,2})?$/.test(t) || /^\d*(\.\d{0,2})?$/.test(t)) {
      const v = Math.round(parseFloat(t.replace(/,/g, "")) * 100);
      if (Number.isFinite(v)) return { p: v };
    }
    return { err: "Write the stake in pounds and pence, like 5.50" };
  }

  function live(item) {
    const s = Feed.get(item.id);
    if (!s || M.status === "closed") return "gone";
    if (M.status !== "open") return "paused";
    const cur = Feed.price(item.id).i;
    if (cur !== item.i) {
      if (slip.policy === "better" && cur > item.i) {
        item.note = "Moved in your favour: " + odds(item.i) + " is now " + odds(cur) + ".";
        item.i = cur;
        return "ok";
      }
      return "moved";
    }
    return "ok";
  }

  const totalStake = () => slip.items.reduce((t, x) => t + (readStake(x.stake).p || 0), 0);

  function removeItem(item) {
    slip.items = slip.items.filter((x) => x !== item);
    changed();
    if (!slip.items.length && $("sheet").open) $("sheet").close();
    else { const h = $("slipTitle"); if (h) h.focus(); }
  }

  let nodes = null; // live parts of the slip, so typing is never interrupted

  function drawSlip() {
    const root = $("slip");
    const inside = root.contains(document.activeElement) ? document.activeElement.id : null;
    nodes = { items: new Map() };
    const title = (t) => el("h2", { id: "slipTitle", tabindex: "-1" }, t);
    const close = el("button", { type: "button", class: "text-btn slip-close", onclick: () => $("sheet").close() }, "Close");
    nodes.score = el("p", { class: "slip-score" });

    if (acct.breakUntil) {
      root.replaceChildren(el("div", { class: "slip-head" }, title("Bet slip"), close),
        el("div", { class: "slip-body" }, el("p", {}, "You are on a break until " + day(acct.breakUntil) + ". You cannot bet or deposit before then. Open bets settle as normal.")));
      return;
    }

    if (slip.phase === "receipt") {
      const got = slip.receipt;
      root.replaceChildren(
        el("div", { class: "slip-head" }, title(got.length === 1 ? "Bet accepted" : got.length + " bets accepted"), close),
        el("div", { class: "slip-body" },
          el("ul", { class: "bets" }, got.map((b) => el("li", { class: "bet" },
            el("div", { class: "bet-top" }, el("div", {}, el("strong", {}, b.name), el("span", {}, b.market + ", " + M.home + " v " + M.away)), el("span", { class: "bet-price" }, odds(b.i))),
            b.note ? el("p", { class: "bet-note" }, b.note) : null,
            outcome(b.stake, b.i),
            el("dl", { class: "ref" }, el("div", {}, el("dt", {}, "Stake"), el("dd", {}, money(b.stake))), el("div", {}, el("dt", {}, "Accepted"), el("dd", {}, b.time)), el("div", {}, el("dt", {}, "Reference"), el("dd", {}, b.ref)))))),
          slip.items.length ? el("div", { class: "stop" }, el("p", {}, el("strong", {}, "Not placed: "), slip.items.map((x) => x.name).join(", ") + ". No money taken for " + (slip.items.length === 1 ? "it" : "them") + ".")) : null,
          el("p", { class: "quiet" }, "Balance " + money(acct.balance) + ". The bet is listed under the score.")),
        el("div", { class: "slip-foot" }, el("button", { type: "button", class: "btn btn-line btn-full", onclick: finish }, slip.items.length ? "Back to slip" : "Done")));
      return;
    }

    if (!slip.items.length) {
      root.replaceChildren(el("div", { class: "slip-head" }, title("Bet slip"), close),
        el("div", { class: "slip-body" }, el("p", { class: "quiet" }, "Nothing chosen. Choose a price to see what it costs and what it pays before you decide.")));
      return;
    }

    const busy = slip.phase === "checking";
    const list = slip.items.map((x, k) => {
      const id = "stake-" + x.id.replace(/\W/g, "_");
      const n = {};
      n.price = el("span", { class: "bet-price" });
      n.pay = el("span", { class: "bet-paid" });
      n.notice = el("div", { class: "notice" });
      n.input = el("input", {
        id, type: "text", inputmode: "decimal", autocomplete: "off", enterkeyhint: "done", "aria-describedby": id + "-e " + id + "-o", readonly: busy, value: x.stake,
        oninput: () => { x.stake = n.input.value; x.why = ""; if (x.err) check(x); saveSlip(); tuneSlip(); drawBar(); },
        onblur: () => { if (x.stake.trim()) { check(x); tuneSlip(); } },
        onkeydown: (e) => { if (e.key === "Enter") n.input.blur(); }
      });
      n.err = el("p", { class: "err", id: id + "-e" });
      n.out = el("div", { id: id + "-o" });
      nodes.items.set(x.id, n);
      return el("li", { class: "bet" },
        el("div", { class: "bet-top" }, el("div", {}, el("strong", {}, x.name), el("span", {}, x.market)), el("span", { class: "bet-right" }, n.price, n.pay)),
        n.notice,
        el("div", { class: "stake" },
          el("label", { for: id }, "Stake in pounds", slip.items.length > 1 ? el("span", { class: "sr" }, " on " + x.name) : null),
          el("div", { class: "stake-line" }, el("span", { class: "pound", "aria-hidden": "true" }, "£"), n.input,
            busy ? null : (n.remove = el("button", { type: "button", class: "text-btn", onclick: () => removeItem(x) }, "Remove", el("span", { class: "sr" }, " " + x.name)))),
          n.err),
        n.out);
    });

    nodes.total = el("dd", {});
    nodes.left = el("p", { class: "quiet" });
    nodes.msg = el("p", { class: "foot-msg", role: "status" });
    nodes.place = el("button", { type: "button", class: "btn btn-pen", id: "place", onclick: place });
    const radio = (v, t) => el("label", { class: "radio" }, el("input", { type: "radio", name: "policy", value: v, checked: slip.policy === v, disabled: busy, onchange: () => { slip.policy = v; store.set("policy", v); tuneSlip(); drawBar(); } }), el("span", {}, t));

    root.replaceChildren(
      el("div", { class: "slip-head" }, title("Bet slip"), close, nodes.score),
      el("div", { class: "slip-body" },
        slip.items.length > 1 ? el("p", { class: "quiet" }, "These come from one match, so they cannot be joined into a double. Each is its own bet with its own stake.") : null,
        el("ul", { class: "bets" }, list),
        el("fieldset", { class: "policy" }, el("legend", {}, "If the price changes before the bet is accepted"), radio("ask", "Ask me every time"), radio("better", "Take a better price, ask about a worse one"))),
      el("div", { class: "slip-foot" },
        nodes.msg,
        el("dl", { class: "total" }, el("dt", {}, "Total stake"), nodes.total),
        nodes.left,
        el("div", { class: "slip-act" },
          busy ? null : el("button", { type: "button", class: "btn btn-line", onclick: notNow }, "Not now"),
          nodes.place)));
    tuneSlip();
    if (inside && $(inside)) $(inside).focus({ preventScroll: true });
  }

  function outcome(p, i) {
    const back = returns(p, i);
    return el("dl", { class: "outcome" },
      el("div", {}, el("dt", {}, "If it loses, you lose"), el("dd", {}, money(p))),
      el("div", {}, el("dt", {}, "If it wins, you get"), el("dd", {}, money(back)), el("dd", { class: "quiet" }, money(back - p) + " profit, " + money(p) + " stake")));
  }

  function notNow() {
    if ($("sheet").open) $("sheet").close();
    else { slip.items = []; changed(); say("Slip cleared."); }
  }

  /* Updates words and figures without touching the field being typed in */
  function tuneSlip() {
    if (!nodes || !nodes.place) return;
    const busy = slip.phase === "checking";
    const total = totalStake();
    text(nodes.score, scoreWords() + ", " + (M.status === "closed" ? "full time" : Feed.minute() + "′"));
    let block = "";

    for (const x of slip.items) {
      const n = nodes.items.get(x.id);
      if (!n) continue;
      const st = live(x);
      const cur = Feed.price(x.id);
      const stake = readStake(x.stake);
      text(n.price, odds(x.i));
      text(n.pay, format === "dec" ? "paid at " + frac(x.i) : "");

      const key = busy ? "busy" : st + (st === "moved" ? cur.i : "") + (stake.p || 0) + x.why + x.note + M.status + format;
      if (n.key !== key) {
        n.key = key;
        const had = n.notice.contains(document.activeElement);
        const parts = [];
        if (!busy) {
          if (x.why) parts.push(el("p", {}, el("strong", {}, "Not placed, no money taken. "), st === "moved" ? "The price moved first." : x.why));
          if (st === "gone") parts.push(el("p", {}, "This market has closed. It cannot be bet on any more."));
          if (st === "paused") parts.push(el("p", {}, M.status === "offline" ? "Prices are paused. You can bet when the connection is back." : "Betting is paused. Your stake is kept, nothing has been sent."));
          if (st === "moved") {
            const to = cur.i;
            parts.push(el("p", {}, el("strong", {}, odds(x.i) + " is now " + odds(to) + ". "), stake.p ? money(stake.p) + " would get back " + money(returns(stake.p, to)) + ", not " + money(returns(stake.p, x.i)) + "." : to > x.i ? "It pays more if it wins." : "It pays less if it wins."));
            parts.push(el("div", { class: "notice-act" }, el("button", { type: "button", class: "btn btn-ink btn-small", id: "accept-" + x.id.replace(/\W/g, "_"), onclick: () => { x.i = to; x.note = ""; x.why = ""; changed(); $("slipTitle").focus(); } }, "Accept " + odds(to)), el("button", { type: "button", class: "btn btn-line btn-small", onclick: () => removeItem(x) }, "Remove bet")));
          }
        }
        n.notice.replaceChildren(...parts);
        n.notice.className = "notice" + (parts.length ? " stop" : "");
        if (n.remove) n.remove.hidden = st === "moved" && !busy;
        n.out.hidden = st === "moved" && !busy; // the notice carries the figures at the new price
        if (!parts.length && x.note) n.notice.replaceChildren(el("p", { class: "quiet" }, x.note));
        if (had) { const b = n.notice.querySelector("button"); (b || $("slipTitle")).focus({ preventScroll: true }); }
      }
      if (st === "gone") block = block || "Remove the closed bet first";
      if (st === "moved") block = block || (cur.i > x.i ? "The price is better now. Accept it or remove the bet" : "The price has dropped. Accept it or remove the bet");
      if (st === "paused") block = "Betting is paused";

      text(n.err, x.err);
      n.err.hidden = !x.err;
      if (x.err) n.input.setAttribute("aria-invalid", "true"); else n.input.removeAttribute("aria-invalid");

      const outKey = (stake.p || 0) + "@" + x.i;
      if (n.outKey !== outKey) {
        n.outKey = outKey;
        n.out.replaceChildren(stake.p ? outcome(stake.p, x.i) : el("p", { class: "quiet" }, "Enter a stake to see what you could lose and get back."));
      }
    }

    text(nodes.total, money(total));
    text(nodes.left, acct.in ? "Balance " + money(acct.balance) + ". Weekly loss limit: " + money(lossLeft()) + " left." : "Log in to see your balance and limit.");
    const p = nodes.place;
    p.dataset.block = block;
    p.classList.toggle("is-waiting", (!!block && acct.in) || busy);
    if (busy) {
      text(p, "Checking, up to 5 s");
      text(nodes.msg, "Sent to be checked. Not accepted yet.");
      p.setAttribute("aria-disabled", "true");
    } else {
      p.removeAttribute("aria-disabled");
      text(p, !acct.in ? "Log in to bet" : total ? "Place bet" + (slip.items.length > 1 ? "s" : "") + ", " + money(total) : "Place bet");
      text(nodes.msg, slip.message || block);
    }
    nodes.msg.classList.toggle("is-on", !!nodes.msg.textContent);
  }

  function check(x) {
    const r = readStake(x.stake);
    x.err = "";
    if (r.empty) x.err = "Enter a stake" + (slip.items.length > 1 ? ", or remove this bet" : "");
    else if (r.err) x.err = r.err;
    else if (r.p < 10) x.err = "The smallest stake is 10p";
    else if (acct.in && totalStake() > lossLeft()) x.err = "Your weekly loss limit has " + money(lossLeft()) + " left. Enter that or less";
    else if (acct.in && totalStake() > acct.balance) x.err = "Your balance is " + money(acct.balance) + ". Enter that or less";
    return !x.err;
  }

  function place() {
    if (slip.phase === "checking") return;
    if (!acct.in) { logIn(); return; }
    slip.message = "";
    const bad = slip.items.filter((x) => !check(x));
    tuneSlip();
    if (bad.length) { nodes.items.get(bad[0].id).input.focus(); return; }
    if (nodes.place.dataset.block) {
      const b = $("slip").querySelector(".notice-act button");
      if (b) b.focus();
      return;
    }
    slip.phase = "checking";
    slip.items.forEach((x) => { x.why = ""; x.note = ""; });
    drawSlip();
    drawBar();
    $("slipTitle").focus({ preventScroll: true });
    setTimeout(answer, CHECK_MS);
  }

  const ref = () => {
    const c = "23456789ABCDEFGHJKMNPQRSTVWXYZ";
    const r = (n) => Array.from({ length: n }, () => c[Math.floor(Math.random() * c.length)]).join("");
    return "T" + r(2) + " " + r(3) + " " + r(3);
  };

  function answer() {
    const left = [];
    slip.receipt = [];
    for (const x of slip.items) {
      const st = live(x);
      const sel = Feed.get(x.id);
      if (refuseNext) x.why = "The trader turned this bet down at " + odds(x.i) + ".";
      else if (!acct.in) x.why = "You were logged out before it was accepted.";
      else if (st === "gone") x.why = "The market closed first.";
      else if (st === "paused") x.why = "Betting was paused before it was accepted.";
      else if (st === "moved") x.why = "The price moved first.";
      if (x.why) { left.push(x); continue; }
      const stake = readStake(x.stake).p;
      acct.balance -= stake;
      const b = { id: x.id, name: x.name, market: x.market, i: x.i, note: x.note, stake, listed: sel.listed, state: "open", ref: ref(), time: new Date().toLocaleTimeString("en-GB") };
      bets.unshift(b);
      slip.receipt.push(b);
    }
    refuseNext = false;
    slip.items = left;
    slip.phase = slip.receipt.length ? "receipt" : "edit";
    drawAccount();
    drawMine();
    changed();
    if ($("slip").offsetParent) $("slipTitle").focus({ preventScroll: true });
    say(slip.receipt.length ? "Bet accepted." : "Bet not placed. No money was taken.");
  }

  function finish() {
    slip.receipt = [];
    slip.phase = "edit";
    changed();
    if (!slip.items.length && $("sheet").open) $("sheet").close();
  }

  /* phone: slip bar and sheet; wide: the same slip stands beside the markets */
  function drawBar() {
    const bar = $("bar");
    const n = slip.items.length;
    const show = !wide.matches && (n > 0 || slip.phase === "receipt") && !acct.breakUntil;
    bar.hidden = !show;
    document.body.classList.toggle("has-bar", show);
    if (!show) { bar.replaceChildren(); return; }
    let a, b, go;
    if (slip.phase === "receipt") { a = "Bet accepted"; b = "Reference " + slip.receipt[0].ref; go = "See bet"; }
    else if (slip.phase === "checking") { a = "Checking your bet"; b = "Not accepted yet"; go = "See slip"; }
    else {
      const states = slip.items.map(live);
      const x = slip.items[0];
      a = n === 1 ? x.name : n + " separate bets";
      b = states.includes("paused") ? "Betting is paused, slip kept"
        : states.includes("gone") ? (n === 1 ? "This market has closed" : "A market has closed")
        : states.includes("moved") ? (n === 1 ? odds(x.i) + " is now " + odds(Feed.price(x.id).i) : "A price has changed")
        : n === 1 ? x.market + " at " + odds(x.i) : "In your slip";
      go = totalStake() || states.includes("gone") ? "See slip" : "Enter stake";
    }
    if (!bar.firstChild) bar.append(el("div", {}, el("strong", {}), el("span", {})), el("button", { type: "button", class: "btn btn-white", onclick: openSheet }));
    text(bar.querySelector("strong"), a);
    text(bar.querySelector("span"), b);
    text(bar.querySelector("button"), go);
  }

  function openSheet() {
    drawSlip();
    $("sheet").showModal();
    document.documentElement.classList.add("no-scroll");
    const empty = slip.phase === "edit" && slip.items.length === 1 && !slip.items[0].stake;
    if (empty && nodes.items.size) nodes.items.values().next().value.input.focus();
    else $("slipTitle").focus();
  }

  function seat() {
    if (wide.matches) {
      if ($("sheet").open) $("sheet").close();
      $("rail").append($("slip"));
    } else $("sheet").append($("slip"));
    drawBar();
  }
  wide.addEventListener("change", seat);

  for (const id of ["sheet", "play", "time"]) {
    const d = $(id);
    d.addEventListener("click", (e) => { if (e.target === d && id !== "time") d.close(); });
    d.addEventListener("close", () => {
      document.documentElement.classList.remove("no-scroll");
      if (id === "sheet" && slip.phase === "receipt" && !slip.items.length) finish();
      drawBar();
    });
  }

  /* Keep the sheet above the phone keyboard */
  if (window.visualViewport) {
    const fit = () => document.documentElement.style.setProperty("--kb", Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop) + "px");
    visualViewport.addEventListener("resize", fit);
    visualViewport.addEventListener("scroll", fit);
  }

  /* ---------- your bets ---------- */

  function settle(b, final) {
    const s = Feed.selections().find((x) => x.id === b.id);
    const [h, a] = M.score;
    const ng = /^ng(\d+)-(.)/.exec(b.id);
    if (ng) {
      const goals = M.events.filter((e) => e.type === "goal");
      if (goals.length >= +ng[1]) return ng[2] === (goals[ng[1] - 1].side ? "a" : "h") ? "won" : "lost";
      return final ? (ng[2] === "n" ? "won" : "lost") : null;
    }
    if (b.listed) return final ? (b.listed.includes(h + "-" + a) ? "lost" : "won") : null;
    if (!s) return "lost"; // a correct score that can no longer happen
    if (s.decided) return s.decided;
    if (!final) return null;
    return s.void && s.void(h, a) ? "void" : s.test(h, a) ? "won" : "lost";
  }

  function settleAll(final) {
    for (const b of bets) {
      if (b.state !== "open") continue;
      const r = settle(b, final);
      if (!r) continue;
      b.state = r;
      const back = r === "won" ? returns(b.stake, b.i) : r === "void" ? b.stake : 0;
      acct.balance += back;
      for (const o of [acct.session, acct.month]) { o.staked += b.stake; o.back += back; }
      acct.weekLost = Math.max(0, acct.weekLost + b.stake - back);
    }
    drawAccount();
    drawMine();
  }

  function drawMine() {
    $("mine").hidden = !bets.length;
    const all = Feed.selections();
    $("mineList").replaceChildren(...bets.map((b) => {
      const s = all.find((x) => x.id === b.id);
      const back = returns(b.stake, b.i);
      const line = b.state === "won" ? "Won. " + money(back) + " paid to your balance" : b.state === "lost" ? "Lost" : b.state === "void" ? "Level at full time. Stake returned" : s ? s.now : "";
      const fig = b.state === "won" ? [money(back - b.stake), "up"] : b.state === "lost" ? [money(b.stake), "down"] : b.state === "void" ? [money(0), "level"] : [money(back), "back if it wins"];
      return el("li", {},
        el("div", {}, el("strong", {}, b.name), el("span", {}, money(b.stake) + " at " + odds(b.i)), el("span", { class: "mine-now" }, line)),
        el("div", { class: "mine-fig" }, el("strong", {}, fig[0]), el("span", {}, fig[1])));
    }));
  }

  /* ---------- limits, breaks, activity ---------- */

  const BREAKS = [["24 hours", 1], ["1 week", 7], ["1 month", 30], ["6 weeks", 42]];
  let editing = null;
  let chosenBreak = null;

  function openPlay(where) {
    editing = null;
    chosenBreak = null;
    drawPlay();
    if (!$("play").open) $("play").showModal();
    document.documentElement.classList.add("no-scroll");
    const t = $(where || "playTitle");
    t.focus();
    if (where) t.scrollIntoView({ block: "start" });
  }

  function drawPlay() {
    const s = acct.session;
    const m = { staked: acct.month.staked, back: acct.month.back, minutes: acct.month.minutes + minutesHere() - 24 };
    const row = (name, a, b, strong) => el("tr", { class: strong ? "is-net" : null }, el("th", { scope: "row" }, name), el("td", {}, a), el("td", {}, b));
    const d = $("play");

    const breakPart = acct.breakUntil
      ? el("section", {}, el("h3", { id: "breakTitle", tabindex: "-1" }, "You are on a break"), el("p", {}, "It ends " + day(acct.breakUntil) + ". Until then you cannot bet or deposit. You can still withdraw, and open bets settle as normal."))
      : el("section", {},
        el("h3", { id: "breakTitle", tabindex: "-1" }, "Take a break"),
        el("fieldset", { class: "chips" }, el("legend", {}, "For how long?"),
          BREAKS.map(([t, n]) => el("label", {}, el("input", { type: "radio", name: "brk", value: n, checked: chosenBreak === n, onchange: () => { chosenBreak = n; words(); } }), el("span", {}, t)))),
        el("p", { id: "breakWords", class: "quiet" }),
        el("button", { type: "button", class: "btn btn-ink", id: "breakGo", onclick: startBreak }, "Start break"));

    function words() {
      const [t] = BREAKS.find((x) => x[1] === chosenBreak) || [];
      text(d.querySelector("#breakWords"), t ? "Starts now and ends " + day(new Date(Date.now() + chosenBreak * 864e5)) + ". It cannot be ended early. You cannot bet or deposit, you can still withdraw, open bets settle as normal and your slip is cleared." : "Betting and deposits stop at once. You choose the length.");
      text(d.querySelector("#breakGo"), t ? "Start break of " + t : "Start break");
    }

    const limit = (key, name, extra) => {
      const L = acct.limits[key];
      return el("li", {},
        el("div", { class: "limit-line" },
          el("div", {}, el("strong", {}, name), el("span", {}, money(L.amount) + " " + PERIOD[L.days] + (extra ? ". " + extra : ""))),
          editing === key ? null : el("button", { type: "button", class: "text-btn", onclick: () => { editing = key; drawPlay(); $("limitAmount").focus(); } }, "Change", el("span", { class: "sr" }, " " + name.toLowerCase()))),
        L.next ? el("p", { class: "quiet" }, "You asked to raise it to " + money(L.next.amount) + " " + PERIOD[L.next.days] + " on " + day(L.next.at) + ", if you confirm it then. Until that time it stays at " + money(L.amount) + ".") : null,
        editing === key ? limitForm(key, name) : null);
    };

    d.replaceChildren(
      el("div", { class: "panel-head" }, el("h2", { id: "playTitle", tabindex: "-1" }, "Limits and breaks"), el("button", { type: "button", class: "text-btn", onclick: () => d.close() }, "Close")),
      el("div", { class: "panel-body" },
        !acct.in ? el("section", {}, el("p", {}, "Log in to see your activity and change your limits."), el("button", { type: "button", class: "btn btn-ink", onclick: () => { logIn(); drawPlay(); $("playTitle").focus(); } }, "Log in")) : [
        el("section", {}, el("h3", { id: "activityTitle", tabindex: "-1" }, "Your activity"),
          el("table", { class: "activity" },
            el("thead", {}, el("tr", {}, el("td", {}), el("th", { scope: "col" }, "This visit"), el("th", { scope: "col" }, "This month"))),
            el("tbody", {}, row("Time", hours(minutesHere()), hours(m.minutes)), row("Staked", money(s.staked), money(m.staked)), row("Paid back", money(s.back), money(m.back)), row("Net", netWords(net(s)), netWords(net(m)), true))),
          openStakes() ? el("p", { class: "quiet" }, money(openStakes()) + " more is on bets that have not finished.") : null),
        breakPart,
        el("section", {}, el("h3", {}, "Limits"),
          el("ul", { class: "limits" }, limit("deposit", "Deposit limit"), limit("loss", "Loss limit", money(lossLeft()) + " left"))),
        el("section", {}, el("h3", {}, "Time check"),
          el("fieldset", { class: "chips" }, el("legend", {}, "Show me my time and result every"),
            [15, 30, 60].map((n) => el("label", {}, el("input", { type: "radio", name: "every", value: n, checked: acct.every === n, onchange: () => { acct.every = n; acct.checked = Math.floor(minutesHere() / n); } }), el("span", {}, n + " min")))))],
        el("section", {}, el("h3", {}, "Stop for longer"),
          el("p", {}, el("a", { href: "not-built.html" }, "Close your Touchline account to betting for 6 months or more")),
          el("p", {}, el("a", { href: "https://www.gamstop.co.uk" }, "GAMSTOP"), " blocks you from every licensed gambling site in Great Britain."),
          el("p", {}, "Talk to someone, free, 24 hours: National Gambling Helpline ", el("a", { href: "tel:08088020133" }, "0808 8020 133"))),
        el("section", { class: "panel-end" },
          acct.in ? el("a", { href: "not-built.html" }, "Withdraw money") : null,
          acct.in ? el("button", { type: "button", class: "text-btn", onclick: () => { d.close(); logOut(); } }, "Log out") : null)));
    if (!acct.breakUntil && acct.in) words();
  }

  function startBreak() {
    if (!chosenBreak) {
      const w = $("breakWords");
      w.textContent = "Choose a length first.";
      w.className = "err";
      $("play").querySelector("[name=brk]").focus();
      return;
    }
    acct.breakUntil = new Date(Date.now() + chosenBreak * 864e5);
    slip.items = [];
    slip.phase = "edit";
    drawAccount();
    changed();
    drawPlay();
    $("breakTitle").focus();
    say("Your break has started.");
  }

  function limitForm(key, name) {
    const L = acct.limits[key];
    const amount = el("input", { id: "limitAmount", type: "text", inputmode: "decimal", autocomplete: "off", "aria-describedby": "limitWords", oninput: preview });
    const period = el("select", { id: "limitDays", onchange: preview }, [[1, "24 hours"], [7, "7 days"], [30, "1 month"]].map(([v, t]) => el("option", { value: v, selected: L.days === v }, t)));
    const words = el("p", { id: "limitWords", class: "quiet", role: "status" }, "Lower limits start at once. Higher ones start after 24 hours, once you have confirmed again.");
    const read = () => { const r = readStake(amount.value); return r.p ? { p: r.p, days: +period.value, up: r.p / +period.value > L.amount / L.days + 0.01 } : null; };
    function preview() {
      const r = read();
      words.className = "quiet";
      text(words, !r ? "Lower limits start at once. Higher ones start after 24 hours, once you have confirmed again." : (key === "loss" ? "You can lose" : "You can deposit") + " up to " + money(r.p) + " " + PERIOD[r.days] + ". " + (r.up ? "This is higher, so we will ask you again on " + day(new Date(Date.now() + 864e5)) + "." : "This starts as soon as you save it."));
    }
    return el("form", { class: "limit-form", novalidate: true, onsubmit: (e) => {
      e.preventDefault();
      const r = read();
      if (!r) { words.className = "err"; words.textContent = "Write an amount in pounds, like 20"; amount.focus(); return; }
      if (r.up) L.next = { amount: r.p, days: r.days, at: new Date(Date.now() + 864e5) };
      else { L.amount = r.p; L.days = r.days; L.next = null; }
      editing = null;
      drawPlay();
      tuneSlip();
      $("playTitle").focus({ preventScroll: true });
      say(name + (r.up ? ": raise asked for." : " saved."));
    } },
      el("div", { class: "limit-fields" },
        el("div", {}, el("label", { for: "limitAmount" }, "New limit in pounds"), amount),
        el("div", {}, el("label", { for: "limitDays" }, "For each"), period)),
      words,
      el("div", { class: "limit-act" }, el("button", { class: "btn btn-ink", type: "submit" }, "Save limit"), el("button", { class: "btn btn-line", type: "button", onclick: () => { editing = null; drawPlay(); } }, "Cancel")));
  }

  $("openPlay").addEventListener("click", () => openPlay());

  function timeCheck() {
    const d = $("time");
    const go = (t, fn) => el("button", { type: "button", class: "btn btn-line", onclick: () => { d.close(); fn && fn(); } }, t);
    const open = openStakes();
    d.replaceChildren(el("div", { class: "panel-body" },
      el("h2", { id: "timeTitle", tabindex: "-1" }, "You have been here " + hours(minutesHere())),
      el("p", { class: "time-net" }, "You are " + (net(acct.session) === 0 ? "level" : netWords(net(acct.session))) + "." + (open ? " " + money(open) + " more is on bets that have not finished." : "")),
      el("div", { class: "four" }, go("Take a break", () => openPlay("breakTitle")), go("See activity", () => openPlay("activityTitle")), go("Log out", logOut), go("Carry on"))));
    d.showModal();
    $("timeTitle").focus();
  }

  function logOut() {
    acct.in = false;
    slip.message = "";
    drawAccount();
    drawSlip();
    drawBar();
    say("You are logged out. Your slip is kept.");
  }
  function logIn() { // the real product goes through the login page; the slip and its prices are checked again
    acct.in = true;
    slip.message = "You are logged in again. Check the price, then place the bet.";
    drawAccount();
    drawSlip();
  }

  /* ---------- feed ---------- */

  Feed.on((type, data) => {
    if (type === "tick") { updateMarkets(); tuneSlip(); drawBar(); }
    if (type === "event") { latest = data; drawMatch(); if (data.type === "nogoal") say(EVENT.nogoal()); }
    if (type === "score") {
      latest = M.events[M.events.length - 1];
      settleAll(false);
      drawMatch();
      buildMarkets();
      tuneSlip();
      say(EVENT.goal(latest) + ".");
    }
    if (type === "status") {
      if (data === "closed") settleAll(true);
      drawMatch();
      if (data === "closed") buildMarkets(); else updateMarkets();
      tuneSlip();
      drawBar();
      say(data === "open" ? "Betting is open again." : stateWords().join(" "));
    }
    if (type === "second") {
      drawState();
      drawAccount();
      if (M.clock % 6 === 0) { drawMatch(); updateMarkets(); tuneSlip(); }
      const due = Math.floor(minutesHere() / acct.every);
      if (acct.checked === null) acct.checked = due;
      if (due > acct.checked && acct.in && !acct.breakUntil && slip.phase !== "checking" && !document.querySelector("dialog[open]")) {
        acct.checked = due;
        timeCheck();
      }
    }
  });

  addEventListener("offline", () => Feed.demo.cut(true));
  addEventListener("online", () => Feed.demo.cut(false));

  $("demo").addEventListener("click", (e) => {
    const b = e.target.closest("[data-demo]");
    if (!b) return;
    const k = b.dataset.demo;
    if (k === "cut") {
      const on = M.status !== "offline";
      Feed.demo.cut(on);
      b.textContent = on ? "Restore connection" : "Cut connection";
    } else if (k === "reject") { refuseNext = true; b.textContent = "Next bet will be refused"; setTimeout(() => { b.textContent = "Refuse next bet"; }, 4000); }
    else if (k === "logout") logOut();
    else if (k === "check") timeCheck();
    else Feed.demo[k]();
  });

  /* ---------- start ---------- */

  acct.checked = Math.floor(minutesHere() / acct.every);
  try {
    for (const k of JSON.parse(sessionStorage.getItem("touchline.slip")) || []) {
      const s = Feed.get(k.id);
      if (s) slip.items.push({ id: k.id, name: s.name, market: marketName(s.market), i: k.i, stake: k.stake, err: "", note: "", why: "" });
    }
  } catch { /* nothing saved */ }

  drawAccount();
  drawMatch();
  buildMarkets();
  drawSlip();
  seat();
  drawMine();
  Feed.start();

  new IntersectionObserver(([e]) => $("strip").classList.toggle("is-on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe($("score"));
})();
