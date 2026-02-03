const express = require("express");
const multer = require("multer");
const uploadController = require("../controllers/uploadController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post(
  "/upload-selfie",
  authMiddleware,
  roleMiddleware("elder"),
  upload.single("image"),
  uploadController,
);

module.exports = router;
