const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const {
  raiseComplaint,
  getMyComplaints,
  updateProgress
} = require("../controllers/complaintController");

// Employee submits a task request
router.post(
  "/",
  auth,
  role("employee"),
  raiseComplaint,
);

// Employee fetches their own tasks
router.get(
  "/my",
  auth,
  role("employee"),
  getMyComplaints,
);

// Employee updates their task progress
router.put(
  "/progress/:id",
  auth,
  role("employee"),
  updateProgress,
);

module.exports = router;
