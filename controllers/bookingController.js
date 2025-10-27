import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  const { lodge, checkIn, checkOut, totalAmount } = req.body;
  const booking = await Booking.create({
    user: req.user._id,
    lodge,
    checkIn,
    checkOut,
    totalAmount
  });
  res.status(201).json(booking);
};

export const getUserBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate("lodge");
  res.json(bookings);
};

export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find().populate("user", "name email").populate("lodge");
  res.json(bookings);
};
