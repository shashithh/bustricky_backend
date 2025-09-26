// backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// ===== Load env variables =====
dotenv.config();

// ===== Import Routes =====
import routeRoutes from "./routes/routeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import busRoutes from "./routes/busRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js"; // Booking CRUD
import locationRoutes from "./routes/busLocationRoutes.js";

const app = express();

// ===== Middleware =====
app.use(cors({ origin: "*" })); // Allow all origins (you can restrict later)
app.use(express.json());

// ===== MongoDB Connection =====
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "BusTricky";

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    dbName: DB_NAME,
  })
  .then(() =>
    console.log(`✅ MongoDB connected → DB: ${DB_NAME} @ ${MONGO_URI}`)
  )
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // Stop app if DB fails
  });

// ===== API Routes =====
app.use("/api/routes", routeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/booking", bookingRoutes); // Booking CRUD
app.use("/api/location", locationRoutes);


// ===== Health Check =====
app.get("/", (req, res) => {
  res.json({
    message: "🚍 BusTricky Backend Running!",
    uptime: process.uptime(),
    db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).json({ message: "❌ API endpoint not found" });
});

// ===== Global Error Handler =====
app.use((err, req, res, next) => {
  console.error("🔥 Global Error:", err.stack);
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message,
  });
});

// ===== Start Server =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚍 Backend running at: http://localhost:${PORT}`)
);
