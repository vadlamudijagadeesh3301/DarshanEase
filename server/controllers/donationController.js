const Donation = require("../models/Donation");

const createDonation = async (req, res) => {
  try {
    const {
      temple,
      donorName,
      email,
      amount,
      paymentMethod,
    } = req.body;

    const donation = await Donation.create({
      user: req.user.id,
      temple,
      donorName,
      email,
      amount,
      paymentMethod,
      paymentStatus: "Success",
    });

    res.status(201).json({
      success: true,
      message: "Donation Successful",
      donation,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      user: req.user.id,
    })
      .populate("temple")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      donations,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("user")
      .populate("temple")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      donations,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found",
      });
    }

    await Donation.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Donation Deleted Successfully",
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
  createDonation,
  getMyDonations,
  getAllDonations,
  deleteDonation,
};