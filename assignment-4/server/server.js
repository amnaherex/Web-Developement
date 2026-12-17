// server.js : the main file
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const config = require("config");                 // reads config/default.json
const path = require("path");
const logger = require("./middlewares/logger");

const app = express();

mongoose.connect(config.get("mongoURI"))
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

app.use(express.json());                          // read JSON from browser
app.use(logger);                                  // print every request
app.use(express.static(path.join(__dirname, "../client")));   // show website
// session = server remembers who is logged in (30 minutes)
app.use(session({
  secret: config.get("sessionSecret"),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, maxAge: 30 * 60 * 1000 },
}));

app.use("/api/products", require("./routes/api/products"));
app.use("/api/auth", require("./routes/api/auth"));
app.use("/api/orders", require("./routes/api/orders"));

app.use((req, res) => res.status(404).json({ msg: "Not found" }));
app.use((err, req, res, next) => res.status(err.status || 500).json({ msg: "Server error" }));

app.listen(config.get("port"), () => console.log(`Open http://localhost:${config.get("port")}`));
