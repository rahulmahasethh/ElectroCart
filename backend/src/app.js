import path from "node:path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { protect } from "./middleware/authMiddleware.js";
import { UPLOAD_ROOT } from "./config/paths.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import productRoutes from "./routes/productRoutes.js";

const app = express();
app.disable("x-powered-by");

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  next();
});

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" })
);
app.use(
  "/uploads/products",
  express.static(path.join(UPLOAD_ROOT, "products"), { maxAge: "7d" })
);

app.get("/", (req, res) => {
  res.json({
    name: "ElectroCart API",
    message: "ElectroCart backend server is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "electrocart-backend",
    message: "Server is healthy",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
