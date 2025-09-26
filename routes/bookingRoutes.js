import express from "express";
import {
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
  getUserBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", createBooking);
router.get("/:id", getBookingById);
router.patch("/:id", updateBooking);
router.delete("/:id", deleteBooking);
router.get("/user/:userId", getUserBookings);

export default router;
