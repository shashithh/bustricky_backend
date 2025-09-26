// models/Admin.js
import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
      // In production, you should hash the password with bcrypt
    }
  },
  {
    timestamps: true // Automatically adds createdAt and updatedAt
  }
);

export default mongoose.model("Admin", adminSchema);
