const { Sequelize } = require("sequelize");

const databaseConfigured = Boolean(process.env.DATABASE_URL);
const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://postgres@127.0.0.1:5432/nekakultur_db";

const isSupabaseUrl = /supabase\.(co|com)/i.test(databaseUrl);
const sslEnabled = process.env.DB_SSL === "true" || isSupabaseUrl;
const isVercel = process.env.VERCEL === "1";

const sequelize = new Sequelize(databaseUrl, {
  dialect: "postgres",
  dialectModule: require("pg"),
  logging: false,
  dialectOptions: {
    connectionTimeoutMillis: 5000,
    ...(sslEnabled
      ? {
          ssl: {
            require: true,
            rejectUnauthorized: false,
          },
        }
      : {}),
  },
  pool: {
    max: isVercel ? 1 : 5,
    min: 0,
    acquire: 5000,
    idle: 10000,
  },
});

const assertDatabaseConfigured = () => {
  if (!databaseConfigured) {
    throw new Error(
      "DATABASE_URL belum diatur. Isi connection string PostgreSQL untuk lokal atau Supabase."
    );
  }
};

const connectDB = async () => {
  assertDatabaseConfigured();
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL connection established.");
  } catch (err) {
    const code = err.original && err.original.code ? ` (${err.original.code})` : "";
    console.error(`PostgreSQL connection failed${code}: ${err.message}`);
    throw err;
  }
};

const initializeDatabase = async () => {
  try {
    assertDatabaseConfigured();
    await sequelize.sync();
    console.log("PostgreSQL models are ready.");
  } catch (err) {
    const code = err.original && err.original.code ? ` (${err.original.code})` : "";
    console.error(`PostgreSQL initialization failed${code}: ${err.message}`);
    throw err;
  }
};

module.exports = { sequelize, connectDB, initializeDatabase };
