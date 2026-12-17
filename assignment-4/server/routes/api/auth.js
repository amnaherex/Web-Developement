const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../../models/User");
const requireLogin = require("../../middlewares/auth");

// POST /api/auth/register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name || !email || !password || String(password).length < 8)
    return res.status(400).json({ msg: "Name, email and 8+ character password are required" });
  const cleanEmail = String(email).trim().toLowerCase();
  if (await User.findOne({ email: cleanEmail }))
    return res.status(400).json({ msg: "This email is already registered" });

  const hash = await bcrypt.hash(String(password), 10);   // hide the password
  const user = await User.create({ name, email: cleanEmail, password: hash });
  req.session.userId = user.id;                           // now logged in
  res.status(201).json({ name: user.name });
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ msg: "Invalid email or password" });
  req.session.userId = user.id;
  res.json({ name: user.name });
});

// POST /api/auth/logout
router.post("/logout", (req, res) => req.session.destroy(() => res.json({ msg: "Logged out" })));

// GET /api/auth/me : who is logged in?
router.get("/me", requireLogin, async (req, res) => {
  const user = await User.findById(req.session.userId);
  if (!user) return res.status(404).json({ msg: "User not found" });
  res.json({ name: user.name });
});

module.exports = router;
