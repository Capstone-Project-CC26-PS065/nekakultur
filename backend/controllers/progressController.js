const progress = require("../data/progress");

// GET PROGRESS USER
exports.getProgress = (req, res) => {
  const { userId } = req.params;

  if (String(req.user.id) !== String(userId)) {
    return res.status(403).json({ message: "Tidak memiliki akses ke progress ini" });
  }

  const userProgress = progress.filter(
    (item) => String(item.userId) === String(req.user.id)
  );

  return res.json(userProgress);
};

exports.updateProgress = (req, res) => {
  const { completedMaterials } = req.body || {};

  if (completedMaterials !== undefined && !Array.isArray(completedMaterials)) {
    return res.status(400).json({ message: "completedMaterials harus berupa array" });
  }

  const newProgress = {
    userId: req.user.id,
    completedMaterials: completedMaterials || [],
  };

  progress.push(newProgress);

  return res.json({
    message: "Progress diperbarui",
    data: newProgress,
  });
};