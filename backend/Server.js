require("dotenv").config();   // ⭐ ADD THIS LINE AT VERY TOP

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running ✅");
});

// Dashboard stats endpoint
app.get("/dashboard", (req, res) => {
  res.json({
    total: 1200,
    matched: 900,
    unmatched: 200,
    duplicate: 100,
    accuracy: ((900 / 1200) * 100).toFixed(2)
  });
});

// Upload routes
app.use("/api", require("./routes/uploadRoutes"));

// Audit logs endpoint
const AuditLog = require("./models/AuditLog");
app.get("/api/audit-logs", async (req, res) => {
  try {
    const logs = await AuditLog.find()
      .sort({ timestamp: -1 })
      .limit(20);

    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});

// ⭐ IMPORTANT FOR RENDER DEPLOYMENT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
