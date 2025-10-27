import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  lodge: { type: mongoose.Schema.Types.ObjectId, ref: "Lodge" },
  checkIn: Date,
  checkOut: Date,
  totalAmount: Number,
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
}, { timestamps: true });

export default mongoose.model("Booking", bookingSchema);
