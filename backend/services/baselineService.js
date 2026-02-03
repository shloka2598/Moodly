const EmotionEntry = require("../models/EmotionEntry");

async function computeBaseline(userId, windowSize = 14) {
  const entries = await EmotionEntry.find({ userId })
    .sort({ createdAt: -1 })
    .limit(windowSize);

  if (entries.length < windowSize) {
    return null;
  }

  const counts = {
    positive: 0,
    neutral: 0,
    negative: 0,
  };

  entries.forEach((e) => {
    if (counts[e.category] !== undefined) {
      counts[e.category]++;
    }
  });

  const total = entries.length;

  return {
    positive: counts.positive / total,
    neutral: counts.neutral / total,
    negative: counts.negative / total,
  };
}

module.exports = computeBaseline;
