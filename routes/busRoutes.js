import express from "express";
import Bus from "../models/Bus.js";

const router = express.Router();

// Get all buses
router.get("/", async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Get bus by ID
router.get("/:busId", async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.busId);
    if (!bus) return res.status(404).json({ message: "Bus not found" });
    res.json(bus);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Optional: Create bus (for testing / seeding)
router.post("/", async (req, res) => {
  try {
    const bus = new Bus(req.body);
    await bus.save();
    res.status(201).json(bus);
  } catch (err) {
    res.status(400).json({ message: "Invalid data", error: err.message });
  }
});

export default router;
