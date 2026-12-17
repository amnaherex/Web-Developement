// cart.js : helper functions used on every shop page
const getCart = () => JSON.parse(localStorage.getItem("cart")) || [];
const formatPrice = (price) => `$${price.toFixed(2)}`;
const byId = (id) => document.getElementById(id);

const updateBadge = () => {
  byId("cart-count").textContent = getCart().reduce((sum, item) => sum + item.qty, 0);
};
const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadge();
};
// same product + size + colour = same line
const addToCart = (product, qty = 1, size = "", colour = "") => {
  const cart = getCart();
  const item = cart.find((i) => i.id === product._id && i.size === size && i.colour === colour);
  if (item) item.qty = Math.min(999, item.qty + qty);
  else cart.push({ id: product._id, name: product.name, price: product.price, image: product.image, size, colour, qty });
  saveCart(cart);
};
const getJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Request failed");
  return response.json();
};
updateBadge();
