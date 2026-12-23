#!/usr/bin/env node
// Reads source files and reports (1) values that bypass the design tokens and (2) signs of
// generic, machine-made design. Works on CSS, SCSS, HTML, Vue, Svelte, Astro, JSX/TSX and Tailwind classes.
// Needs Node 18+. No packages to install.
//
//   node check-tokens.mjs [paths...] [--json]        default path: .
//
// A token is any CSS custom property (--space-4: 1rem), Tailwind @theme entry, or SCSS $variable.
// Keep a deliberate one-off with a comment on the same or previous line:   /* design-ok: reason */
//
// Exit code: 0 = clean or warnings only, 1 = off-token values, 2 = could not run.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const args = process.argv.slice(2), json = args.includes('--json');
const roots = args.filter((a) => !a.startsWith('--')); if (!roots.length) roots.push('.');
const SKIP = /^(node_modules|dist|build|out|coverage|vendor|target|__pycache__|design-shots|\..+)$/;
const CSS = new Set(['.css', '.scss', '.less', '.pcss']), MARKUP = new Set(['.html', '.htm', '.vue', '.svelte', '.astro', '.php', '.erb', '.hbs', '.njk', '.liquid', '.blade']), SCRIPT = new Set(['.jsx', '.tsx', '.js', '.ts', '.mjs']);
const files = [];
const walk = (p) => {
  const s = statSync(p);
  if (s.isDirectory()) { for (const n of readdirSync(p)) if (!SKIP.test(n)) walk(join(p, n)); return; }
  if (/\.min\.|\.(test|spec|config|d)\.[jt]sx?$/.test(p) || s.size > 1.5e6) return;
  if ([CSS, MARKUP, SCRIPT].some((set) => set.has(extname(p)))) files.push(p);
};
for (const r of roots) { if (!existsSync(r)) { console.error(`Not found: ${r}`); process.exit(2); } walk(r); }
if (!files.length) { console.error('No style or markup files found.'); process.exit(2); }

const COLOR_PROP = /^(color|background(-color|-image)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?|fill|stroke|box-shadow|text-decoration(-color)?|caret-color|accent-color|column-rule)$/;
const SPACE_PROP = /^((padding|margin)(-(top|right|bottom|left|block|inline)(-(start|end))?)?|gap|row-gap|column-gap)$/;
const RADIUS_PROP = /^border(-(top|bottom|start|end)-(left|right|start|end))?-radius$/;
const RAW_COLOR = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|hwb|lab|lch|oklab|oklch)a?\((?![^)]*var\()[^)]*\)/gi;
const NAMED = /(?<![\w-])(red|green|blue|yellow|orange|purple|pink|gr[ae]y|navy|teal|tomato|crimson|gold|indigo|violet|coral|salmon|royalblue|dodgerblue|whitesmoke|(?:light|dark|slate|dim)(?:gr[ae]y|blue|green|red))(?![\w-])/gi;
const LENGTH = /(?<![\w.-])-?(\d*\.?\d+)(px|rem|em)\b/g;
const TW_COLOR = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';

const tokens = new Map(), off = [], tells = new Map();
const tell = (rule, msg, file, line) => { const t = tells.get(rule) || { rule, msg, n: 0, where: [] }; t.n++; if (t.where.length < 4) t.where.push(`${file}:${line}`); tells.set(rule, t); };
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const norm = (v) => v.trim().toLowerCase().replace(/\s+/g, ' ');
const lineAt = (text) => { const starts = [0]; for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1); return (pos) => { let a = 0, b = starts.length - 1; while (a < b) { const m = (a + b + 1) >> 1; starts[m] <= pos ? a = m : b = m - 1; } return a + 1; }; };
const blank = (s) => s.replace(/[^\n]/g, ' ');
const hue = (hex) => { let h = hex.slice(1); if (h.length < 6) h = [...h].map((c) => c + c).join(''); const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), d = M - Math.min(r, g, b); if (d < 0.15) return null; return ((M === r ? (g - b) / d : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + 360) % 360; };

const sources = files.map((f) => ({ f, name: relative('.', f) || f, text: readFileSync(f, 'utf8'), ext: extname(f) }));
// css: parts of each file that hold CSS declarations, everything else blanked so positions stay true
for (const s of sources) {
  const nc = (t) => t.replace(/\/\*[\s\S]*?\*\//g, blank);
  if (CSS.has(s.ext)) s.css = nc(s.ext === '.css' ? s.text : s.text.replace(/(^|[^:])\/\/[^\n]*/g, (m, a) => a + blank(m.slice(a.length))));
  else {
    const out = Array.from({ length: s.text.length }, (_, i) => (s.text[i] === '\n' ? '\n' : ' '));
    const mark = (re, g) => { for (const m of s.text.matchAll(re)) { const at = m.index + m[0].indexOf(m[g], m[0].search(/[=>`(]/)); for (let i = at; i < at + m[g].length; i++) out[i] = s.text[i]; if (out[at + m[g].length] === ' ') out[at + m[g].length] = ';'; } };
    mark(/<style[^>]*>([\s\S]*?)<\/style>/gi, 1); mark(/\sstyle="([^"]*)"/gi, 1); mark(/\b(?:styled[\w.()'"]*|css|createGlobalStyle|keyframes)`([^`]*)`/g, 1);
    s.css = nc(out.join(''));
  }
  for (const m of s.css.matchAll(/(--[\w-]+|\$[\w-]+)\s*:\s*([^;{}]+)/g)) { const v = norm(m[2].replace(/!\w+/g, '')); if (!v.startsWith('var(')) tokens.set(v, tokens.get(v) || m[1]); s.hasTokens = true; }
}

for (const s of sources) {
  const at = lineAt(s.text), lines = s.text.split('\n');
  const okd = (l) => /design-ok:\s*\S.{4,}/.test(lines[l - 1] || '') || (/design-ok:\s*\S.{4,}/.test(lines[l - 2] || '') && /^\s*(\/\*|\/\/|<!--|\{\/\*)/.test(lines[l - 2]));
  const flag = (kind, prop, value, pos) => { const line = at(pos); if (okd(line)) return; const t = tokens.get(norm(value)); off.push({ kind, file: s.name, line, prop, value, use: t || null }); };
  const decl = (prop, value, pos) => {
    const bare = value.replace(/var\([^()]*(\([^()]*\)[^()]*)*\)/g, ' ').replace(/url\([^)]*\)/g, ' ');
    if (COLOR_PROP.test(prop)) for (const c of [...(bare.match(RAW_COLOR) || []), ...(bare.match(NAMED) || [])]) flag('color', prop, c, pos);
    const lengths = [...bare.matchAll(LENGTH)].filter((m) => !(m[2] === 'px' && +m[1] <= 2) && +m[1] !== 0);
    if (prop === 'font-size' || SPACE_PROP.test(prop) || RADIUS_PROP.test(prop)) for (const m of lengths) { if (m[2] === 'em' && prop !== 'font-size') continue; flag(prop === 'font-size' ? 'type size' : RADIUS_PROP.test(prop) ? 'radius' : 'space', prop, m[0], pos); }
    if (prop === 'box-shadow' && lengths.length && !/^\s*(inset\s+)?0\s+0\s+0\s/.test(bare)) flag('shadow', prop, value.trim().slice(0, 60), pos);
    if (prop === 'font-family' && !/var\(|inherit|^\s*$/.test(value)) flag('font', prop, value.trim().slice(0, 50), pos);
  };
  for (const m of s.css.matchAll(/(?<=^|[;{\s"])([a-z][a-z-]*)\s*:\s*([^;{}]+)/g)) { const before = s.css.slice(s.css.lastIndexOf('@', m.index), m.index); if (/^@font-face\s*\{[^}]*$/.test(before)) continue; decl(m[1], m[2], m.index); }
  if (SCRIPT.has(s.ext) || ['.vue', '.svelte', '.astro'].includes(s.ext)) for (const m of s.text.matchAll(/\b(color|background|backgroundColor|backgroundImage|borderColor|border|boxShadow|fill|stroke|fontSize|fontFamily|padding\w*|margin\w*|gap|rowGap|columnGap|borderRadius)\s*:\s*(?:(['"`])(.*?)\2|(\d+)(?=\s*[,}\n]))/g)) decl(kebab(m[1]), m[4] ? `${m[4]}px` : m[3], m.index);
  if (!CSS.has(s.ext)) {
    for (const m of s.text.matchAll(/(?<=[\s"'`:])(?:text|bg|border|from|via|to|ring|fill|stroke|shadow|p[xytrbl]?|m[xytrbl]?|gap(?:-[xy])?|rounded(?:-\w+)?|leading|tracking)-\[(#[0-9a-fA-F]{3,8}|(?:rgb|hsl|oklch)[^\]]*|-?[\d.]+(?:px|rem|em))\]/g)) flag('tailwind arbitrary value', 'class', m[0], m.index);
    for (const m of s.text.matchAll(new RegExp(`(?<=[\\s"'\`:])(?:text|bg|border|from|via|to|ring|fill|stroke)-(?:${TW_COLOR})-\\d{2,3}\\b`, 'g'))) tell('stock-palette', 'stock Tailwind colors used directly; map them to named project colors', s.name, at(m.index));
  }

  // --- signs of generic design ---
  const T = (rule, re, msg, text = s.text) => { for (const m of text.matchAll(re)) { const l = at(m.index); if (!okd(l)) tell(rule, msg, s.name, l); } };
  for (const m of s.css.matchAll(/(?:linear|radial|conic)-gradient\((?:[^()]|\([^()]*\))*\)/gi)) {
    const hs = (m[0].match(/#[0-9a-f]{3,6}\b/gi) || []).map(hue).filter((h) => h !== null); if (hs.length > 1 && hs.filter((h) => h > 225 && h < 330).length >= 2 && !okd(at(m.index))) tell('violet-gradient', 'indigo, violet or pink gradient, the most common AI default', s.name, at(m.index));
  }
  T('violet-gradient', /\bfrom-(indigo|violet|purple|fuchsia|blue)-\d+[^"'`]*\bto-(purple|pink|fuchsia|violet|indigo)-\d+/g, 'indigo, violet or pink gradient, the most common AI default');
  T('gradient-text', /background-clip\s*:\s*text|bg-clip-text/g, 'gradient-filled text');
  T('glass', /backdrop-filter\s*:\s*blur|\bbackdrop-blur\b/g, 'frosted glass panel');
  T('side-stripe', /border-(?:left|inline-start)\s*:\s*[3-6]px\s+solid|\bborder-l-[48]\b/g, 'thick colored stripe on one side of a box');
  T('transition-all', /transition\s*:\s*all\b|\btransition-all\b/g, 'transition: all animates layout by accident; name the properties');
  T('hover-lift', /:hover[^{}]*\{[^}]*translateY\(\s*-/g, 'cards that float up on hover');
  T('no-outline', /outline\s*:\s*(none|0)\b(?![^}]*box-shadow)/g, 'outline removed; make sure :focus-visible shows something else', s.css);
  if (!CSS.has(s.ext)) {
    T('emoji-icon', /<(?:h[1-6]|button|a|span|div|li|p|i)\b[^>]*>\s*(?:\p{Extended_Pictographic}(?<![©®™↔↕↩↪▶◀☎✓✔✕✖]))/gu, 'emoji used as an icon');
    T('filler-copy', /\b(lorem ipsum|elevate your|seamless(ly)?|unlock (the|your)|empower(ing)?|supercharge|revolutioni[sz]e|cutting-edge|next-level|game-chang\w+|effortless(ly)?|in today's fast-paced|take .{3,25} to the next level|we've got you covered|your journey (starts|begins))\b/gi, 'stock marketing phrase that says nothing specific');
    T('fake-link', /<(div|span|li)\b[^>]*\bon(c|C)lick/g, 'clickable div or span; use a button or link');
    T('dead-link', /href="#"/g, 'link that goes nowhere');
    T('vague-label', /<(?:button|a)\b[^>]*>\s*(?:learn more|click here|get started|submit|read more)\s*</gi, 'vague button or link text; name what happens');
  }
}
const all = sources.map((s) => s.css).join('\n');
const upper = (all.match(/text-transform\s*:\s*uppercase/g) || []).length + sources.reduce((n, s) => n + (s.text.match(/\buppercase\b[^"'`]*\btracking-/g) || []).length, 0);
if (upper > 3) tells.set('eyebrows', { rule: 'eyebrows', msg: 'small uppercase labels in many places; keep them for one role', n: upper, where: [] });
const pills = (all.match(/border-radius\s*:\s*(999\d*px|50px|100px|var\(--[\w-]*(full|pill)\))/g) || []).length; if (pills > 5) tells.set('pills', { rule: 'pills', msg: 'pill shapes in many places', n: pills, where: [] });
const usesTw = sources.some((s) => /@import\s+["']tailwindcss|@tailwind\s|@theme/.test(s.text));

if (json) console.log(JSON.stringify({ files: files.length, tokens: tokens.size, offToken: off, tells: [...tells.values()] }, null, 2));
else {
  console.log(`${files.length} file(s), ${tokens.size} token value(s)`);
  if (!tokens.size && !usesTw) console.log('ERROR no design tokens found: define colors, spacing, type sizes, radii and shadows once as custom properties');
  if (![...roots, '.'].some((r) => existsSync(join(r, 'DESIGN.md')))) console.log('WARN  no DESIGN.md here; the next session will not know the design decisions');
  const by = {}; for (const o of off) (by[o.kind] ||= []).push(o);
  for (const [k, v] of Object.entries(by)) { console.log(`\nERROR ${v.length} off-token: ${k}`); for (const o of v.slice(0, 12)) console.log(`  ${o.file}:${o.line}  ${o.prop}: ${o.value}${o.use ? `   use ${o.use.startsWith('$') ? o.use : `var(${o.use})`}` : ''}`); if (v.length > 12) console.log(`  ... ${v.length - 12} more (--json lists all)`); }
  if (tells.size) { console.log('\nSigns of generic design. Keep one only if DESIGN.md gives a reason:'); for (const t of [...tells.values()].sort((a, b) => b.n - a.n)) console.log(`  ${t.rule} x${t.n}: ${t.msg}${t.where.length ? `  (${t.where.join(', ')})` : ''}`); }
  if (!off.length && !tells.size && tokens.size) console.log('Clean.');
}
process.exit(off.length || (!tokens.size && !usesTw) ? 1 : 0);
