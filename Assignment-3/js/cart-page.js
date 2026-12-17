/* ==========================================================
   cart-page.js — cart.html
   Everything on the page is generated from the cart array with
   map / filter / reduce, and re-rendered after every change.
   ========================================================== */

const { escapeHTML, formatPrice } = Cart;

const list = document.getElementById('cart-list');
const summary = document.getElementById('cart-summary');
const emptyMessage = document.getElementById('cart-empty');
const itemCount = document.getElementById('summary-count');
const totalEl = document.getElementById('summary-total');
const checkoutLink = document.getElementById('checkout-link');
const clearButton = document.getElementById('clear-cart');

// one line of the cart
const cartRow = item => {
    const variant = [item.colour, item.size].filter(Boolean).join(' / '); // filter(Boolean) drops empty values
    return `
    <li class="flex gap-4 border-b border-neutral-200 py-5" data-key="${escapeHTML(item.key)}">
        <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}" class="h-24 w-24 shrink-0 bg-neutral-100 object-contain md:h-32 md:w-32">
        <div class="flex flex-1 flex-col justify-between gap-3 md:flex-row md:items-center">
            <div class="md:w-1/3">
                <h2 class="text-sm font-bold">${escapeHTML(item.name)} | ${escapeHTML(item.code)}</h2>
                ${variant ? `<p class="text-xs text-neutral-500">${escapeHTML(variant)}</p>` : ''}
                <p class="mt-1 text-xs">${formatPrice(item.price)} each</p>
            </div>

            <div class="flex items-center">
                <button type="button" data-action="decrease" aria-label="Decrease quantity of ${escapeHTML(item.name)}"
                        class="h-9 w-9 border border-neutral-300 text-lg hover:border-black">−</button>
                <input type="number" min="1" max="999" value="${item.qty}" data-action="set-qty"
                       aria-label="Quantity of ${escapeHTML(item.name)}"
                       class="h-9 w-14 border-y border-neutral-300 text-center text-sm">
                <button type="button" data-action="increase" aria-label="Increase quantity of ${escapeHTML(item.name)}"
                        class="h-9 w-9 border border-neutral-300 text-lg hover:border-black">+</button>
            </div>

            <div class="flex items-center justify-between gap-6 md:w-1/4 md:justify-end">
                <p class="text-sm font-bold">${formatPrice(Cart.lineTotal(item))}</p>
                <button type="button" data-action="remove" class="text-xs underline hover:text-neutral-500">Remove</button>
            </div>
        </div>
    </li>`;
};

function render() {
    const items = Cart.getItems();
    const isEmpty = items.length === 0;

    list.innerHTML = items.map(cartRow).join('');

    emptyMessage.classList.toggle('hidden', !isEmpty);
    summary.classList.toggle('hidden', isEmpty);
    list.classList.toggle('hidden', isEmpty);

    const units = Cart.count();
    itemCount.textContent = `${units} ${units === 1 ? 'item' : 'items'}`;
    totalEl.textContent = formatPrice(Cart.total());
    checkoutLink.classList.toggle('pointer-events-none', isEmpty);
}

// One listener for every button in the list (event delegation)
list.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button || button.tagName !== 'BUTTON') return;

    const key = button.closest('li').dataset.key;
    const item = Cart.getItems().find(i => i.key === key);

    switch (button.dataset.action) {
        case 'increase': Cart.setQty(key, item.qty + 1); break;
        case 'decrease': Cart.setQty(key, item.qty - 1); break; // never goes below 1
        case 'remove':   Cart.remove(key); break;
    }
});

// typing a quantity directly
list.addEventListener('change', event => {
    if (event.target.dataset.action !== 'set-qty') return;
    Cart.setQty(event.target.closest('li').dataset.key, event.target.value);
});

clearButton.addEventListener('click', () => Cart.clear());

// re-render whenever the cart changes
document.addEventListener('cart:change', render);
render();
