const express = require("express");
const authMiddleware = require("../../middleware/authMiddleware");
const roleMiddleware = require("../../middleware/roleMiddleware");
const controller = require("../../controllers/link/acceptLinkController");

const router = express.Router();

router.post("/accept", authMiddleware, roleMiddleware("elder"), controller);

module.exports = router;
