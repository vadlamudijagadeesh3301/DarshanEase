const express = require("express");

const router = express.Router();

const {
  createTemple,
  getAllTemples,
  getTempleById,
  updateTemple,
  deleteTemple,
} = require("../controllers/templeController");

router.post("/", createTemple);

router.get("/", getAllTemples);

router.get("/:id", getTempleById);

router.put("/:id", updateTemple);

router.delete("/:id", deleteTemple);

module.exports = router;