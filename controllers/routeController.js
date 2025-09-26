import Route from "../models/Route.js";
import Bus from "../models/Bus.js";

// Get all routes
export const getAllRoutes = async (req, res) => {
  try {
    const routes = await Route.find();
    res.status(200).json(routes);
  } catch (err) {
    console.error("Error fetching routes:", err);
    res.status(500).json({ message: "Server error while fetching routes" });
  }
};

// Get route by routeId with associated buses
export const getRouteById = async (req, res) => {
  try {
    const routeId = parseInt(req.params.routeId); // ensure numeric
    if (isNaN(routeId)) return res.status(400).json({ message: "Invalid routeId" });

    const route = await Route.findOne({ routeId });
    if (!route) return res.status(404).json({ message: "Route not found" });

    // Fetch buses running on this route
    const buses = await Bus.find({ routeId: route.routeId });

    res.status(200).json({ route, buses });
  } catch (err) {
    console.error("Error fetching route:", err);
    res.status(500).json({ message: "Server error while fetching route" });
  }
};

// Create new route
export const createRoute = async (req, res) => {
  try {
    const route = new Route(req.body);
    const savedRoute = await route.save();
    res.status(201).json(savedRoute);
  } catch (err) {
    console.error("Error creating route:", err);
    res.status(400).json({ message: "Error creating route", error: err.message });
  }
};

// Update route
export const updateRoute = async (req, res) => {
  try {
    const routeId = parseInt(req.params.routeId);
    if (isNaN(routeId)) return res.status(400).json({ message: "Invalid routeId" });

    const updatedRoute = await Route.findOneAndUpdate({ routeId }, req.body, { new: true });
    if (!updatedRoute) return res.status(404).json({ message: "Route not found" });

    res.status(200).json(updatedRoute);
  } catch (err) {
    console.error("Error updating route:", err);
    res.status(400).json({ message: "Error updating route", error: err.message });
  }
};

// Delete route
export const deleteRoute = async (req, res) => {
  try {
    const routeId = parseInt(req.params.routeId);
    if (isNaN(routeId)) return res.status(400).json({ message: "Invalid routeId" });

    const deletedRoute = await Route.findOneAndDelete({ routeId });
    if (!deletedRoute) return res.status(404).json({ message: "Route not found" });

    res.status(200).json({ message: "Route deleted successfully" });
  } catch (err) {
    console.error("Error deleting route:", err);
    res.status(500).json({ message: "Server error while deleting route" });
  }
};
