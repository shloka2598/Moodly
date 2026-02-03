function getActivities(category) {
  if (category !== "negative") {
    return [];
  }

  return [
    {
      type: "breathing",
      title: "Slow Breathing",
      description:
        "Take 5 slow breaths. Inhale through your nose, exhale slowly.",
      duration: "30 seconds",
    },
    {
      type: "stretch",
      title: "Gentle Stretch",
      description: "Roll your shoulders gently while seated.",
      duration: "1 minute",
    },
    {
      type: "music",
      title: "Calming Sound",
      description: "Listen to a short calming sound.",
      duration: "1 minute",
    },
    {
      type: "call",
      title: "Call Someone",
      description: "Would you like to call a family member?",
    },
  ];
}

module.exports = getActivities;
