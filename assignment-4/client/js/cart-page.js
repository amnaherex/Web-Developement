// cart-page.js : shows the cart
const createRow = (item, index) => `
  <li class="flex items-center gap-4 border-b border-neutral-200 py-5">
    <img src="${item.image}" alt="${item.name}" class="h-24 w-24 object-contain">
    <div class="flex-1">
      <h2 class="text-sm font-bold">${item.name}</h2>
      <p class="text-xs text-neutral-500">${item.colour || ""} ${item.size}</p>
      <p class="text-xs">${formatPrice(item.price)} x ${item.qty}</p>
    </div>
    <button data-i="${index}" data-change="-1" class="h-9 w-9 border border-neutral-300">−</button>
    <button data-i="${index}" data-change="1" class="h-9 w-9 border border-neutral-300">+</button>
    <button data-i="${index}" data-change="0" class="text-xs underline">Remove</button>
  </li>`;

const render = () => {
  const cart = getCart();
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  byId("cart-list").innerHTML = cart.map(createRow).join("");
  byId("cart-empty").classList.toggle("hidden", cart.length > 0);
  byId("cart-summary").classList.toggle("hidden", cart.length === 0);
  byId("summary-count").textContent = `${count} items`;
  byId("summary-total").textContent = formatPrice(cart.reduce((sum, i) => sum + i.price * i.qty, 0));
};

byId("cart-list").onclick = (event) => {
  const { i, change } = event.target.dataset;
  if (i === undefined) return;
  const cart = getCart();
  if (change === "0") cart.splice(i, 1);                                  // remove
  else cart[i].qty = Math.min(999, Math.max(1, cart[i].qty + Number(change)));
  saveCart(cart);
  render();
};
byId("clear-cart").onclick = () => { saveCart([]); render(); };
render();
