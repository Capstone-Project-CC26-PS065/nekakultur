const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config({ path: require("path").join(__dirname, ".env") });
const requestLogger = require("./middleware/logger");

const userRoutes = require("./routes/userRoutes");
const learningRoutes = require("./routes/learningRoutes");
const quizRoutes = require("./routes/quizRoutes");
const progressRoutes = require("./routes/progressRoutes");

const app = express();
const isProduction = process.env.NODE_ENV === "production";
let databaseStatus = "starting";
const clientUrl = process.env.CLIENT_URL || process.env.FRONTEND_URL || "";
const allowedOrigins = clientUrl
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

if (!isProduction) {
  allowedOrigins.push("http://localhost:5173", "http://127.0.0.1:5173");
}

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin.replace(/\/+$/, ""))) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
if (process.env.HTTP_LOGGING === "true") app.use(requestLogger);
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/", (req, res) => {
  res.json({ message: "NekaKultur API berjalan" });
});

app.get("/api", (req, res) => {
  res.json({ message: "API NekaKultur aktif" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/ready", (req, res) => {
  const ready = databaseStatus === "ready";
  res.status(ready ? 200 : 503).json({ status: databaseStatus });
});

app.use("/api/users", (req, res, next) => {
  if (databaseStatus !== "ready") {
    return res.status(503).json({
      message: "Database belum siap; coba lagi sebentar.",
    });
  }
  return next();
}, userRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/progress", progressRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Endpoint tidak ditemukan" });
});

app.use((err, req, res, next) => {
  console.error("Request failed:", err.name, err.message);

  const status = Number.isInteger(err.status) ? err.status : 500;
  return res.status(status).json({
    message:
      status >= 400 && status < 500
        ? "Permintaan tidak valid"
        : "Terjadi kesalahan pada server",
  });
});

const validateEnvironment = () => {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret || jwtSecret.trim().length < 32) {
    throw new Error(
      "JWT_SECRET wajib diatur dan memiliki minimal 32 karakter."
    );
  }

  if (
    process.env.PORT &&
    (!Number.isInteger(Number(process.env.PORT)) ||
      Number(process.env.PORT) < 1 ||
      Number(process.env.PORT) > 65535)
  ) {
    throw new Error("PORT harus berupa angka antara 1 dan 65535.");
  }

  if (isProduction && !allowedOrigins.length) {
    throw new Error("CLIENT_URL wajib diatur untuk CORS production.");
  }
};

const start = () => {
  validateEnvironment();
  const { initializeDatabase } = require("./config/db");
  const port = Number(process.env.PORT) || 5000;
  const server = app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening on port ${port}`);
  });

  server.on("error", (err) => {
    console.error("HTTP server failed to start:", err.message);
    process.exitCode = 1;
  });

  initializeDatabase()
    .then(() => {
      databaseStatus = "ready";
    })
    .catch(() => {
      databaseStatus = "unavailable";
    });

  return server;
};

if (require.main === module) {
  try {
    start();
  } catch (err) {
    console.error("Server startup failed:", err.message);
    process.exitCode = 1;
  }
}

module.exports = { app, start };
