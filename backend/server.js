import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import pool from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import weightRoutes from "./src/routes/weightRoutes.js";
import goalRoutes from "./src/routes/goalRoutes.js";
import wellnessRoutes from "./src/routes/wellnessRoutes.js";
import userRecordRoutes from "./src/routes/userRecordRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);
app.use("/uploads", express.static(UPLOAD_ROOT, { maxAge: "7d" }));

app.get("/", (req, res) => {
  res.send("Swasthya backend says hello");
});

app.get("/api/health", async (req, res) => {
  const result = await pool.query("SELECT NOW() AS now");
  res.json({
    status: "ok",
    message: "Server is healthy",
    database: "connected",
    timestamp: result.rows[0].now,
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "Swasthya: BMI and Weight Management System",
    version: "v1.1.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/weights", weightRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api", wellnessRoutes);
app.use("/api/user-records", userRecordRoutes);
app.use("/api/profile", profileRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server", error.message);
  }
}

start();
