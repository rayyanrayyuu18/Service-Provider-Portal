const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createBooking,
  getMyBookings,
  getAllBookings,
} = require("../controllers/bookingController");

// Create Booking
router.post("/", protect, createBooking);

// Logged-in User Bookings
router.get("/my", protect, getMyBookings);

// Get All Bookings
router.get("/", protect, getAllBookings);

module.exports = router;