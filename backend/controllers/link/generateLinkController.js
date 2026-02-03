const User = require("../../models/User");
const crypto = require("crypto");

module.exports = async (req, res) => {
  try {
    const caregiverId = req.user.userId;

    const code = crypto.randomBytes(3).toString("hex").toUpperCase();

    const caregiver = await User.findById(caregiverId);
    if (!caregiver || caregiver.role !== "caregiver") {
      return res
        .status(403)
        .json({ error: "Only caregivers can generate codes" });
    }

    caregiver.linkCode = code;
    caregiver.linkCodeExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await caregiver.save();

    res.json({
      linkCode: code,
      expiresInMinutes: 15,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not generate link code" });
  }
};
