// models/Booking.js

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
productName: { type: String, required: true },
details: { type: String },
qty: { type: Number, required: true },
price: { type: Number, required: true }
});


const bookingSchema = new mongoose.Schema({
bookingId: { type: String, required: true, unique: true },
customerName: { type: String, required: true },
address: { type: String, required: true },
serviceRequired: { type: String, required: true },
bookingDate: { type: Date, required: true },
photos: [{ type: String }],
productList: [productSchema],
total: { type: Number },
orderStatus: {
type: String,
enum: ['Pending', 'Accepted', 'Rejected'],
default: 'Pending'
}
});


module.exports = mongoose.model('Bookings', bookingSchema);