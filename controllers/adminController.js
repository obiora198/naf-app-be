import User from "../models/User.js";
import Lodge from "../models/Lodge.js";
import Booking from "../models/Booking.js";

/**
 * @desc Get all users
 * @route GET /api/admin/users
 * @access Admin
 */
export const getAllUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

/**
 * @desc Get single user by ID
 * @route GET /api/admin/users/:id
 * @access Admin
 */
export const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

/**
 * @desc Update user role (e.g., promote to admin)
 * @route PUT /api/admin/users/:id/role
 * @access Admin
 */
export const updateUserRole = async (req, res) => {
  const { role } = req.body;
  const validRoles = ["guest", "admin", "superadmin"];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.role = role;
  await user.save();

  res.json({ message: `User role updated to ${role}`, user });
};

/**
 * @desc Delete a user
 * @route DELETE /api/admin/users/:id
 * @access Admin
 */
export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  await user.deleteOne();
  res.json({ message: "User deleted successfully" });
};

/**
 * @desc Get all lodges
 * @route GET /api/admin/lodges
 * @access Admin
 */
export const getAllLodges = async (req, res) => {
  const lodges = await Lodge.find();
  res.json(lodges);
};

/**
 * @desc Get all bookings
 * @route GET /api/admin/bookings
 * @access Admin
 */
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("user", "name email role")
    .populate("lodge", "name base");
  res.json(bookings);
};

/**
 * @desc Get single lodge by ID
 * @route GET /api/admin/lodges/:id
 * @access Admin
 */
export const getLodgeById = async (req, res) => {
  const lodge = await Lodge.findById(req.params.id);
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json(lodge);
};

/**
 * @desc Update lodge details
 * @route PUT /api/admin/lodges/:id
 * @access Admin
 */
export const updateLodgeById = async (req, res) => {
  const lodge = await Lodge.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json({ message: "Lodge updated successfully", lodge });
};

/**
 * @desc Delete lodge
 * @route DELETE /api/admin/lodges/:id
 * @access Admin
 */
export const deleteLodgeById = async (req, res) => {
  const lodge = await Lodge.findByIdAndDelete(req.params.id);
  if (!lodge) return res.status(404).json({ message: "Lodge not found" });
  res.json({ message: "Lodge deleted successfully" });
};
