#!/usr/bin/env node
// Renders a page in headless Chrome at several widths, saves screenshots, and measures what is
// really on screen: contrast, overflow, target size, focus visibility, labels, type and radius counts.
// Needs Node 22+ and Chrome/Chromium/Edge. No packages to install.
//
//   node inspect-page.mjs <url-or-file> [--out dir] [--widths 375,768,1440] [--dark] [--wait 400] [--json]
//                         [--click "css selector"]   click before measuring (open a menu, a dialog, a tab);
//                                                   several clicks in order: --click "#add ;; .basket ;; #pay"
//                         [--js "code"]              run code in the page first, to reach a state no click reaches
//                                                   (a price change, a lost connection): --js "feed.suspend()"
//
// Exit code: 0 = no errors, 1 = errors found, 2 = could not run.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir, platform } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const VALUED = new Set(['out', 'widths', 'wait', 'click', 'js']);
const opt = {}, positional = [];
for (let i = 0; i < argv.length; i++) {
  if (!argv[i].startsWith('--')) { positional.push(argv[i]); continue; }
  const k = argv[i].slice(2);
  opt[k] = VALUED.has(k) ? argv[++i] : true;
}
const die = (m) => { console.error(m); process.exit(2); };
if (!positional[0]) die('usage: node inspect-page.mjs <url-or-file> [--out dir] [--widths 375,768,1440] [--dark] [--click sel] [--json]');
if (typeof WebSocket === 'undefined') die('Node 22 or newer is needed (built-in WebSocket).');

const target = /^(https?|file):/.test(positional[0]) ? positional[0] : pathToFileURL(resolve(positional[0])).href;
if (target.startsWith('file:') && !existsSync(new URL(target))) die(`File not found: ${positional[0]}`);
const out = resolve(opt.out || 'design-shots');
const widths = String(opt.widths || '375,768,1440').split(',').map(Number);
if (widths.some((w) => !(w >= 200 && w <= 4000))) die('--widths takes numbers from 200 to 4000, e.g. 375,1440');
const settle = Number(opt.wait || 400);

const candidates = [process.env.CHROME_PATH,
  ...(platform() === 'darwin' ? ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'] : []),
  ...(platform() === 'win32' ? [`${process.env.PROGRAMFILES}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env['PROGRAMFILES(X86)']}\\Microsoft\\Edge\\Application\\msedge.exe`] : []),
  ...['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge']
    .flatMap((n) => (process.env.PATH || '').split(':').map((d) => join(d, n)))];
const chrome = candidates.find((p) => p && existsSync(p));
if (!chrome) die('Chrome, Chromium or Edge not found. Set CHROME_PATH, or take screenshots with the browser tools you have.');

const profile = mkdtempSync(join(tmpdir(), 'inspect-page-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
  '--no-default-browser-check', '--hide-scrollbars', '--disable-extensions', '--mute-audio', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cleanup = async () => {
  proc.kill();
  await Promise.race([new Promise((r) => proc.once('exit', r)), sleep(3000)]);
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { /* temp folder, the OS clears it */ }
};
const watchdog = setTimeout(async () => { console.error('Timed out after 90 s.'); await cleanup(); process.exit(2); }, 90000);

async function connect() {
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 150 && !existsSync(portFile); i++) await sleep(100);
  if (!existsSync(portFile)) throw new Error('Chrome did not start.');
  await sleep(50);
  const port = readFileSync(portFile, 'utf8').split('\n')[0];
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error('Could not connect to Chrome.')); });
  let id = 0; const pending = new Map(), listeners = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.j(new Error(m.error.message)) : p.r(m.result); }
    else listeners.forEach((l) => l(m));
  };
  return {
    send: (method, params = {}) => new Promise((r, j) => { pending.set(++id, { r, j }); ws.send(JSON.stringify({ id, method, params })); }),
    on: (l) => listeners.push(l),
  };
}

// Runs inside the page.
function audit() {
  const F = []; const add = (level, rule, msg, el) => F.push({ level, rule, msg, where: el ? path(el) : '' });
  const path = (el) => {
    const n = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''));
    return (el.parentElement && el.parentElement !== document.body ? n(el.parentElement) + ' > ' : '') + n(el);
  };
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const rgba = (c) => { // any CSS color, including oklch and color-mix, through the canvas
    if (memo.has(c)) return memo.get(c);
    cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1);
    const d = cv.getImageData(0, 0, 1, 1).data; const v = [d[0], d[1], d[2], d[3] / 255]; memo.set(c, v); return v;
  };
  const over = (t, b) => [0, 1, 2].map((i) => t[i] * t[3] + b[i] * (1 - t[3])).concat(1);
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const visible = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: false }) && el.getBoundingClientRect().width > 1 && el.getBoundingClientRect().height > 1;
  const hidden = (el) => { const s = getComputedStyle(el); return s.clipPath !== 'none' && el.getBoundingClientRect().width <= 2 || s.clip === 'rect(0px, 0px, 0px, 0px)'; };
  const backdrop = (el) => { // solid color behind an element, or null when an image, gradient or positioned layer is involved
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] === 1) break; }
      if ((s.position === 'absolute' || s.position === 'fixed') && c[3] < 1 && e !== el.ownerDocument.body) return null;
    }
    return layers.reverse().reduce((b, l) => over(l, b), rgba(matchMedia('(prefers-color-scheme: dark)').matches && getComputedStyle(document.documentElement).colorScheme.includes('dark') ? '#121212' : '#fff'));
  };
  const W = document.documentElement.clientWidth;

  if (!document.documentElement.lang) add('error', 'lang', 'html element has no lang attribute');
  if (!document.title.trim()) add('error', 'title', 'page has no title');
  const vp = document.querySelector('meta[name=viewport]');
  if (!vp) add('error', 'viewport', 'no viewport meta tag, so phones show a shrunken desktop page');
  else if (/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?\b/.test(vp.content)) add('error', 'viewport', 'zoom is disabled');

  if (document.documentElement.scrollWidth > W + 1) {
    const scrolls = (e) => { for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX) && p !== document.body && p !== document.documentElement) return true; return false; };
    const wide = [...document.body.querySelectorAll('*')].filter((e) => visible(e) && e.getBoundingClientRect().right > W + 1 && !scrolls(e));
    add('error', 'overflow', `page scrolls sideways: content ${document.documentElement.scrollWidth}px in a ${W}px window`, wide.at(-1) || null);
  }

  const sizes = {}, families = {}, weights = {}, radii = {}, shadows = new Set(); let textSeen = 0, unmeasured = 0, centered = 0, blocks = 0;
  const lowContrast = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const text = walker.currentNode.nodeValue.trim(); const el = walker.currentNode.parentElement;
    if (!text || seen.has(el) || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName)) continue; seen.add(el);
    if (!visible(el) || hidden(el)) continue;
    const s = getComputedStyle(el), px = parseFloat(s.fontSize), w = +s.fontWeight; textSeen++;
    if (!el.closest('svg')) { sizes[px] = (sizes[px] || 0) + 1; weights[w] = (weights[w] || 0) + 1; const f = s.fontFamily.split(',')[0].replace(/["']/g, ''); families[f] = (families[f] || 0) + 1; }
    if (px < 12) add('warn', 'small-text', `${px}px text: "${text.slice(0, 40)}"`, el);
    if (/^(P|LI|DD|BLOCKQUOTE)$/.test(el.tagName) && text.length > 90) {
      blocks++; if (s.textAlign === 'center') centered++;
      const ch = el.textContent.trim().length / Math.max(1, Math.round(el.getBoundingClientRect().height / (parseFloat(s.lineHeight) || px * 1.3))); // characters on an average line
      if (ch > 90) add('warn', 'line-length', `about ${Math.round(ch)} characters per line; 45 to 75 reads best`, el);
      if (parseFloat(s.lineHeight) / px < 1.35) add('warn', 'line-height', `line height ${(parseFloat(s.lineHeight) / px).toFixed(2)} on a paragraph`, el);
      if (s.textAlign === 'justify') add('warn', 'justified', 'justified text leaves uneven gaps on screen', el);
    }
    const disabled = el.closest('[disabled],[aria-disabled=true],fieldset[disabled]');
    const fg = rgba(s.color), bg = backdrop(el);
    if (!bg || s.webkitTextFillColor && rgba(s.webkitTextFillColor)[3] === 0) { unmeasured++; continue; }
    if (disabled) continue;
    const r = ratio(over(fg, bg), bg), need = px >= 24 || (px >= 18.66 && w >= 700) ? 3 : 4.5;
    if (r < need - 0.005) { const k = s.color + '|' + bg.slice(0, 3).map(Math.round); const v = lowContrast.get(k) || { n: 0, r, need, el, text }; v.n++; lowContrast.set(k, v); }
  }
  for (const v of lowContrast.values()) add('error', 'contrast', `${v.r.toFixed(2)}:1, needs ${v.need}:1, ${v.n} place(s), e.g. "${v.text.slice(0, 40)}"`, v.el);
  if (blocks >= 3 && centered / blocks > 0.5) add('warn', 'centered', `${centered} of ${blocks} long paragraphs are centered`);

  const interactive = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=checkbox],[role=switch],[tabindex]:not([tabindex="-1"])')].filter(visible);
  const boxOf = (e) => { // a label or stretched ::after makes the real target bigger than the control
    const l = e.closest('label') || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`)); const b = e.getBoundingClientRect();
    const a = getComputedStyle(e, '::after'); if (a.content !== 'none' && a.position === 'absolute') return { width: Math.max(b.width, parseFloat(a.width) || 0), height: Math.max(b.height, parseFloat(a.height) || 0) };
    if (l && /checkbox|radio/.test(e.type)) return l.getBoundingClientRect(); return b;
  };
  const phone = W < 600; const small = [], tight = [];
  for (const e of interactive) {
    if (hidden(e) || e.disabled) continue;
    const s = getComputedStyle(e), b = boxOf(e);
    const inline = e.tagName === 'A' && s.display === 'inline' && [...e.parentElement.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim().length > 1);
    if (!inline) { if (Math.min(b.width, b.height) < 24) small.push([e, b]); else if (phone && b.height < 40) tight.push([e, b]); }
    const name = (e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(/\s+/).map((i) => i && document.getElementById(i)?.textContent).join('') || e.innerText || e.value && /submit|button|reset/.test(e.type) && e.value || e.title || e.querySelector?.('img[alt]:not([alt=""])')?.alt || e.querySelector?.('svg title')?.textContent || e.textContent || '').trim();
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) && !/submit|button|reset|image/.test(e.type)) {
      if (!e.labels?.length && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby')) add('error', 'label', `field has no label${e.placeholder ? ' (a placeholder is not a label)' : ''}`, e);
      if (phone && !/checkbox|radio|range|color|file/.test(e.type) && parseFloat(s.fontSize) < 16) add('warn', 'ios-zoom', `${s.fontSize} field text makes iPhones zoom in on focus; use 16px`, e);
    } else if (!name) add('error', 'name', 'control has no accessible name', e);
  }
  // WCAG 2.5.8: a small target passes when a 24px circle on its centre touches no other target
  const rects = interactive.filter((e) => !hidden(e)).map((e) => [e, e.getBoundingClientRect()]);
  const crowded = small.filter(([e]) => {
    const r = e.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
    return rects.some(([o, q]) => o !== e && !o.contains(e) && !e.contains(o) && Math.hypot(Math.max(q.x - x, 0, x - q.right), Math.max(q.y - y, 0, y - q.bottom)) < 12);
  });
  const roomy = small.filter((s) => !crowded.includes(s));
  for (const [e, b] of crowded.slice(0, 8)) add('error', 'target', `target ${Math.round(b.width)}x${Math.round(b.height)}px, under 24px and close to another target`, e);
  if (crowded.length > 8) add('error', 'target', `${crowded.length - 8} more crowded targets under 24px`);
  if (roomy.length) add('warn', 'target', `${roomy.length} target(s) under 24px, allowed because nothing is close, but hard to tap; add padding`, roomy[0][0]);
  if (tight.length) add('warn', 'target', `${tight.length} control(s) under 40px tall on a phone; 44 to 48 is comfortable`, tight[0][0]);

  for (const i of document.images) {
    if (!i.hasAttribute('alt')) add('error', 'alt', 'image has no alt attribute', i);
    if (i.complete && !i.naturalWidth && i.getAttribute('src')) add('error', 'image', `image did not load: ${i.getAttribute('src').slice(0, 80)}`, i);
    else if (visible(i) && i.naturalWidth && getComputedStyle(i).objectFit === 'fill') { const b = i.getBoundingClientRect(); const d = (b.width / b.height) / (i.naturalWidth / i.naturalHeight); if (d > 1.05 || d < 0.95) add('warn', 'image', 'image is stretched', i); }
  }
  const hs = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter((h) => h.checkVisibility()); let prev = 0;
  const h1 = hs.filter((h) => h.tagName === 'H1').length; if (h1 !== 1) add('warn', 'headings', `${h1} h1 elements; a page normally has one`);
  for (const h of hs) { const l = +h.tagName[1]; if (prev && l > prev + 1) add('warn', 'headings', `jumps from h${prev} to h${l}: "${h.textContent.trim().slice(0, 40)}"`, h); prev = l; }
  if (!document.querySelector('main,[role=main]')) add('warn', 'landmarks', 'no main landmark');

  for (const e of document.body.querySelectorAll('*')) {
    const s = getComputedStyle(e);
    if (s.opacity === '0' && e.innerText?.trim().length > 20 && !e.closest('[aria-hidden=true],[inert],dialog,[popover]')) add('error', 'invisible', `text stays invisible after scrolling: "${e.innerText.trim().slice(0, 40)}"`, e);
    if (!visible(e)) continue;
    if (s.borderTopLeftRadius !== '0px' && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.borderTopWidth !== '0px' || s.backgroundImage !== 'none')) radii[s.borderTopLeftRadius] = (radii[s.borderTopLeftRadius] || 0) + 1;
    if (s.boxShadow !== 'none') shadows.add(s.boxShadow);
    if (/hidden|clip/.test(s.overflowX) && s.textOverflow !== 'ellipsis' && e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 20 && [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())) add('error', 'clipped', `text is cut off: "${e.innerText.trim().slice(0, 40)}"`, e);
  }
  if (Object.keys(sizes).length > 9) add('warn', 'type-scale', `${Object.keys(sizes).length} different font sizes on one page`);
  if (Object.keys(families).length > 3) add('warn', 'type-scale', `${Object.keys(families).length} font families: ${Object.keys(families).join(', ')}`);
  if (shadows.size > 5) add('warn', 'depth', `${shadows.size} different shadows; define 3 to 5 levels`);
  // text or controls sticking out of the visible box they sit in
  const spilled = new Map();
  for (const e of [...seen, ...interactive]) {
    if (!visible(e) || hidden(e) || e.closest('svg') || getComputedStyle(e).display === 'inline') continue;
    let box = null, placed = false;
    for (let p = e; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (p !== e && /auto|scroll|hidden|clip/.test(s.overflowX + s.overflowY)) break; // scrollers and masks are meant to cut
      if (p !== e && (s.borderTopWidth !== '0px' && s.borderBottomWidth !== '0px' && s.borderTopStyle !== 'none' || rgba(s.backgroundColor)[3] > 0)) { box = p; break; }
      if (/absolute|fixed|sticky/.test(s.position) || s.transform !== 'none' || parseFloat(s.marginLeft) < 0 || parseFloat(s.marginRight) < 0 || parseFloat(s.marginTop) < 0 || parseFloat(s.marginBottom) < 0) { placed = true; break; }
    }
    if (!box || placed) continue;
    const a = e.getBoundingClientRect(), b = box.getBoundingClientRect(), d = Math.max(a.right - b.right, b.left - a.left, a.bottom - b.bottom, b.top - a.top);
    if (d > 2 && !spilled.has(box)) spilled.set(box, [e, d]);
  }
  for (const [box, [e, d]] of [...spilled].slice(0, 6)) add('error', 'spill', `content sticks ${Math.round(d)}px out of its box: "${(e.innerText || e.value || e.tagName).trim().slice(0, 40)}"`, box);
  const fonts = Object.keys(families).filter((f) => !/^(system-ui|-apple-system|ui-|serif|sans-serif|monospace|BlinkMac)/.test(f) && ![...document.fonts].some((x) => x.family.replace(/["']/g, '') === f && x.status === 'loaded'));
  return { findings: F, facts: { textElements: textSeen, contrastNotMeasurable: unmeasured, fontSizes: sizes, fontFamilies: families, fontWeights: weights, radii, shadows: shadows.size, controls: interactive.length, notWebfontLoaded: fonts, height: document.documentElement.scrollHeight } };
}

const focusProbe = () => { // what the focused element looks like; compared with the unfocused state
  const e = document.activeElement; if (!e || e === document.body) return null;
  const pick = (s) => [s.outlineStyle === 'none' || parseFloat(s.outlineWidth) === 0 ? 'none' : s.outline, s.boxShadow, s.borderColor, s.backgroundColor, s.color, s.textDecorationLine].join('|');
  const look = () => pick(getComputedStyle(e)) + pick(getComputedStyle(e, '::after')) + pick(getComputedStyle(e, '::before')) + [e.parentElement, e.parentElement?.parentElement, e.closest('label'), ...(e.labels || [])].filter(Boolean).map((x) => pick(getComputedStyle(x))).join('') + (e.nextElementSibling ? pick(getComputedStyle(e.nextElementSibling)) : '');
  const b = e.getBoundingClientRect(), on = look(); const label = (e.innerText || e.getAttribute('aria-label') || e.name || e.tagName).trim().slice(0, 40);
  const style = document.createElement('style'); style.textContent = '*,*::before,*::after{transition:none!important}'; document.head.append(style);
  const on2 = look(); e.blur(); const off = look(); e.focus({ focusVisible: true, preventScroll: true }); style.remove();
  const top = document.elementFromPoint(Math.min(Math.max(b.x + b.width / 2, 0), innerWidth - 1), Math.min(Math.max(b.y + b.height / 2, 0), innerHeight - 1));
  return { label, visible: on2 !== off || on !== on2, covered: !!top && !e.contains(top) && !top.contains(e) && !(e.labels && [...e.labels].some((l) => l.contains(top))), tag: e.tagName.toLowerCase() };
};

try {
  const c = await connect(); mkdirSync(out, { recursive: true });
  const consoleErrors = [];
  c.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text);
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') consoleErrors.push(`${m.params.entry.text} ${m.params.entry.url || ''}`.trim());
  });
  await Promise.all(['Page.enable', 'Runtime.enable', 'Log.enable'].map((m) => c.send(m)));
  if (opt.dark) await c.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
  const run = async (fn, arg) => {
    const r = await c.send('Runtime.evaluate', { expression: typeof fn === 'string' ? fn : `(${fn})(${arg ? JSON.stringify(arg) : ''})`, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value;
  };
  const report = { url: target, widths: {}, consoleErrors: [], shots: [] };
  for (const w of widths) {
    const mobile = w < 600, h = mobile ? 812 : w < 1000 ? 1024 : 900;
    await c.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile });
    await c.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    const loaded = new Promise((r) => { let done = false; c.on((m) => { if (!done && m.method === 'Page.loadEventFired') { done = true; r(); } }); });
    const nav = await c.send('Page.navigate', { url: target });
    if (nav.errorText) throw new Error(`Could not open ${target}: ${nav.errorText}`);
    await Promise.race([loaded, sleep(15000)]);
    await run('document.fonts.ready.then(() => 1)'); await sleep(settle);
    if (opt.js) { await run(`(async () => { ${opt.js} })()`); await sleep(settle); }
    let missed = '';
    if (opt.click) for (const sel of opt.click.split(';;').map((x) => x.trim())) { const ok = await run(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.click(); return true; })()`); if (!ok) { missed = sel; break; } await sleep(settle); }
    if (missed && w === widths.at(-1) && !Object.values(report.widths).some((x) => x.clicked)) throw new Error(`--click: nothing matches ${missed} at any width`);
    // scroll through once so lazy images and scroll-triggered content appear
    await run('(async () => { const y = scrollY; for (let p = 0; p < document.documentElement.scrollHeight && p < 20000; p += innerHeight * 0.8) { scrollTo({ top: p, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); } scrollTo({ top: y, behavior: "instant" }); })()');
    await sleep(settle);
    const tag = `${w}${opt.dark ? '-dark' : ''}${opt.click ? '-clicked' : ''}${opt.js ? '-state' : ''}`;
    const shoot = async (name, clip) => { const { data } = await c.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: !!clip, ...(clip && { clip: { ...clip, scale: 1 } }) }); const f = join(out, name); writeFileSync(f, Buffer.from(data, 'base64')); report.shots.push(f); };
    await shoot(`${tag}-1-first-screen.png`);
    await run('document.querySelectorAll("details:not([open])").forEach((d) => { d.open = true; d.dataset.inspectOpened = ""; })'); // text inside collapsed sections counts too
    const res = await run(audit);
    await run('document.querySelectorAll("details[data-inspect-opened]").forEach((d) => { d.open = false; delete d.dataset.inspectOpened; })'); res.facts.height = await run('document.documentElement.scrollHeight');
    const total = res.facts.height, step = mobile ? 1600 : 1800;
    if (total > h + 40) for (let y = 0, n = 2; y < total && n < 10; y += step, n++) await shoot(`${tag}-${n}-from-${y}px.png`, { x: 0, y, width: w, height: Math.min(step, total - y) });
    if (w === widths.at(-1) && !opt.click) { // walk the page with the Tab key
      await run('(document.activeElement?.blur(), scrollTo({ top: 0, behavior: "instant" }))'); const lost = [], covered = []; let stops = 0; let last = '';
      for (let i = 0; i < 40; i++) {
        for (const type of ['keyDown', 'keyUp']) await c.send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
        await sleep(15); const f = await run(focusProbe); if (!f) break; if (f.tag === 'iframe') continue; stops++;
        if (!f.visible) lost.push(f.label); if (f.covered) covered.push(f.label); last = f.label;
      }
      res.facts.tabStopsChecked = stops;
      if (lost.length) res.findings.push({ level: 'error', rule: 'focus', msg: `no visible change on keyboard focus: ${lost.slice(0, 6).join(', ')}${lost.length > 6 ? ` and ${lost.length - 6} more` : ''}`, where: '' });
      if (covered.length) res.findings.push({ level: 'warn', rule: 'focus', msg: `focused control may be covered by another layer: ${covered.slice(0, 4).join(', ')}`, where: '' });
    }
    if (missed) res.findings.push({ level: 'warn', rule: 'click', msg: `nothing matches ${missed} at this width; measured without that click`, where: '' }); else if (opt.click) res.clicked = true;
    report.widths[w] = res;
  }
  // WCAG 1.4.10: content must reflow at 320px
  if (!opt.click && !widths.includes(320)) {
    await c.send('Emulation.setDeviceMetricsOverride', { width: 320, height: 700, deviceScaleFactor: 1, mobile: true }); await sleep(250);
    const sw = await run('document.documentElement.scrollWidth'); if (sw > 321) report.widths[widths[0]].findings.push({ level: 'error', rule: 'reflow', msg: `at 320px the page is ${sw}px wide and scrolls sideways`, where: '' });
  }
  // Text enlarged to 200% by the browser setting (WCAG 1.4.4): it must grow, and nothing may be cut off or run out of the window
  if (!opt.click) for (const w of [widths[0], widths.at(-1)]) {
    await c.send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 600 });
    const r = await run(async () => {
      const els = [...document.body.querySelectorAll('p,li,a,button,label,h1,h2,h3,td,th,dd,dt,span,input')].filter((e) => e.checkVisibility() && e.getBoundingClientRect().width > 2 && (e.tagName === 'INPUT' && !/checkbox|radio|range|color|file|hidden/.test(e.type) || [...e.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())));
      const before = els.map((e) => parseFloat(getComputedStyle(e).fontSize)); const root = document.documentElement, old = root.style.fontSize;
      const cut = (e) => /hidden|clip/.test(getComputedStyle(e).overflow) && !/ellipsis/.test(getComputedStyle(e).textOverflow) && e.getBoundingClientRect().width > 4 && (e.scrollHeight > e.clientHeight + 4 || e.scrollWidth > e.clientWidth + 4);
      const boxes = [...document.body.querySelectorAll('*')].filter((e) => !els.includes(e) && e.checkVisibility() && /hidden|clip/.test(getComputedStyle(e).overflow) && e.innerText?.trim()), watch = [...els, ...boxes];
      const cutBefore = new Set(watch.filter(cut));
      root.style.fontSize = parseFloat(getComputedStyle(root).fontSize) * 2 + 'px'; await new Promise((r2) => setTimeout(r2, 150));
      const fixed = els.filter((e, i) => parseFloat(getComputedStyle(e).fontSize) < before[i] * 1.2), clipped = watch.filter((e) => cut(e) && !cutBefore.has(e));
      const out = { sw: root.scrollWidth, cw: root.clientWidth, total: els.length, fixed: fixed.length, sample: fixed[0]?.innerText?.trim().slice(0, 40) || '', clipped: clipped.map((e) => (e.innerText || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 40)).slice(0, 3) };
      root.style.fontSize = old; return out;
    });
    const F = report.widths[w].findings;
    if (r.sw > r.cw + 1) F.push({ level: w >= 1000 ? 'error' : 'warn', rule: 'text-200%', msg: `with text at 200% the page is ${r.sw}px wide in a ${r.cw}px window`, where: '' });
    if (r.clipped.length) F.push({ level: 'error', rule: 'text-200%', msg: `with text at 200% this is cut off: ${r.clipped.map((x) => `"${x}"`).join(', ')}`, where: '' });
    if (r.total && r.fixed / r.total > 0.1 && w === widths[0]) F.push({ level: 'warn', rule: 'text-200%', msg: `${r.fixed} of ${r.total} text elements ignore the browser's text size (px instead of rem), e.g. "${r.sample}"`, where: '' });
  }
  report.consoleErrors = [...new Set(consoleErrors)].filter((e) => !/favicon/.test(e));
  writeFileSync(join(out, 'report.json'), JSON.stringify(report, null, 2));
  let errors = report.consoleErrors.length;
  if (opt.json) console.log(JSON.stringify(report, null, 2));
  for (const [w, r] of Object.entries(report.widths)) {
    const e = r.findings.filter((f) => f.level === 'error'); errors += e.length; if (opt.json) continue;
    console.log(`\n== ${w}px: ${e.length} errors, ${r.findings.length - e.length} warnings`);
    const shown = {};
    for (const f of [...e, ...r.findings.filter((x) => x.level !== 'error')]) { shown[f.rule] = (shown[f.rule] || 0) + 1; if (shown[f.rule] <= 6) console.log(`${f.level.toUpperCase().padEnd(5)} ${f.rule}: ${f.msg}${f.where ? `  [${f.where}]` : ''}`); else if (shown[f.rule] === 7) console.log(`      ${f.rule}: more in report.json`); }
    const k = r.facts; console.log(`facts: ${Object.keys(k.fontSizes).length} font sizes (${Object.keys(k.fontSizes).map(Number).sort((a, b) => a - b).join(', ')}); fonts ${Object.keys(k.fontFamilies).join(', ')}; radii ${Object.keys(k.radii).join(', ') || 'none'}; ${k.shadows} shadows; page ${k.height}px tall`);
    if (k.contrastNotMeasurable) console.log(`      ${k.contrastNotMeasurable} text element(s) over an image, gradient or layer: check contrast by eye`);
    if (k.notWebfontLoaded.length) console.log(`      not loaded as web fonts, so visitors may see a fallback: ${k.notWebfontLoaded.join(', ')}`);
  }
  if (!opt.json) { if (report.consoleErrors.length) console.log(`\nConsole errors:\n  ${report.consoleErrors.slice(0, 8).join('\n  ')}`); console.log(`\nScreenshots in ${out} (look at them; the numbers do not judge taste)`); }
  clearTimeout(watchdog); await cleanup(); process.exit(errors ? 1 : 0);
} catch (e) { clearTimeout(watchdog); console.error(`inspect-page failed: ${e.message}`); await cleanup(); process.exit(2); }
