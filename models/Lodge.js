import mongoose from "mongoose";

const lodgeSchema = new mongoose.Schema({
  name: String,
  base: String, // e.g., "NAF Base Kaduna"
  description: String,
  pricePerNight: Number,
  images: [String],
  isAvailable: { type: Boolean, default: true },
});

export default mongoose.model("Lodge", lodgeSchema);
