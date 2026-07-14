const express = require("express");
const router = express.Router();

const {
  createSlot,
  getAllSlots,
  getTempleSlots,
  updateSlot,
  deleteSlot,
} = require("../controllers/slotController");

const { protect, admin } = require("../middleware/authMiddleware");
// Create Slot (Admin)
router.post("/", protect, admin, createSlot);

// Get All Slots
router.get("/", getAllSlots);

// Get Slots of One Temple
router.get("/temple/:templeId", getTempleSlots);

// Update Slot
router.put("/:id", protect, admin, updateSlot);

// Delete Slot
router.delete("/:id", protect, admin, deleteSlot);
console.log({
  createSlot,
  getAllSlots,
  getTempleSlots,
  updateSlot,
  deleteSlot,
});

module.exports = router;