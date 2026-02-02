import express, { Express } from "express";
import ticketRoutes from "./api/v1/routes/ticketRoutes";

// Initialize Express application
const app: Express = express();
app.use(express.json());
/**
 * Middleware
 */
app.use(express.json());

/**
 * Routes
 */
app.use("/api/v1/tickets", ticketRoutes);

/**
 * Health check (optional but recommended)
 */
app.get("/api/v1/health", (req, res) => {
  res.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

export default app;