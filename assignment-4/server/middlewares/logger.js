// prints method and address of each request
module.exports = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
};
