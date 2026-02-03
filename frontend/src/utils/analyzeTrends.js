export const analyzeTrend = (entries) => {
  if (!entries || entries.length < 5) {
    return {
      label: "Not enough data",
      severity: "neutral",
      message:
        "More daily check-ins are needed to understand emotional patterns.",
    };
  }

  const score = (emotion) => {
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

  const scores = entries.map((e) => score(e.rawEmotion));
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  const recentAvg = scores.slice(-5).reduce((a, b) => a + b, 0) / 5;

  if (recentAvg < avg - 0.5) {
    return {
      label: "Downward trend",
      severity: "high",
      message:
        "Recent emotional expressions are more negative than usual. Consider checking in.",
    };
  }

  if (recentAvg < avg) {
    return {
      label: "Slight decline",
      severity: "medium",
      message: "Some emotional decline detected, but no sharp changes.",
    };
  }

  return {
    label: "Stable",
    severity: "low",
    message: "Emotional expressions appear stable over time.",
  };
};
