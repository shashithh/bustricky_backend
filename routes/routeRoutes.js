import express from "express";
import { 
  getAllRoutes, 
  getRouteById, 
  createRoute, 
  updateRoute, 
  deleteRoute 
} from "../controllers/routeController.js";

const router = express.Router();

// Get all routes
router.get("/", getAllRoutes);

// Get a single route by routeId
router.get("/:routeId", getRouteById);

// Create a new route
router.post("/", createRoute);

// Update a route by routeId
router.put("/:routeId", updateRoute);

// Delete a route by routeId
router.delete("/:routeId", deleteRoute);

export default router;
