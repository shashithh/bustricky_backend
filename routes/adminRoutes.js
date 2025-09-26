// routes/adminRoutes.js
import express from "express";
import {
  getAllAdmins,
  getAdminById,
  createAdmin,
  updateAdmin,
  deleteAdmin,
} from "../controllers/adminController.js";

const router = express.Router();

// Get all admins
router.get("/", getAllAdmins);

// Get a single admin by ID
router.get("/:id", getAdminById);

// Create a new admin
router.post("/", createAdmin);

// Update an existing admin
router.put("/:id", updateAdmin);

// Delete an admin
router.delete("/:id", deleteAdmin);

export default router;
