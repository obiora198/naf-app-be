import express from "express";
import {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser,
  getAllLodges,
  getLodgeById,
  updateLodgeById,
  deleteLodgeById,
  getAllBookings,
} from "../controllers/adminController.js";

const router = express.Router();

// Users
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id/role", updateUserRole);
router.delete("/users/:id", deleteUser);

// Lodges
router.get("/lodges", getAllLodges);
router.get("/lodges/:id", getLodgeById); // ✅ added
router.put("/lodges/:id", updateLodgeById); // ✅ added
router.delete("/lodges/:id", deleteLodgeById); // ✅ added

// Bookings
router.get("/bookings", getAllBookings);

export default router;
