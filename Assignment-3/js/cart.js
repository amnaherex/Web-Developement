/* ==========================================================
   cart.js — shared by every page.
   Holds the cart as an in-memory array and keeps the header
   count in sync. The array is also saved to localStorage so the
   cart survives moving between pages (a plain in-memory array
   is wiped on every page load).
   ========================================================== */
const Cart = (() => {
    const STORAGE_KEY = 'ascolour-cart';

    // ---- the in-memory cart: an array of line items ----
    // { key, id, name, code, price, image, colour, size, qty }
    let items = load();

    function load() {
        try {
            const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return []; // storage blocked or data corrupted -> start empty
        }
    }

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            /* storage unavailable: cart still works in memory */
        }
    }

    function changed() {
        save();
        // tell every interested part of the page that the cart changed
        document.dispatchEvent(new CustomEvent('cart:change', { detail: { items } }));
    }

    // Same product + same colour + same size = same cart line
    const makeKey = (id, colour, size) => `${id}|${colour ?? ''}|${size ?? ''}`;

    // ---- public API ----
    function add(product, { qty = 1, colour = null, size = null } = {}) {
        const key = makeKey(product.id, colour, size);
        const existing = items.find(item => item.key === key);

        if (existing) {
            existing.qty += qty;
        } else {
            const { id, name, code, price, image } = product; // destructuring
            items = [...items, { key, id, name, code, price, image, colour, size, qty }];
        }
        changed();
    }

    function setQty(key, qty) {
        const safeQty = Math.min(999, Math.max(1, Math.floor(Number(qty)) || 1));
        items = items.map(item => (item.key === key ? { ...item, qty: safeQty } : item));
        changed();
    }

    function remove(key) {
        items = items.filter(item => item.key !== key);
        changed();
    }

    function clear() {
        items = [];
        changed();
    }

    const getItems = () => items;

    // total number of units in the cart  (reduce)
    const count = () => items.reduce((sum, item) => sum + item.qty, 0);

    // price x qty for one line, worked in cents to avoid 0.1 + 0.2 style errors
    const lineTotal = item => (Math.round(item.price * 100) * item.qty) / 100;

    // cart total  (map + reduce)
    const total = () =>
        items.map(lineTotal).reduce((sum, line) => Math.round((sum + line) * 100) / 100, 0);

    const formatPrice = amount =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

    // Escape text before it goes into innerHTML
    const escapeHTML = value =>
        String(value).replace(/[&<>"']/g, ch => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[ch]));

    // ---- header badge ----
    function updateBadge() {
        const badge = document.getElementById('cart-count');
        if (badge) badge.textContent = count();
    }

    document.addEventListener('cart:change', updateBadge);
    document.addEventListener('DOMContentLoaded', updateBadge);

    // keep two open tabs in sync
    window.addEventListener('storage', event => {
        if (event.key === STORAGE_KEY) {
            items = load();
            document.dispatchEvent(new CustomEvent('cart:change', { detail: { items } }));
        }
    });

    return { add, setQty, remove, clear, getItems, count, lineTotal, total, formatPrice, escapeHTML };
})();

// Small "added to cart" message shown at the bottom of the screen
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.setAttribute('role', 'status');
        toast.className =
            'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 bg-black px-5 py-3 text-xs font-bold text-white shadow-lg transition-opacity duration-300 opacity-0';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove('opacity-0');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.add('opacity-0'), 1800);
}
