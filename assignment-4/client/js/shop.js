// shop.js : home page and product page
const createCard = (p) => `
  <div class="mb-4 w-1/2 px-2 md:w-1/3 lg:w-1/4">
    <div class="flex h-full flex-col bg-white p-4 text-center">
      <a href="product.html?id=${p._id}" class="flex-1">
        <img src="${p.image}" alt="${p.name}" class="mb-4 h-40 w-full object-contain md:h-60">
        <h3 class="text-xs font-bold md:text-sm">${p.name} | ${p.code}</h3>
      </a>
      <p class="my-2 text-sm">${formatPrice(p.price)}</p>
      <button data-id="${p._id}" class="w-full bg-black py-2 text-xs font-bold text-white">Add to Cart</button>
    </div>
  </div>`;

const showProducts = async (grid) => {
  const products = await getJson("/api/products");
  grid.innerHTML = products.map(createCard).join("");
  grid.onclick = (event) => {
    const product = products.find((p) => p._id === event.target.dataset.id);
    if (!product) return;
    addToCart(product);
    event.target.textContent = "Added ✓";
  };
};

// one radio button (used for colours and sizes)
const option = (name, value, label, style = "") => `
  <label class="cursor-pointer">
    <input type="radio" name="${name}" value="${value}" class="peer sr-only">
    <span class="block border border-neutral-300 px-3 py-2 text-xs peer-checked:border-black peer-checked:ring-2 peer-checked:ring-black" style="${style}" title="${value}">${label}</span>
  </label>`;

const showProduct = async () => {
  const id = new URLSearchParams(location.search).get("id");
  const products = await getJson("/api/products");
  const p = id ? await getJson(`/api/products/${id}`) : products[0];

  byId("product-image").src = p.image;
  byId("product-breadcrumb").textContent = `HOME / ${p.category}`;
  byId("product-name").textContent = p.name;
  byId("product-code").textContent = p.code;
  byId("product-price").textContent = formatPrice(p.price);
  byId("product-description").textContent = p.description;
  [1, 0.75, 0.65].forEach((rate, i) => (byId(`bulk-${i + 1}`).textContent = (p.price * rate).toFixed(2)));
  byId("colour-options").innerHTML = p.colours.map((c) => option("colour", c.name, "&nbsp;&nbsp;", `background:${c.hex}`)).join("");
  byId("size-options").innerHTML = p.sizes.map((s) => option("size", s, s)).join("");
  byId("related-grid").innerHTML = products.filter((x) => x._id !== p._id).slice(0, 4).map(createCard).join("");

  byId("add-to-cart-btn").onclick = () => {
    const size = document.querySelector('input[name="size"]:checked')?.value;
    const colour = document.querySelector('input[name="colour"]:checked')?.value;
    byId("size-error").classList.toggle("hidden", Boolean(size));
    if (!size) return;
    const qty = Math.min(999, Math.max(1, Math.floor(byId("qty").value) || 1));
    addToCart(p, qty, size, colour);
  };
};

const failed = (box) => () => (box.innerHTML = '<p class="w-full py-8 text-center text-sm">Could not load products.</p>');
const grid = byId("product-grid");
if (grid) showProducts(grid).catch(failed(grid));
if (byId("product-main")) showProduct().catch(failed(byId("product-main")));
