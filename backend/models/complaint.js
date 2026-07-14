const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  employee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  manager: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  status: {
    type: String,
    enum: [
      "Pending",
      "In Progress",
      "Completed",
      "On Hold",
      // Legacy values kept for backward compatibility
      "Resolved",
      "Rejected"
    ],
    default: "Pending"
  },

  priority: {
    type: String,
    enum: ["Low", "Medium", "High", "Critical"],
    default: "Medium"
  },

  dueDate: {
    type: Date
  },

  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },

  // Renamed from managerReply — kept as alias for backward compat
  managerReply: {
    type: String
  },

  // Modern field name
  comments: {
    type: String
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Complaint", taskSchema);