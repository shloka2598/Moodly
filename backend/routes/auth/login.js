const express = require("express");
const loginController = require("../../controllers/auth/loginController");
const authMiddleware = require("../../middleware/authMiddleware");
const User = require("../../models/User");

const router = express.Router();

router.post("/login", loginController);

router.get("/me", authMiddleware, async (req, res) => {
  try {
    // console.log("REQ.USER:", req.user);
    const user = await User.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

module.exports = router;
