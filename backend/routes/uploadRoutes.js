const express = require("express");
const router = express.Router();

const multer = require("multer");

const protect = require("../middleware/authMiddleware");

const {
  uploadDocuments,
} = require("../controllers/uploadController");

// ==============================
// Multer Storage
// ==============================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// ==============================
// Upload Documents
// ==============================
router.post(
  "/",
  protect,
  upload.fields([
    { name: "aadhar", maxCount: 1 },
    { name: "pan", maxCount: 1 },
    { name: "experience", maxCount: 1 },
  ]),
  uploadDocuments
);

module.exports = router;