const express = require("express");
const router = express.Router();

const {
  getMaterials,
  addMaterial,
  deleteMaterial,
} = require("../controllers/learningController");

const { verifyToken } = require("../middleware/authMiddleware");

// Public read access; changes remain authenticated.
router.get("/materials", getMaterials);
router.post("/materials", verifyToken, addMaterial);
router.delete("/materials/:id", verifyToken, deleteMaterial);

module.exports = router;