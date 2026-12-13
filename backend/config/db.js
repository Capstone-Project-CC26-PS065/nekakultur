const { Sequelize } = require("sequelize");

const configuredDatabaseUrl =
  process.env.MYSQL_URL || "mysql://root@127.0.0.1:3306/nekakultur_db";
const databaseUrl =
  process.platform === "win32" && process.env.NODE_ENV !== "production"
    ? configuredDatabaseUrl.replace(
        /^(mysql:\/\/)([^/@]*@)?localhost(?=[:/])/i,
        (match, protocol, credentials = "") =>
          `${protocol}${credentials}127.0.0.1`
      )
    : configuredDatabaseUrl;

const sequelize = new Sequelize(databaseUrl, {
  dialect: "mysql",
  logging: false,
  dialectOptions: {
    connectTimeout: 5000,
  },
  pool: {
    // Sequelize's max/acquire provide connectionLimit and bounded wait-queue behavior.
    max: 5,
    min: 0,
    acquire: 5000,
    idle: 10000,
  },
});

const assertDatabaseConfigured = () => {
  if (process.env.NODE_ENV === "production" && !process.env.MYSQL_URL) {
    throw new Error(
      "MYSQL_URL belum diatur. Tambahkan connection string database ke environment backend."
    );
  }
};

const connectDB = async () => {
  assertDatabaseConfigured();
  try {
    await sequelize.authenticate();
    console.log("Database connection established.");
  } catch (err) {
    const code = err.original && err.original.code ? ` (${err.original.code})` : "";
    console.error(`Database connection failed${code}: ${err.message}`);
    throw err;
  }
};

const initializeDatabase = async () => {
  try {
    assertDatabaseConfigured();
    await sequelize.sync();
    console.log("Database models are ready.");
  } catch (err) {
    const code = err.original && err.original.code ? ` (${err.original.code})` : "";
    console.error(`Database initialization failed${code}: ${err.message}`);
    throw err;
  }
};

module.exports = { sequelize, connectDB, initializeDatabase };
