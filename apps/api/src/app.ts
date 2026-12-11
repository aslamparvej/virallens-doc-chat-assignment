import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

// Check API Health
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ViralLens API is running",
        timestamp: new Date().toISOString(),
    });
});

export default app;