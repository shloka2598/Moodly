const { spawn } = require("child_process");
const path = require("path");
const EmotionEntry = require("../models/EmotionEntry");
const evaluateTrend = require("../services/trendService");
const evaluateAlert = require("../services/alertService");
const getActivities = require("../services/activityService");
const computeMetrics = require("../services/metricsService");

module.exports = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const imagePath = path.resolve(req.file.path);
    const pythonScript = path.resolve(
      __dirname,
      "../python/emotional_model.py",
    );
    const pythonPath = path.resolve(__dirname, "../python/venv/bin/python");

    const python = spawn(pythonPath, [pythonScript, imagePath]);

    let stdout = "";
    let stderr = "";

    python.stdout.on("data", (data) => {
      stdout += data.toString();
    });

    python.stderr.on("data", (data) => {
      stderr += data.toString();
    });

    python.on("close", async (code) => {
      if (code !== 0) {
        console.error("Python error:", stderr);
        return res.status(500).json({
          error: "Emotion analysis failed",
        });
      }

      let result;
      try {
        result = JSON.parse(stdout);
      } catch (err) {
        console.error("Invalid JSON from Python:", stdout);
        return res.status(500).json({
          error: "Invalid AI response",
        });
      }

      const entry = await EmotionEntry.create({
        userId: req.user.userId,
        rawEmotion: result.raw_emotion,
        category: result.category,
        confidence: result.confidence,
      });

      const trend = await evaluateTrend(req.user.userId);
      const alert = await evaluateAlert(req.user.userId, trend);
      const activities = getActivities(result.category);
      const metrics = await computeMetrics(req.user.userId);

      if (alert.notifyCaregiver) {
        entry.alertSent = true;
        await entry.save();
      }

      res.json({
        saved: true,
        emotion: entry,
        trend,
        alert,
        activities,
        metrics,
      });
    });
  } catch (err) {
    console.error("Upload controller error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
