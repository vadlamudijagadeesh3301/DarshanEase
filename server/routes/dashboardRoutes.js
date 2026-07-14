const express = require("express");
const router = express.Router();

const { getDashboardStats } = require("../controllers/dashboardController");
const { protect, admin } = require("../middleware/authMiddleware");

console.log("protect:", protect);
console.log("admin:", admin);
console.log("getDashboardStats:", getDashboardStats);

router.get("/", protect, admin, getDashboardStats);

module.exports = router;