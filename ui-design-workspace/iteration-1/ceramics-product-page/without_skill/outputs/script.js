/* Two things to connect before launch. Until then the page says so
   instead of pretending an order or a sign-up went through. */

const PRICE = 38;

// Receives the basket, e.g. { honey: 2, chalk: 1 }. Send people to your
// checkout from here (Shopify, Stripe, Square and so on).
const goToCheckout = null;

// The address your mailing-list service gives you for sign-up forms.
// It will be sent two fields: email and glaze.
const NOTIFY_URL = "";

const $ = (selector) => document.querySelector(selector);
const nameOf = (glaze) => $(`[data-glaze="${glaze}"] .glaze-name`).textContent;
const picked = () => $('input[name="glaze"]:checked');

/* ---------- picking a glaze ---------- */

function showGlaze() {
  const { value, dataset } = picked();
  const photo = $(".photo");

  $(".picked-name").textContent = nameOf(value);
  $("#buy-status").textContent = "";
  $("#notify-status").textContent = "";

  photo.hidden = !dataset.photo;
  $(".stage").classList.toggle("has-photo", Boolean(dataset.photo));
  if (dataset.photo) {
    photo.src = dataset.photo;
    photo.alt = `Breakfast bowl in ${nameOf(value)} glaze`;
  }
}

$(".glazes").addEventListener("change", showGlaze);
showGlaze();

/* ---------- basket ---------- */

let basket = {};
try {
  basket = JSON.parse(localStorage.getItem("basket")) || {};
} catch {}

// Drop anything that has sold out since the last visit.
for (const glaze of Object.keys(basket)) {
  const input = $(`input[name="glaze"][value="${glaze}"]`);
  if (!input || "soldOut" in input.dataset) delete basket[glaze];
}

function showBasket() {
  const lines = Object.entries(basket);
  const count = lines.reduce((sum, [, quantity]) => sum + quantity, 0);

  $("#basket-count").textContent = count || "";
  $("#basket-empty").hidden = count > 0;
  $("#basket-full").hidden = count === 0;
  $("#basket-total").textContent = `£${count * PRICE}`;
  $("#checkout-status").textContent = "";

  $("#basket-lines").replaceChildren(
    ...lines.map(([glaze, quantity]) => {
      const line = document.createElement("li");
      const label = document.createElement("span");
      const cost = document.createElement("span");
      const remove = document.createElement("button");
      label.textContent = `${quantity} × breakfast bowl, ${nameOf(glaze)}`;
      cost.textContent = `£${quantity * PRICE}`;
      remove.type = "button";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", `Remove ${nameOf(glaze)} bowls`);
      remove.addEventListener("click", () => {
        delete basket[glaze];
        saveBasket();
        $(".basket-button").focus();
      });
      line.append(label, cost, remove);
      return line;
    })
  );
}

function saveBasket() {
  try {
    localStorage.setItem("basket", JSON.stringify(basket));
  } catch {}
  $("#buy-status").textContent = "";
  showBasket();
}

$("#buy").addEventListener("submit", (event) => {
  event.preventDefault();
  const glaze = picked().value;
  const quantity = Number(event.target.quantity.value);
  basket[glaze] = (basket[glaze] || 0) + quantity;
  saveBasket();
  $("#buy-status").textContent = `Added ${quantity} ${nameOf(glaze)} ${quantity === 1 ? "bowl" : "bowls"} to your basket.`;
  event.target.reset();
});

$("#checkout").addEventListener("click", () => {
  if (goToCheckout) goToCheckout(basket);
  else $("#checkout-status").textContent = "Checkout isn’t connected yet, so nothing has been ordered.";
});

showBasket();

/* ---------- sold-out sign-up ---------- */

$("#notify").addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = $("#notify-status");
  const glaze = nameOf(picked().value);

  if (!NOTIFY_URL) {
    status.textContent = "Sign-ups aren’t connected yet, so your email hasn’t been saved.";
    return;
  }

  const fields = new FormData(event.target);
  fields.set("glaze", glaze);
  try {
    const reply = await fetch(NOTIFY_URL, { method: "POST", body: fields });
    if (!reply.ok) throw new Error(reply.status);
    status.textContent = `Thank you. We’ll email you when ${glaze} is out of the kiln.`;
    event.target.reset();
  } catch {
    status.textContent = "That didn’t send. Please check your connection and try again.";
  }
});
