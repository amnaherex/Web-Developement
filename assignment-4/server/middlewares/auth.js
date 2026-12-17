// only logged-in users can pass
module.exports = (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ msg: "You must be logged in" });
  next();
};
