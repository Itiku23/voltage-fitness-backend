const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: Date, required: true },
  projectType: { type: String, required: true },
  paymentStatus: { type: String, default: "pending" },
});

module.exports = mongoose.model("Booking", bookingSchema);
