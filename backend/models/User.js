const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,

  email: {
    type: String,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["elder", "caregiver"],
    required: true,
  },
  dob: {
    type: Date,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },

  linkedElderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  linkedCaregiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  linkCode: {
    type: String,
  },

  linkCodeExpiresAt: {
    type: Date,
  },
});

module.exports = mongoose.model("User", UserSchema);
