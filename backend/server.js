import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import issueRoutes from "./routes/issueRoutes.js";

dotenv.config();
console.log("KEY EXISTS:", !!process.env.GEMINI_API_KEY);

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGIN || "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }),
);
app.use(express.json({ limit: "10mb" }));

// ── Health Check ──────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.status(200).json({ message: "Backend Running" });
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/issues", issueRoutes);

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error("[GlobalError]", err.message);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || "Internal server error",
  });
});

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  CivicAI backend running on http://localhost:${PORT}`);
});
