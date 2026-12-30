// Glaze choice, colours and the sold-out message work in CSS alone. This file does the sums and the basket.
(() => {
  // Paste a checkout link here when you have one (Stripe, SumUp, Shopify).
  // Left empty, the basket button opens an email to you with the order written in it.
  const CHECKOUT_URL = '';

  const $ = (id) => document.getElementById(id);
  const main = $('main');
  const PRICE = Number(main.dataset.price);
  const DELIVERY = Number(main.dataset.delivery);
  const EMAIL = main.dataset.email;
  const KEY = 'mudlark-basket';
  const radios = [...document.querySelectorAll('[name="glaze"]')];
  const glazes = Object.fromEntries(radios.map((r) =>
    [r.value, { name: r.dataset.name, inStock: r.closest('.glaze').dataset.stock === 'in' }]));

  const money = (n) => '£' + (Number.isInteger(n) ? n : n.toFixed(2));
  const bowls = (n) => (n === 1 ? '1 bowl' : `${n} bowls`);
  const chosen = () => radios.find((r) => r.checked).value;
  const wholeNumber = (text) => (/^\s*\d+\s*$/.test(text) && Number(text) > 0 ? Number(text) : null);

  /* ---------- Basket contents, kept between visits ---------- */
  let basket = {};
  let note = '';
  let removed = null;
  try { basket = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* private browsing: start empty */ }
  for (const id of Object.keys(basket)) {
    if (!glazes[id] || !wholeNumber(String(basket[id]))) delete basket[id];
    else if (!glazes[id].inStock) {
      note = `${glazes[id].name} sold out since you added it, so it is no longer in your basket.`;
      delete basket[id];
    }
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(basket)); } catch { /* still works for this visit */ } };
  const count = () => Object.values(basket).reduce((a, b) => a + b, 0);
  const total = () => count() * PRICE + DELIVERY;

  /* ---------- Product page ---------- */
  const qty = $('qty');
  const MANY = 6;

  function showChoice() {
    const g = glazes[chosen()];
    const n = wholeNumber(qty.value);
    $('add').textContent = `Add to basket, ${money((n || 1) * PRICE)}`;
    document.querySelectorAll('[data-glaze-name]').forEach((el) => { el.textContent = g.name; });
    $('tell-me').href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Breakfast bowl in ${g.name}`)}` +
      `&body=${encodeURIComponent(`Please tell me when the breakfast bowl in ${g.name} is out of the kiln.`)}`;
    $('bar-name').textContent = `${g.name} bowl`;
    $('bar-price').textContent = g.inStock ? `${money((n || 1) * PRICE)}${n > 1 ? ` for ${n}` : ''}` : 'Sold out until the next firing';
    $('bar-go').textContent = g.inStock ? 'Add to basket' : 'Tell me when';
  }

  function qtyNote(text, isError) {
    $('qty-note').textContent = text;
    $('qty-note').classList.toggle('note--error', !!isError);
    if (isError) qty.setAttribute('aria-invalid', 'true');
    else qty.removeAttribute('aria-invalid');
  }

  function checkQty() {
    const n = wholeNumber(qty.value);
    qtyNote(n > MANY ? 'That may be more than we have on the shelf. Order anyway and we’ll tell you what we can post now.' : '');
    showChoice();
  }

  document.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
    qty.value = Math.max(1, (wholeNumber(qty.value) || 0) + Number(b.dataset.step));
    checkQty();
  }));
  qty.addEventListener('input', checkQty);
  radios.forEach((r) => r.addEventListener('change', () => { $('added').textContent = ''; showChoice(); }));

  function add() {
    if (!glazes[chosen()].inStock) { $('tell-me').focus(); return; } // Enter in the glaze list also submits
    const n = wholeNumber(qty.value);
    $('added').replaceChildren();
    if (!n) {
      qtyNote('Enter how many bowls you want, 1 or more.', true);
      qty.focus();
      return;
    }
    const id = chosen();
    basket[id] = (basket[id] || 0) + n;
    save();
    showCount();
    const done = document.createElement('p');
    done.textContent = `Added ${n} in ${glazes[id].name}. ${bowls(count())} in your basket.`;
    const see = document.createElement('button');
    see.type = 'button';
    see.className = 'text-button';
    see.textContent = 'See basket';
    see.addEventListener('click', openBasket);
    $('added').replaceChildren(done, see);
    qty.value = 1;
    qtyNote('');
    showChoice();
  }
  $('order').addEventListener('submit', (e) => { e.preventDefault(); add(); });

  /* ---------- Buy bar on phones ---------- */
  const watched = [$('add'), $('tell-me')];
  const past = () => {
    const el = glazes[chosen()].inStock ? watched[0] : watched[1];
    $('bar').hidden = el.getBoundingClientRect().bottom > 0;
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(past);
    watched.forEach((el) => io.observe(el));
  }
  $('bar-go').addEventListener('click', () => {
    if (!glazes[chosen()].inStock) { $('tell-me').click(); return; }
    add();
    openBasket();
  });

  /* ---------- Basket panel ---------- */
  const dialog = $('basket');
  const showCount = () => {
    const n = count();
    $('basket-count').textContent = n ? ` (${n})` : '';
    $('basket-open').setAttribute('aria-label', n ? `Basket, ${bowls(n)}` : 'Basket, empty');
  };

  function orderText() {
    const lines = Object.entries(basket).map(([id, n]) => `${n} x Breakfast bowl in ${glazes[id].name}, ${money(n * PRICE)}`);
    return ['Hello,', '', 'I’d like to order:', ...lines, `UK delivery, ${money(DELIVERY)}`, `Total, ${money(total())}`, '',
      'My name:', 'Post it to:', ''].join('\n');
  }

  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  function setQty(id, n, focusOn) {
    if (n < 1) {
      removed = { id, n: basket[id] };
      delete basket[id];
      note = `${glazes[id].name} removed.`;
    } else { basket[id] = n; removed = null; note = ''; }
    $('sent').hidden = true;
    $('added').replaceChildren();
    save(); showCount(); drawBasket();
    const target = focusOn && dialog.querySelector(focusOn);
    (target || $('undo') || $('basket-h')).focus();
  }

  function line(id, n) {
    const li = make('li', `basket__line g-${id}`);
    li.innerHTML = `<svg class="tile" aria-hidden="true"><use href="#tile"/></svg>
      <p><strong>Breakfast bowl</strong><br>${glazes[id].name}, ${money(PRICE)} each</p>
      <p class="money">${money(n * PRICE)}</p>
      <div class="basket__tools">
        <div class="stepper" role="group" aria-label="How many in ${glazes[id].name}">
          <button type="button" class="less" aria-label="One fewer in ${glazes[id].name}">−</button>
          <input class="count" inputmode="numeric" autocomplete="off" value="${n}" aria-label="Bowls in ${glazes[id].name}">
          <button type="button" class="more" aria-label="One more in ${glazes[id].name}">+</button>
        </div>
        <button type="button" class="text-button gone" aria-label="Remove ${glazes[id].name}">Remove</button>
      </div>`;
    const here = `.g-${id} `;
    li.querySelector('.less').addEventListener('click', () => setQty(id, n - 1, here + '.less'));
    li.querySelector('.more').addEventListener('click', () => setQty(id, n + 1, here + '.more'));
    li.querySelector('.gone').addEventListener('click', () => setQty(id, 0));
    li.querySelector('.count').addEventListener('change', (e) => setQty(id, wholeNumber(e.target.value) || n, here + '.count'));
    return li;
  }

  function drawBasket() {
    const noteBox = $('basket-note');
    noteBox.replaceChildren();
    if (note) {
      const p = make('p', '', note + ' ');
      if (removed) {
        const undo = make('button', 'text-button', 'Undo');
        undo.type = 'button';
        undo.id = 'undo';
        undo.addEventListener('click', () => { const r = removed; setQty(r.id, r.n, `.g-${r.id} .more`); });
        p.append(undo);
      }
      noteBox.append(p);
    }

    const body = $('basket-body');
    body.replaceChildren();
    if (!count()) {
      const empty = make('div', 'basket__empty');
      const back = make('button', 'button', 'Choose a glaze');
      back.type = 'button';
      back.addEventListener('click', () => { dialog.close(); $('buy').scrollIntoView(); radios.find((r) => r.checked).focus(); });
      empty.append(make('p', '', 'Your basket is empty.'), back);
      body.append(empty);
      return;
    }

    const list = make('ul');
    for (const [id, n] of Object.entries(basket)) list.append(line(id, n));

    const sums = make('dl', 'sums');
    for (const [k, v, cls] of [[bowls(count()), count() * PRICE], ['UK delivery', DELIVERY], ['Total', total(), 'sums__total']])
      sums.append(make('dt', cls, k), make('dd', `money ${cls || ''}`, money(v)));

    const go = make('div', 'basket__go');
    const button = make('a', 'button', CHECKOUT_URL ? `Check out, ${money(total())}` : `Email this order, ${money(total())}`);
    button.href = CHECKOUT_URL || `mailto:${EMAIL}?subject=${encodeURIComponent('Breakfast bowl order')}&body=${encodeURIComponent(orderText())}`;
    if (!CHECKOUT_URL) button.addEventListener('click', () => {
      $('sent-text').textContent = orderText();
      $('sent').hidden = false;
      $('sent').scrollIntoView({ block: 'nearest' });
    });
    go.append(button);
    if (!CHECKOUT_URL) go.append(make('p', 'tbc', 'We reply with a payment link. You pay nothing until then.'));
    body.append(list, sums, go);
  }

  function openBasket() { drawBasket(); dialog.showModal(); $('basket-h').focus(); }
  $('basket-open').addEventListener('click', openBasket);
  $('basket-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { note = ''; removed = null; $('sent').hidden = true; });

  $('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(orderText());
      $('copy').textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren($('sent-text'));
      $('copy').textContent = 'Selected. Now press copy';
    }
    setTimeout(() => { $('copy').textContent = 'Copy the order'; }, 4000);
  });

  /* ---------- Draft marks ---------- */
  const page = document.documentElement;
  if (page.hasAttribute('data-draft')) {
    const strip = document.querySelector('.draft');
    $('draft-off').addEventListener('click', () => {
      page.removeAttribute('data-draft');
      const back = make('button', 'text-button', 'Show the draft marks again');
      back.type = 'button';
      back.addEventListener('click', () => { page.setAttribute('data-draft', ''); back.remove(); $('draft-off').focus(); });
      document.querySelector('.foot__in').append(back);
    });
  }

  showCount();
  showChoice();
})();
