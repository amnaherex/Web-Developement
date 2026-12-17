/* ==========================================================
   checkout.js — checkout.html
   Client-side validation with regular expressions.
   The form has `novalidate`, so these rules (not the browser's
   built-in ones) decide whether the order can be placed.
   ========================================================== */

const { escapeHTML, formatPrice } = Cart;

/* ---------- validation rules ---------- */
const rules = {
    name: {
        // starts with a letter, then letters / spaces / . ' -  (2-50 chars). \p{L} = any letter, so "Amna Amjad" and "Zoë" both work
        pattern: /^\p{L}[\p{L} .'-]{1,49}$/u,
        message: 'Enter your full name using letters only (2–50 characters).'
    },
    email: {
        // name@domain.tld  ->  no spaces, one @, a dot, and a 2+ letter ending
        pattern: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
        message: 'Enter a valid email address, like name@example.com.'
    },
    phone: {
        // optional + then 7-15 digits (spaces, dashes and brackets are stripped first, see cleanPhone)
        pattern: /^\+?\d{7,15}$/,
        message: 'Enter a valid phone number: 7–15 digits, optionally starting with +, e.g. +92 300 1234567.',
        clean: value => value.replace(/[\s\-()]/g, '')
    },
    address: {
        // 8-120 characters, must contain at least one letter AND one digit (house / street number)
        pattern: /^(?=.*\p{L})(?=.*\d)[\p{L}\d\s.,#'/-]{8,120}$/u,
        message: 'Enter your full address including a house or street number (8–120 characters).'
    }
};

// returns '' when the field is valid, otherwise the error message
function validateField(name, rawValue) {
    const rule = rules[name];
    const value = rule.clean ? rule.clean(rawValue.trim()) : rawValue.trim();
    if (value === '') return 'This field is required.';
    return rule.pattern.test(value) ? '' : rule.message;
}

function showError(input, message) {
    const errorEl = document.getElementById(`${input.name}-error`);
    const hasError = message !== '';

    errorEl.textContent = message;
    errorEl.classList.toggle('hidden', !hasError);
    input.setAttribute('aria-invalid', String(hasError));
    input.classList.toggle('border-red-600', hasError);
    input.classList.toggle('border-neutral-300', !hasError);
}

/* ---------- order summary (map + reduce) ---------- */
const form = document.getElementById('checkout-form');
const summaryList = document.getElementById('order-lines');
const summaryTotal = document.getElementById('order-total');
const emptyNotice = document.getElementById('checkout-empty');
const formWrapper = document.getElementById('checkout-wrapper');
const confirmation = document.getElementById('confirmation');

function renderSummary() {
    const items = Cart.getItems();
    const isEmpty = items.length === 0;

    summaryList.innerHTML = items
        .map(item => `
            <li class="flex justify-between gap-4 py-2 text-sm">
                <span>${escapeHTML(item.name)}${item.size ? ` (${escapeHTML(item.size)})` : ''} × ${item.qty}</span>
                <span>${formatPrice(Cart.lineTotal(item))}</span>
            </li>`)
        .join('');
    summaryTotal.textContent = formatPrice(Cart.total());

    emptyNotice.classList.toggle('hidden', !isEmpty);
    formWrapper.classList.toggle('hidden', isEmpty);
}

/* ---------- events ---------- */
const fields = [...form.querySelectorAll('input[name], textarea[name]')];

// check each field when the user leaves it, and re-check while typing once it has an error
fields.forEach(input => {
    input.addEventListener('blur', () => showError(input, validateField(input.name, input.value)));
    input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
            showError(input, validateField(input.name, input.value));
        }
    });
});

form.addEventListener('submit', event => {
    event.preventDefault(); // never let the browser submit before we have checked

    // validate every field, collect the ones with errors
    const invalid = fields.filter(input => {
        const message = validateField(input.name, input.value);
        showError(input, message);
        return message !== '';
    });

    if (invalid.length > 0) {
        invalid[0].focus(); // jump to the first problem; submission is blocked
        return;
    }

    // all valid: show confirmation
    const data = Object.fromEntries(new FormData(form));
    const orderTotal = Cart.total();

    document.getElementById('confirm-name').textContent = data.name.trim();
    document.getElementById('confirm-email').textContent = data.email.trim();
    document.getElementById('confirm-total').textContent = formatPrice(orderTotal);

    // show the confirmation first, so the "cart is empty" notice does not flash up when the cart is cleared
    formWrapper.classList.add('hidden');
    emptyNotice.classList.add('hidden');
    confirmation.classList.remove('hidden');
    Cart.clear();
    form.reset();
    confirmation.focus();
});

document.addEventListener('cart:change', () => {
    if (confirmation.classList.contains('hidden')) renderSummary();
});
renderSummary();
