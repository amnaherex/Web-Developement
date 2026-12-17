// shape of one product
const mongoose = require("mongoose");
module.exports = mongoose.model("Product", new mongoose.Schema({
  name: String, code: String, price: Number, image: String,
  category: String, isNew: Boolean, description: String,
  colours: [{ name: String, hex: String }],
  sizes: [String],
}, { suppressReservedKeysWarning: true }));
