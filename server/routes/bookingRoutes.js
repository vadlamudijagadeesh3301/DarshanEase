const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} = require("../controllers/bookingController");

// User
router.post("/", protect, createBooking);
router.get("/", protect, getMyBookings);

// Admin
router.get("/all", protect, getAllBookings);
router.put("/:id", protect, updateBookingStatus);
router.delete("/:id", protect, deleteBooking);

module.exports = router;