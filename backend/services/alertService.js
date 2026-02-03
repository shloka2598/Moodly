const EmotionEntry = require("../models/EmotionEntry");

async function evaluateAlert(userId, trendResult) {
  if (!trendResult.alert) {
    return {
      notifyCaregiver: false,
      reason: "No concerning trend",
    };
  }

  const lastAlert = await EmotionEntry.findOne({
    userId,
    alertSent: true,
  }).sort({ createdAt: -1 });

  if (lastAlert) {
    const hoursSinceLast =
      (Date.now() - lastAlert.createdAt.getTime()) / (1000 * 60 * 60);

    if (hoursSinceLast < 24) {
      return {
        notifyCaregiver: false,
        reason: "Alert recently sent, cooldown active",
      };
    }
  }

  return {
    notifyCaregiver: true,
    severity: "low",
    message:
      "Emotional expressions have been more negative than usual over recent days.",
  };
}

module.exports = evaluateAlert;
