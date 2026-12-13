const logger = (req, res, next) => {
  if (process.env.HTTP_LOGGING === "true") {
    console.log(`${req.method} ${req.path}`);
  }
  return next();
};

module.exports = logger;