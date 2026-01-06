// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(cors()); // enable CORS (you can configure origin in production)
app.use(express.json()); // parse JSON bodies

// --- ROUTES (placeholder - we'll create these files shortly) ---
app.use("/api/users", require("./routes/userRoutes")); // user auth routes
app.use("/api/tickets", require("./routes/ticketRoutes")); // ticket CRUD routes
 
app.use("/api/ai", require("./routes/aiRoutes"));


// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Global error handler (simple)
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
