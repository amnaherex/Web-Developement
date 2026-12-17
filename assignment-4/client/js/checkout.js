// checkout.js : check the form, then send the order
const patterns = {
  name: /^[A-Za-z .'-]{2,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[\d\s-]{7,18}$/,
  address: /^.{8,120}$/,
};
const checkoutForm = byId("checkout-form");

const isValid = (field) => {
  const ok = patterns[field].test(checkoutForm.elements[field].value.trim());
  const error = byId(`${field}-error`);
  error.textContent = `Enter a valid ${field}.`;
  error.classList.toggle("hidden", ok);
  return ok;
};

const cart = getCart();
const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
byId("order-lines").innerHTML = cart.map((i) =>
  `<li class="flex justify-between py-2 text-sm"><span>${i.name} x ${i.qty}</span><span>${formatPrice(i.price * i.qty)}</span></li>`).join("");
byId("order-total").textContent = formatPrice(total);
byId("checkout-empty").classList.toggle("hidden", cart.length > 0);
byId("checkout-wrapper").classList.toggle("hidden", cart.length === 0);

checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!Object.keys(patterns).map(isValid).every(Boolean)) return;
  const shippingInfo = Object.fromEntries(new FormData(checkoutForm));
  const response = await postJson("/api/orders", { items: getCart(), shippingInfo });
  if (response.status === 401) return (location.href = "login.html");
  const result = await response.json();
  if (!response.ok) return alert(result.msg);

  byId("confirm-name").textContent = shippingInfo.name;
  byId("confirm-email").textContent = shippingInfo.email;
  byId("confirm-total").textContent = formatPrice(result.total);
  byId("checkout-wrapper").classList.add("hidden");
  byId("confirmation").classList.remove("hidden");
  saveCart([]);
});
