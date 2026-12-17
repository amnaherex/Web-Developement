const router = require("express").Router();
const mongoose = require("mongoose");
const Order = require("../../models/Order");
const Product = require("../../models/Product");
const requireLogin = require("../../middlewares/auth");

// POST /api/orders : only for logged-in users
router.post("/", requireLogin, async (req, res) => {
  const { items, shippingInfo } = req.body || {};
  if (!Array.isArray(items) || items.length === 0 || !shippingInfo?.phone || !shippingInfo?.address)
    return res.status(400).json({ msg: "Cart and shipping details are required" });

  const orderItems = [];
  for (const item of items) {
    const product = mongoose.isValidObjectId(item?.id) ? await Product.findById(item.id) : null;
    if (!product || !Number.isInteger(item.qty) || item.qty < 1 || item.qty > 999)
      return res.status(400).json({ msg: "The cart has an invalid item" });
    // price is taken from the database, not from the browser
    orderItems.push({ name: product.name, size: item.size, colour: item.colour, qty: item.qty, price: product.price });
  }
  const total = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const order = await Order.create({ user: req.session.userId, items: orderItems, total, shippingInfo });
  res.status(201).json(order);
});

module.exports = router;
