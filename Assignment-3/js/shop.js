/* ==========================================================
   shop.js — used by index.html and product.html.
   Loads products.json with the Fetch API and builds the pages
   from that data (no product markup is hardcoded in the HTML).
   ========================================================== */

const { escapeHTML, formatPrice } = Cart;

// ---- Fetch API + async/await + Promises ----
async function loadProducts() {
    const response = await fetch('products.json');
    if (!response.ok) {
        throw new Error(`Could not load products.json (HTTP ${response.status})`);
    }
    return response.json();
}

function showLoadError(container, error) {
    console.error(error);
    container.innerHTML = `
        <p class="w-full px-2 py-8 text-center text-sm text-red-700" role="alert">
            Sorry, the products could not be loaded. Open this site through a local web server
            (for example <code>npx serve</code> or VS Code Live Server) instead of double-clicking the file.
        </p>`;
}

/* ---------------- index.html: product grid ---------------- */

const productCard = product => `
    <div class="mb-4 w-1/2 px-2 md:w-1/3 lg:w-1/4">
        <div class="relative flex h-full flex-col bg-white p-4 text-center">
            ${product.isNew
                ? '<span class="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-[10px] text-white">New</span>'
                : ''}
            <a href="product.html?id=${product.id}" class="flex flex-1 flex-col">
                <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"
                     class="mb-4 h-40 w-full object-contain md:h-60">
                <h3 class="text-xs font-bold md:text-sm">${escapeHTML(product.name)} | ${escapeHTML(product.code)}</h3>
            </a>
            <p class="my-2 text-sm">${formatPrice(product.price)}</p>
            <button type="button" data-add-id="${product.id}"
                    class="w-full bg-black py-2 text-xs font-bold text-white hover:bg-neutral-700">Add to Cart</button>
        </div>
    </div>`;

async function initProductGrid(grid) {
    grid.innerHTML = '<p class="w-full px-2 py-8 text-center text-sm text-neutral-500">Loading products…</p>';
    try {
        const products = await loadProducts();
        grid.innerHTML = products.map(productCard).join('');

        // one click listener for the whole grid (event delegation)
        grid.addEventListener('click', event => {
            const button = event.target.closest('[data-add-id]');
            if (!button) return;

            const product = products.find(p => p.id === Number(button.dataset.addId));
            Cart.add(product);
            showToast(`${product.name} added to cart`);

            button.textContent = 'Added ✓';
            setTimeout(() => (button.textContent = 'Add to Cart'), 1200);
        });
    } catch (error) {
        showLoadError(grid, error);
    }
}

/* ---------------- product.html: detail page ---------------- */

const swatch = (colour, index) => `
    <label class="cursor-pointer">
        <input type="radio" name="colour" value="${escapeHTML(colour.name)}" class="peer sr-only" ${index === 0 ? 'checked' : ''}>
        <span class="block h-8 w-8 rounded-full border border-neutral-400 peer-checked:ring-2 peer-checked:ring-black peer-checked:ring-offset-2"
              style="background:${escapeHTML(colour.hex)}" title="${escapeHTML(colour.name)}"></span>
    </label>`;

const sizeButton = size => `
    <label class="min-w-[48px] flex-1 cursor-pointer">
        <input type="radio" name="size" value="${escapeHTML(size)}" class="peer sr-only">
        <span class="block border border-neutral-300 py-3 text-center text-xs hover:border-black peer-checked:border-black peer-checked:bg-black peer-checked:text-white">${escapeHTML(size)}</span>
    </label>`;

const relatedCard = product => `
    <a href="product.html?id=${product.id}" class="mb-6 w-1/2 px-2 text-center lg:w-1/4">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"
             class="mb-3 h-44 w-full bg-neutral-100 object-contain md:h-80">
        <h3 class="text-sm font-bold">${escapeHTML(product.name)} | ${escapeHTML(product.code)}</h3>
        <p class="text-xs text-neutral-500">${formatPrice(product.price)}</p>
    </a>`;

async function initProductPage(main) {
    const related = document.getElementById('related-grid');
    try {
        const products = await loadProducts();

        // product.html?id=3  ->  3   (no id: show the first product)
        const idParam = new URLSearchParams(window.location.search).get('id');
        const id = idParam === null ? products[0].id : Number(idParam);
        const product = products.find(p => p.id === id);

        if (!product) {
            main.innerHTML = `
                <p class="w-full px-4 py-24 text-center text-sm" role="alert">
                    Product not found. <a href="index.html" class="underline">Back to the shop</a>
                </p>`;
            return;
        }

        document.title = `${product.name} - AS Colour`;
        document.getElementById('product-image').src = product.image;
        document.getElementById('product-image').alt = product.name;
        document.getElementById('product-breadcrumb').textContent = `HOME / ${product.category}`;
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-code').textContent = product.code;
        document.getElementById('product-price').textContent = formatPrice(product.price);
        document.getElementById('product-description').textContent = product.description;

        // bulk price table is worked out from the price
        document.getElementById('bulk-1').textContent = product.price.toFixed(2);
        document.getElementById('bulk-2').textContent = (product.price * 0.75).toFixed(2);
        document.getElementById('bulk-3').textContent = (product.price * 0.65).toFixed(2);

        document.getElementById('colour-options').innerHTML = product.colours.map(swatch).join('');
        document.getElementById('size-options').innerHTML = product.sizes.map(sizeButton).join('');

        // "Customers also bought": the first four other products
        related.innerHTML = products.filter(p => p.id !== product.id).slice(0, 4).map(relatedCard).join('');

        // ---- Add to Cart ----
        const button = document.getElementById('add-to-cart-btn');
        const sizeError = document.getElementById('size-error');
        const qtyInput = document.getElementById('qty');

        // clear the error as soon as a size is picked
        document.getElementById('size-options').addEventListener('change', () => {
            sizeError.classList.add('hidden');
        });

        button.addEventListener('click', () => {
            const size = document.querySelector('input[name="size"]:checked')?.value;
            const colour = document.querySelector('input[name="colour"]:checked')?.value;

            if (!size) {
                sizeError.classList.remove('hidden');
                return;
            }

            const qty = Math.min(999, Math.max(1, Math.floor(Number(qtyInput.value)) || 1));
            qtyInput.value = qty;

            Cart.add(product, { qty, colour, size });
            showToast(`${qty} × ${product.name} added to cart`);
        });
    } catch (error) {
        showLoadError(main, error);
    }
}

/* ---------------- start-up ---------------- */

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    if (grid) initProductGrid(grid);

    const productMain = document.getElementById('product-main');
    if (productMain) initProductPage(productMain);
});
