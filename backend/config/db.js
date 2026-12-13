const { Sequelize } = require("sequelize");

const databaseUrl =
  process.env.MYSQL_URL || "mysql://root@127.0.0.1:3306/nekakultur_db";

const sequelize = new Sequelize(databaseUrl, {
  dialect: "mysql",
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

const connectDB = async () => {
  if (process.env.NODE_ENV === "production" && !process.env.MYSQL_URL) {
    throw new Error(
      "MYSQL_URL belum diatur. Tambahkan connection string database ke environment backend."
    );
  }

  try {
    await sequelize.authenticate();
    console.log("Database connection established.");
  } catch (err) {
    const code = err.original && err.original.code ? ` (${err.original.code})` : "";
    console.error(`Database connection failed${code}: ${err.message}`);
    throw err;
  }
};

module.exports = { sequelize, connectDB };
