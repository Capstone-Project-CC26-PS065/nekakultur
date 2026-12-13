const User = require("../models/userModel");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const normalizedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    if (
      typeof name !== "string" ||
      !name.trim() ||
      name.trim().length > 120 ||
      !normalizedEmail ||
      normalizedEmail.length > 255 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) ||
      typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        message: "Nama, email, dan password valid wajib diisi (password 8-72 byte).",
      });
    }

    const userExist = await User.findOne({ where: { email: normalizedEmail } });
    if (userExist) {
      return res.status(409).json({ message: "Email sudah terdaftar" });
    }

    const hashed = await bcryptjs.hash(password, 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashed,
    });

    return res.status(201).json({
      message: "Register berhasil",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    if (err.name === "SequelizeUniqueConstraintError") {
      return res.status(409).json({ message: "Email sudah terdaftar" });
    }
    console.error("Registration failed:", err.name, err.message);

    return res.status(500).json({
      message: "Registrasi gagal karena terjadi kesalahan pada server",
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Email dan password wajib diisi" });
    }

    const user = await User.findOne({
      where: { email: email.trim().toLowerCase() },
    });
    const isMatch = user
      ? await bcryptjs.compare(password, user.password)
      : false;

    if (!isMatch) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret || secret.trim().length < 32) {
      throw new Error("JWT_SECRET belum dikonfigurasi dengan benar");
    }

    const token = jwt.sign(
      { id: user.id },
      secret,
      {
        expiresIn: "1d",
        issuer: "nekakultur-api",
        audience: "nekakultur-frontend",
      }
    );

    return res.json({
      message: "Login berhasil",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login failed:", err.name, err.message);
    return res.status(500).json({
      message: "Login gagal karena terjadi kesalahan pada server",
    });
  }
};
