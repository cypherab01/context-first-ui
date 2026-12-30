// Breakfast bowl page: glaze choice, quantity, and orders written into an email.

// CHECK: these three before going live. The same address and postage are written in index.html.
const EMAIL = 'hello@mudlarkanddaughter.example';
const PRICE = 38;
const POSTAGE = 4.95;

const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);
const money = (n) => '£' + n.toFixed(2);
const form = $('#order'), qty = $('#qty'), msg = $('#qty-msg'), sent = $('.sent'), bar = $('.bar');

const glaze = () => form.elements.glaze.value;
const isSold = () => 'sold' in $('input[name="glaze"]:checked').dataset;
const count = () => /^\d+$/.test(qty.value.trim()) ? Number(qty.value) : 0;
const bowls = (n) => n + (n === 1 ? ' bowl' : ' bowls');

function letter(kind) {
  const g = glaze(), n = count();
  if (kind === 'photo') return ['Photo of a breakfast bowl in ' + g, `Hello,\n\nCould you send me a photo of a breakfast bowl in ${g} before I order?\n\nThank you`];
  if (kind === 'tell') return [`Tell me when ${g} is back`, `Hello,\n\nPlease email me when the breakfast bowl in ${g} is out of the kiln.\n\nThank you`];
  return [`Order: ${bowls(n)} in ${g}`,
    `Hello,\n\nI would like ${n} breakfast ${n === 1 ? 'bowl' : 'bowls'} in ${g} at ${money(PRICE)} each.\nWith UK postage of ${money(POSTAGE)} that is ${money(n * PRICE + POSTAGE)}.\n\nMy name and address:\n\n\nThank you`];
}

function draw(typing) {
  const g = glaze(), sold = isSold(), n = count();
  document.body.dataset.glaze = g.toLowerCase();
  all('[data-name]').forEach((el) => { el.textContent = g; });
  all('[data-when]').forEach((el) => { el.hidden = (el.dataset.when === 'sold') !== sold; });

  $('[data-step="-1"]').disabled = n === 1;
  qty.setAttribute('aria-invalid', String(!n));
  $('.sum').style.visibility = n ? '' : 'hidden'; // never an old total beside a number we cannot read
  if (n) $('[data-total]').textContent = money(n * PRICE + POSTAGE);
  const text = !n ? typing && !qty.value.trim() ? '' : 'Enter how many bowls you want, as a number.'
    : n > 6 ? 'That may be more than one batch. Send the order and we’ll tell you how many we have.' : '';
  if (msg.textContent !== text) msg.textContent = text;
  msg.hidden = !text;

  all('[data-mail]').forEach((a) => {
    const [subject, body] = letter(a.dataset.mail);
    a.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
  });
  $('[data-bar-name]').textContent = g;
  $('[data-bar-sum]').textContent = sold ? 'Sold out until the next firing' : n ? `${bowls(n)}, ${money(n * PRICE + POSTAGE)} posted` : 'How many?';
  $('[data-bar-go]').textContent = sold ? 'Tell me when' : 'Order by email';
}

form.addEventListener('change', (e) => { if (e.target.name === 'glaze') sent.hidden = true; draw(); watch(); });
qty.addEventListener('input', () => { sent.hidden = true; draw(true); });
form.addEventListener('submit', (e) => { e.preventDefault(); $('[data-mail="order"]').click(); });
all('[data-step]').forEach((b) => b.addEventListener('click', () => {
  qty.value = Math.max(1, count() + Number(b.dataset.step));
  sent.hidden = true;
  draw();
}));

// The email app opens by itself. This panel covers the case where none does.
all('[data-mail]').forEach((a) => a.addEventListener('click', (e) => {
  draw();
  if (a.dataset.mail === 'order' && !count()) { e.preventDefault(); qty.focus(); return; }
  const [, body] = letter(a.dataset.mail);
  $('.sent textarea').value = body;
  $('.sent [role="status"]').textContent = '';
  sent.hidden = false;
  sent.focus();
}));

$('[data-copy]').addEventListener('click', async () => {
  const box = $('.sent textarea'), status = $('.sent [role="status"]');
  box.select();
  let ok = false;
  try { await navigator.clipboard.writeText(box.value); ok = true; } catch { ok = document.execCommand('copy'); }
  status.textContent = ok ? 'Copied' : 'Selected. Copy it from here';
});

// Phone bar: only after the real button has gone off the top of the screen.
const action = () => $(isSold() ? '[data-mail="tell"]' : '[data-mail="order"]');
$('[data-bar-go]').addEventListener('click', (e) => {
  e.preventDefault();
  action().click();
});
const watch = () => { bar.hidden = action().getBoundingClientRect().bottom > 0; };
addEventListener('scroll', watch, { passive: true });
document.body.classList.add('has-bar');

draw();
watch();
