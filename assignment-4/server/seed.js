// seed.js : puts the 8 products into the database (run once: npm run seed)
const mongoose = require("mongoose");
const config = require("config");
const Product = require("./models/Product");
const products = require("./products.json");

const seed = async () => {
  await mongoose.connect(config.get("mongoURI"));
  await Product.deleteMany({});                   // remove old products
  await Product.insertMany(products.map(({ id, ...rest }) => rest));  // MongoDB makes its own _id
  console.log("Products added");
  await mongoose.disconnect();
};
seed();
