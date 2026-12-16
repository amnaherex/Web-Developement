const loadButton = document.getElementById("load-products");

const productsContainer = document.getElementById("products-container");

const statusMessage = document.getElementById("status");

loadButton.addEventListener("click", async function () {
  statusMessage.textContent = "Loading products...";

  productsContainer.innerHTML = "";

  try {
    // Send GET request to backend
    const response = await fetch("/api/products");

    // Convert JSON response into JavaScript data
    const products = await response.json();

    // Check response status
    if (!response.ok) {
      throw new Error("Failed to load products");
    }

    // Display products
    products.forEach(function (product) {
      const card = document.createElement("div");

      card.classList.add("product-card");

      card.innerHTML = `
                <h2>${product.name}</h2>
                <p>Price: Rs. ${product.price}</p>
                <p>Category: ${product.category}</p>
            `;

      productsContainer.appendChild(card);
    });

    statusMessage.textContent = `${products.length} products loaded successfully!`;
  } catch (error) {
    statusMessage.textContent = "Error loading products: " + error.message;
  }
});
