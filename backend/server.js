import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, ".env") });

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initDb } from "./src/config/initDb.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { protect } from "./src/middleware/authMiddleware.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import authRoutes from "./src/routes/authRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import productRoutes from "./src/routes/productRoutes.js";

const app = express();
app.disable("x-powered-by");
const PORT = Number(process.env.PORT || 8000);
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

async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`ElectroCart server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(
      "Failed to start ElectroCart server:",
      error.message || error.code || error
    );
    process.exit(1);
  }
}

startServer();
