import express from "express";
import {
  getLodges,
  getLodge,
  createLodge,
  updateLodge,
  deleteLodge
} from "../controllers/lodgeController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(getLodges)
  .post(protect, adminOnly, createLodge);

router.route("/:id")
  .get(getLodge)
  .put(protect, adminOnly, updateLodge)
  .delete(protect, adminOnly, deleteLodge);

export default router;
