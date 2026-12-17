// shape of one order
const mongoose = require("mongoose");
module.exports = mongoose.model("Order", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{ name: String, size: String, colour: String, qty: Number, price: Number }],
  total: Number,
  shippingInfo: { name: String, email: String, phone: String, address: String },
}, { timestamps: true }));
