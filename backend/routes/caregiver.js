const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Emotion = require("../models/EmotionEntry");
const User = require("../models/User");

router.get("/dashboard", auth, async (req, res) => {
  try {
    if (req.user.role !== "caregiver") {
      return res.status(403).json({ error: "Access denied" });
    }

    const caregiver = await User.findById(req.user.userId);

    if (!caregiver || !caregiver.linkedElderId) {
      return res.json({
        entries: [],
        alert: null,
      });
    }

    const entries = await Emotion.find({
      userId: caregiver.linkedElderId,
    })
      .sort({ createdAt: -1 })
      .limit(30);

    const alertEntry = entries.find((e) => e.alertSent);

    res.json({
      entries,
      alert: alertEntry
        ? {
            message:
              "Emotional expressions have been more negative than usual.",
          }
        : null,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load dashboard" });
  }
});

module.exports = router;
