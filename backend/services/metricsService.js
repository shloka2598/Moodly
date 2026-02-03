const EmotionEntry = require("../models/EmotionEntry");

const emotionScore = (emotion) => {
  switch (emotion) {
    case "happy":
      return 2;
    case "neutral":
      return 0;
    case "sad":
      return -1;
    case "fear":
    case "angry":
      return -2;
    default:
      return 0;
  }
};

const confidenceSignal = (confidence = 0) => {
  if (confidence >= 0.75) return "High";
  if (confidence >= 0.5) return "Medium";
  return "Low";
};

async function computeMetrics(userId) {
  const recent = await EmotionEntry.find({ userId })
    .sort({ createdAt: -1 })
    .limit(14);

  if (recent.length === 0) {
    return null;
  }

  const last7 = recent.slice(0, 7);
  const last14 = recent;
  const chronoLast7 = [...last7].reverse();

  const last7Scores = last7.map((e) => emotionScore(e.rawEmotion));
  const trendScore =
    last7Scores.reduce((sum, v) => sum + v, 0) / last7Scores.length;

  let stabilityScore = null;
  if (last7.length >= 2) {
    const diffs = chronoLast7.slice(1).map((entry, index) => {
      const prev = chronoLast7[index];
      return Math.abs(
        emotionScore(entry.rawEmotion) - emotionScore(prev.rawEmotion),
      );
    });

    const avgDiff = diffs.reduce((sum, v) => sum + v, 0) / diffs.length;
    const normalized = Math.min(avgDiff / 4, 1);
    stabilityScore = Math.round((1 - normalized) * 100);
  }

  const summaryCounts = last7.reduce((acc, entry) => {
    const key = entry.rawEmotion || "unknown";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  let baselineScore = null;
  if (last14.length >= 14) {
    const baselineScores = last14.map((e) => emotionScore(e.rawEmotion));
    baselineScore =
      baselineScores.reduce((sum, v) => sum + v, 0) / baselineScores.length;
  }

  const todayScore = emotionScore(last7[0].rawEmotion);
  const deltaScore = baselineScore !== null ? todayScore - baselineScore : null;
  const deltaPercent =
    baselineScore !== null ? Math.round((deltaScore / 2) * 100) : null;

  return {
    trendScore: Number(trendScore.toFixed(2)),
    stabilityScore,
    baselineScore: baselineScore !== null ? Number(baselineScore.toFixed(2)) : null,
    deltaScore: deltaScore !== null ? Number(deltaScore.toFixed(2)) : null,
    deltaPercent,
    summaryCounts,
    confidenceSignal: confidenceSignal(last7[0].confidence),
    last7Series: chronoLast7.map((entry, index) => ({
      index: index + 1,
      date: entry.createdAt,
      emotion: entry.rawEmotion,
      confidence: entry.confidence,
      score: emotionScore(entry.rawEmotion),
    })),
    volatilitySeries:
      chronoLast7.length >= 2
        ? chronoLast7.slice(1).map((entry, index) => {
            const prev = chronoLast7[index];
            return {
              index: index + 1,
              change: Math.abs(
                emotionScore(entry.rawEmotion) - emotionScore(prev.rawEmotion),
              ),
            };
          })
        : [],
    samplesUsed: {
      last7: last7.length,
      last14: last14.length,
    },
  };
}

module.exports = computeMetrics;
