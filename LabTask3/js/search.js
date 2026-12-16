const products = [
  "Wireless Headphones",
  "Bluetooth Speaker",
  "Smart Watch",
  "Laptop Backpack",
  "USB-C Charger",
  "Mechanical Keyboard",
  "Wireless Mouse",
  "Webcam HD",
  "Portable SSD",
  "Noise-Cancelling Earbuds",
];

const searchInput = document.getElementById("search-input");
const productList = document.getElementById("product-list");
const resultCount = document.getElementById("result-count");
const emptyMessage = document.getElementById("empty-message");

function displayProducts(searchTerm = "") {
  productList.innerHTML = "";

  const filteredProducts = products.filter(function (product) {
    return product.toLowerCase().includes(searchTerm.toLowerCase().trim());
  });

  filteredProducts.forEach(function (product) {
    const li = document.createElement("li");

    li.textContent = product;

    productList.appendChild(li);
  });

  resultCount.textContent = `Showing ${filteredProducts.length} of ${products.length} products`;

  emptyMessage.hidden = filteredProducts.length !== 0;
}

// Display all products when page loads
displayProducts();

// Filter products whenever user types
searchInput.addEventListener("input", function () {
  displayProducts(searchInput.value);
});
