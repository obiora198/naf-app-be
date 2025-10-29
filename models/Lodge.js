import mongoose from "mongoose";

const lodgeSchema = new mongoose.Schema({
  name: String,
  base: String, // e.g., "NAF Base Kaduna"
  googleMapUrl: String, // just one field for link
  address: String,
  description: String,
  pricePerNight: Number,
  phone: String,
  images: [String],
  isAvailable: { type: Boolean, default: true },
});

export default mongoose.model("Lodge", lodgeSchema);
