const mongoose = require("mongoose");

const AuditLogSchema = new mongoose.Schema({
  action: String,
  user: String, // Name or ID of the user who performed the action
  role: String, // Role of the user (Admin, Analyst, Viewer)
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("AuditLog", AuditLogSchema);
