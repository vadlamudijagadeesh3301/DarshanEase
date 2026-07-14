const Slot = require("../models/Slot");

// Create Slot
const createSlot = async (req, res) => {
  try {
    const slot = await Slot.create(req.body);

    res.status(201).json({
      success: true,
      message: "Slot Created Successfully",
      slot,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get All Slots
const getAllSlots = async (req, res) => {
  try {
    const slots = await Slot.find().populate("temple");

    res.status(200).json({
      success: true,
      slots,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get Slots of One Temple
const getTempleSlots = async (req, res) => {
  try {
    const slots = await Slot.find({
      temple: req.params.templeId,
    });

    res.status(200).json({
      success: true,
      slots,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Update Slot
const updateSlot = async (req, res) => {
  try {
    const slot = await Slot.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Slot Updated Successfully",
      slot,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Delete Slot
const deleteSlot = async (req, res) => {
  try {
    await Slot.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Slot Deleted Successfully",
    });
  } catch (error) {
  console.log(error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
};

module.exports = {
  createSlot,
  getAllSlots,
  getTempleSlots,
  updateSlot,
  deleteSlot,
};