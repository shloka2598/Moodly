const mongoose = require("mongoose");

const EmotionEntrySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  rawEmotion: String,
  category: String,
  confidence: Number,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  alertSent: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("EmotionEntry", EmotionEntrySchema);
