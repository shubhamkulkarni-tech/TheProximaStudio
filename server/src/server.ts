
import dotenv from "dotenv";
dotenv.config();

import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import googleAuthRoutes from "./routes/googleAuthRoutes";
import contactRoutes from "./routes/contactRoutes";

const app = express();

const PORT = Number(process.env.PORT) || 5000;

// Allow one or multiple frontend origins.
const allowedOrigins = (
  process.env.CLIENT_URL || "http://localhost:3000"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Trust one reverse proxy only when explicitly configured.
// Enable this only when your hosting setup uses exactly one trusted proxy.
const TRUST_PROXY = process.env.TRUST_PROXY === "true";

if (TRUST_PROXY) {
  app.set("trust proxy", 1);
}

// Disable Express fingerprinting.
app.disable("x-powered-by");

// Security headers.
app.use(helmet());

// CORS configuration.
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header (e.g. server-to-server).
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Request body limits.
app.use(express.json({ limit: "10kb" }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "10kb",
  })
);

// Global API rate limiting.
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// Health check.
app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "The Proxima Studio API is running.",
    timestamp: new Date().toISOString(),
  });
});

// Google OAuth routes.
app.use("/api/auth/google", googleAuthRoutes);

// Contact API routes.
app.use("/api/v1/contact", contactRoutes);

// Handle unknown routes.
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "The requested API endpoint was not found.",
  });
});

// Centralized error handler.
const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next
) => {
  console.error("[API] Error:", error);

  const status =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof error.status === "number"
      ? error.status
      : 500;

  if (status === 413) {
    res.status(413).json({
      success: false,
      message: "Request body is too large.",
    });
    return;
  }

  if (status === 400) {
    res.status(400).json({
      success: false,
      message: "Invalid request data.",
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred.",
  });
};

app.use(errorHandler);

// Start server.
app.listen(PORT, () => {
  console.log("-----------------------------------");
  console.log(" THE PROXIMA STUDIO API");
  console.log("-----------------------------------");
  console.log(` Server running: http://localhost:${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(` CORS origins: ${allowedOrigins.join(", ")}`);
  console.log(` Trust proxy: ${TRUST_PROXY}`);
  console.log("-----------------------------------");
});
