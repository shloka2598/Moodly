const express = require("express");
const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");
const controller = require("../../controllers/link/generateLinkController");

const router = express.Router();

router.post(
  "/generate",
  authMiddleware,
  roleMiddleware("caregiver"),
  controller,
);

module.exports = router;
