const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },    
  details: { type: String },                
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
});

const bookingSchema = new mongoose.Schema(
  {
    bookingId: { type: String, required: true, unique: true }, 
    customer: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      phone: { type: String },
    },
    service: {
      required: { type: String, required: true }, 
      bookingDate: { type: Date, required: true },
      photos: [{ type: String }], 
    },
    products: [productSchema],
    totalAmount: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"], 
      default: "Pending" 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
