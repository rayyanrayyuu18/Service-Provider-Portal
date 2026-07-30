const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getAllProviders,
  approveProvider,
  rejectProvider,
  dashboardStats,
} = require("../controllers/adminController");

// View All Providers
router.get("/providers", protect, getAllProviders);

// Approve Provider
router.put("/providers/:id/approve", protect, approveProvider);

// Reject Provider
router.put("/providers/:id/reject", protect, rejectProvider);

// Dashboard
router.get("/dashboard", protect, dashboardStats);

module.exports = router;