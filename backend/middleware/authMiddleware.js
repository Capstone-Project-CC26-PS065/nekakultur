const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  const authorization = req.headers.authorization;
  const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);
  if (!match) {
    return res.status(401).json({ message: "Token tidak ada" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret || secret.trim().length < 32) {
    console.error("JWT_SECRET belum dikonfigurasi dengan benar.");
    return res.status(500).json({ message: "Konfigurasi autentikasi bermasalah" });
  }

  try {
    req.user = jwt.verify(match[1], secret, {
      issuer: "nekakultur-api",
      audience: "nekakultur-frontend",
    });
  } catch (err) {
    return res
      .status(401)
      .json({ message: "Token tidak valid atau kedaluwarsa" });
  }

  return next();
};