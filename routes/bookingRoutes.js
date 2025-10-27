import express from "express";
import { createBooking, getUserBookings, getAllBookings } from "../controllers/bookingController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .post(protect, createBooking)
  .get(protect, getUserBookings);

router.route("/all").get(protect, adminOnly, getAllBookings);

export default router;
