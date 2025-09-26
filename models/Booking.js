import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const BookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    default: () => uuidv4(), // 🔥 generates unique ID
  },
  // bus: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: "Bus",
  //   required: true,
  // },
  route: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Route",
    required: true,
  },
  passenger: {
    name: String,
    email: String,
    phone: String,
  },
  seats: [
    {
      name: String,
    },
  ],
  totalAmount: Number,
  paymentStatus: { type: String, default: "Pending" },
  date: { type: Date, required: true },
  bookingDate: { type: Date, default: Date.now },
});

export default mongoose.model("Booking", BookingSchema);
