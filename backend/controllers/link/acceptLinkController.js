const User = require("../../models/User");

module.exports = async (req, res) => {
  try {
    const elderId = req.user.userId;
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Link code required" });
    }

    const caregiver = await User.findOne({
      linkCode: code,
      linkCodeExpiresAt: { $gt: new Date() },
      role: "caregiver",
    });

    if (!caregiver) {
      return res.status(400).json({ error: "Invalid or expired code" });
    }

    const elder = await User.findById(elderId);
    if (!elder || elder.role !== "elder") {
      return res.status(403).json({ error: "Only elders can link" });
    }

    caregiver.linkedElderId = elder._id;
    elder.linkedCaregiverId = caregiver._id;

    caregiver.linkCode = null;
    caregiver.linkCodeExpiresAt = null;

    await caregiver.save();
    await elder.save();

    res.json({
      linked: true,
      elderId: elder._id,
      caregiverId: caregiver._id,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Linking failed" });
  }
};
