const Temple = require("../models/Temple");

// Create Temple
const createTemple = async (req, res) => {
  try {
    const temple = await Temple.create(req.body);

    res.status(201).json({
      success: true,
      message: "Temple Created Successfully",
      temple,
    });
 } catch (error) {
    console.error("CREATE TEMPLE ERROR:");
    console.error(error);

    res.status(500).json({
        success: false,
        message: error.message,
    });
}
};

// Get All Temples
const getAllTemples = async (req, res) => {
  try {
    const temples = await Temple.find();

    res.status(200).json({
      success: true,
      count: temples.length,
      temples,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get Temple By ID
const getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);

    if (!temple) {
      return res.status(404).json({
        success: false,
        message: "Temple Not Found",
      });
    }

    res.status(200).json({
      success: true,
      temple,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Update Temple
const updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Temple Updated Successfully",
      temple,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Delete Temple
const deleteTemple = async (req, res) => {
  try {
    await Temple.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Temple Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  createTemple,
  getAllTemples,
  getTempleById,
  updateTemple,
  deleteTemple,
};