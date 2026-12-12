import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { env } from "./config/env.js";
import chatRoutes from "./routes/chat.routes.js";
import authRoutes from "./routes/auth.routes.js";
import documentRoutes from "./routes/document.routes.js";
import conversationRoutes from "./routes/conversation.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";


const app = express();

app.use(helmet());
// Handle CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Verify browser origins for state-changing requests.
app.use((req, res, next) => {
  const origin = req.get("origin");

  if (
    origin &&
    ["POST", "PUT", "PATCH", "DELETE"].includes(req.method) &&
    origin !== env.CLIENT_URL
  ) {
    res.status(403).json({
      success: false,
      message: "Invalid request origin",
    });
    return;
  }

  next();
});

// Check API Health
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ViralLens API is running",
        timestamp: new Date().toISOString(),
    });
});

// Handle Routes
app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/chat/conversations", conversationRoutes);

// Handle not found routes
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Error middleware
app.use(errorMiddleware);

export default app;