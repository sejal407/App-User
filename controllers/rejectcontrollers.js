// controllers/bookingController.js

const Booking = require("../models/reject");

// Create Booking
exports.createBooking = async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json({ success: true, data: newBooking });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};





