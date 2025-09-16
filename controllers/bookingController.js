const Booking = require("../models/bookingModel");

//  Get all bookings
const getBookings = async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
};



//  Create booking
const createBooking = async (req, res) => {
  try {
    const newBooking = new Booking(req.body);
    await newBooking.save();
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};




module.exports = {
  getBookings,

  createBooking,
 
};
