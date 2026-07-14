const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
  getAllUsers,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Test Route
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth Route Working Successfully",
  });
});

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Protected Routes
router.get("/me", protect, getCurrentUser);
router.get("/users", protect, getAllUsers);

module.exports = router;