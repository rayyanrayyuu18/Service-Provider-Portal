const express = require("express");
const router = express.Router();

const {
  addProvider,
  getProviders,
  getMyApplication,
  getProviderById,
  updateProvider,
  deleteProvider,
} = require("../controllers/providerController");

const protect = require("../middleware/authMiddleware");

// ==============================
// Create Provider
// ==============================
router.post("/", protect, addProvider);

// ==============================
// Get All Providers
// ==============================
router.get("/", getProviders);

// ==============================
// Get Logged-in Provider
// ==============================
router.get("/myapplication", protect, getMyApplication);

// ==============================
// Get Provider By ID
// ==============================
router.get("/:id", getProviderById);

// ==============================
// Update Provider
// ==============================
router.put("/:id", protect, updateProvider);

// ==============================
// Delete Provider
// ==============================
router.delete("/:id", protect, deleteProvider);

module.exports = router;