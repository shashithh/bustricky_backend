import express from "express";
import * as busLocationController from "../controllers/busLocationController.js";

const router = express.Router();

// Route to get all bus locations
router.post("/", busLocationController.getAllBusLocations);

// Route to get a specific bus location by bus ID
// router.get("/:busId", busLocationController.getBusLocationByBusId);

export default router;