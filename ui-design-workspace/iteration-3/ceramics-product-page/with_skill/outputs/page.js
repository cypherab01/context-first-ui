// The page works without this file: the glazes, prices and email address are all in the HTML.
const EMAIL = 'hello@mudlarkanddaughter.example'; // CHECK
const DELIVERY = '£4.95';                          // CHECK
const $ = (s) => document.querySelector(s);
const all = (s) => document.querySelectorAll(s);

const order = $('#order'), copy = $('#copy'), message = $('#message'), copied = $('#copied');
const bar = $('#bar'), barOrder = $('#bar-order'), barNote = $('#bar-note'), side = $('#side');

function show(input) {
  const glaze = input.dataset.name;
  const out = 'out' in input.dataset;

  all('[data-glaze]').forEach((el) => { el.textContent = glaze; });
  all('[data-when]').forEach((el) => { el.hidden = (el.dataset.when === 'out') !== out; });

  const subject = out ? `Tell me when ${glaze} is back` : `Breakfast bowl in ${glaze}`;
  const body = out
    ? `Hello,\n\nPlease email me when the breakfast bowl in ${glaze} is out of the kiln.\nHow many I’d like: 1\n\nMy name: `
    : `Hello,\n\nI’d like a breakfast bowl in ${glaze}.\nHow many: 1\n(£38 each, plus ${DELIVERY} UK delivery)\n\nMy name: \nMy address: \n`;
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const label = out ? 'Tell me when it’s back' : 'Order by email';

  for (const a of [order, barOrder]) { a.href = href; a.textContent = label; }
  barNote.textContent = out ? 'Sold out' : '£42.95 delivered';
  message.value = body;
  copied.textContent = '';
  side.setAttribute('href', `img/side-${input.value}.webp`);
}

const inputs = [...all('input[name="glaze"]')];
inputs.forEach((i) => i.addEventListener('change', () => {
  show(i);
  history.replaceState(null, '', `?glaze=${i.value}`); // so a link can open on one glaze
}));
const wanted = inputs.find((i) => i.value === new URLSearchParams(location.search).get('glaze'));
if (wanted) wanted.checked = true;
show(inputs.find((i) => i.checked));

// Some people have no email app set up, so pressing the button also opens the text to copy.
order.addEventListener('click', () => { copy.open = true; });
barOrder.addEventListener('click', () => { copy.open = true; copy.scrollIntoView({ block: 'center' }); });

$('#copy-button').addEventListener('click', async () => {
  const text = `${EMAIL}\n\n${message.value}`;
  try { await navigator.clipboard.writeText(text); copied.textContent = 'Copied.'; }
  catch { message.focus(); message.select(); copied.textContent = 'Selected. Copy it from here.'; }
});

new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting; }).observe(order);
