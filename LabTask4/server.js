const express = require("express");

const app = express();

const PORT = 3000;

// Hardcoded product data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 4500,
    category: "Electronics",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 6500,
    category: "Electronics",
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 2500,
    category: "Accessories",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 5500,
    category: "Electronics",
  },
  {
    id: 5,
    name: "Wireless Mouse",
    price: 1800,
    category: "Accessories",
  },
];

// Serve frontend files
app.use(express.static("public"));

// API endpoint
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
