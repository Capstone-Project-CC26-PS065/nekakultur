const app = require("./server");

if (require.main === module && process.env.NODE_ENV !== "production") {
  app.start();
}

module.exports = app;
