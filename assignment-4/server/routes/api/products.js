const router = require("express").Router();
const mongoose = require("mongoose");
const Product = require("../../models/Product");

// GET /api/products : all products
router.get("/", async (req, res) => res.json(await Product.find()));

// GET /api/products/:id : one product
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) return res.status(404).json({ msg: "Product not found" });
  res.json(product);
});

module.exports = router;
