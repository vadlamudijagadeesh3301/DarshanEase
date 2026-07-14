const User = require("../models/User");
const Temple = require("../models/Temple");
const Slot = require("../models/Slot");
const Booking = require("../models/Booking");
const Donation = require("../models/Donation");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTemples = await Temple.countDocuments();
    const totalSlots = await Slot.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalDonations = await Donation.countDocuments();

    const bookingRevenue = await Booking.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);

    const donationRevenue = await Donation.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" },
        },
      },
    ]);

    const seats = await Slot.aggregate([
      {
        $group: {
          _id: null,
          availableSeats: { $sum: "$availableSeats" },
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalTemples,
        totalSlots,
        totalBookings,
        totalDonations,
        bookingRevenue: bookingRevenue[0]?.total || 0,
        donationRevenue: donationRevenue[0]?.total || 0,
        availableSeats: seats[0]?.availableSeats || 0,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getDashboardStats,
};