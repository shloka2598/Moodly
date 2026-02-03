const EmotionEntry = require("../models/EmotionEntry");
const computeBaseline = require("./baselineService");

async function evaluateTrend(userId) {
  const recent = await EmotionEntry.find({ userId })
    .sort({ createdAt: -1 })
    .limit(5);

  if (recent.length < 5) {
    return {
      alert: false,
      reason: "Not enough recent data",
    };
  }

  const negativeCount = recent.filter((e) => e.category === "negative").length;

  const currentNegativeRatio = negativeCount / recent.length;

  const baseline = await computeBaseline(userId);

  if (!baseline) {
    if (negativeCount >= 3) {
      return {
        alert: true,
        reason: "Sustained negative pattern (no baseline yet)",
      };
    }

    return {
      alert: false,
      reason: "No concerning trend",
    };
  }

  const THRESHOLD = 0.2;

  if (currentNegativeRatio > baseline.negative + THRESHOLD) {
    return {
      alert: true,
      reason: "Negative deviation from personal baseline",
      baseline,
      currentNegativeRatio,
    };
  }

  return {
    alert: false,
    reason: "Within personal baseline",
    baseline,
    currentNegativeRatio,
  };
}

module.exports = evaluateTrend;
