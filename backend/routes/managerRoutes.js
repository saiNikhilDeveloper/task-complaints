const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const {
  getComplaints,
  replyComplaint,
  createTask
} = require("../controllers/managerController");

// Get all tasks assigned to this manager
router.get(
  "/complaints",
  auth,
  role("manager"),
  getComplaints,
);

// Update task (status, reply, priority, progress, dueDate)
router.put(
  "/reply/:id",
  auth,
  role("manager"),
  replyComplaint,
);

// Create a new task and assign it to an employee
router.post(
  "/task",
  auth,
  role("manager"),
  createTask,
);

module.exports = router;
