const logger = (req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  return next();
};

module.exports = logger;