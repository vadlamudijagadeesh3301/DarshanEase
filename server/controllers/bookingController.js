const Booking = require("../models/Booking");
const Slot = require("../models/Slot");
const createBooking = async (req, res) => {
  try {
    const {
      temple,
      slot,
      devoteeName,
      email,
      persons,
    } = req.body;

    // Check slot
    const slotData = await Slot.findById(slot);

    if (!slotData) {
      return res.status(404).json({
        success: false,
        message: "Slot not found",
      });
    }

    // Check seats
    if (slotData.availableSeats < persons) {
      return res.status(400).json({
        success: false,
        message: "Not enough seats available",
      });
    }

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      temple,
      slot,
      devoteeName,
      email,
      persons,
      totalAmount: slotData.price * persons,
    });

    // Reduce seats
    slotData.availableSeats -= persons;
    await slotData.save();

    // Populate booking
    const populatedBooking = await Booking.findById(booking._id)
      .populate("user")
      .populate("temple")
      .populate("slot");

    // Email alerts removed per customer request

    res.status(201).json({
      success: true,
      message: "Booking Successful",
      booking: populatedBooking,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      user: req.user.id,
    })
      .populate("temple")
      .populate("slot")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const getAllBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .populate("user")
      .populate("temple")
      .populate("slot")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      {
        bookingStatus: req.body.bookingStatus,
      },
      {
        new: true,
      }
    )
      .populate("user")
      .populate("temple")
      .populate("slot");

    res.status(200).json({
      success: true,
      message: "Booking Updated Successfully",
      booking,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const deleteBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    const slot = await Slot.findById(booking.slot);

    if (slot) {
      slot.availableSeats += booking.persons;
      await slot.save();
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Booking Deleted Successfully",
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
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};