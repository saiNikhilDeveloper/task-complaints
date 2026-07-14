const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  assignManager,
  getEmployees,
  getManagers,
  getComplaints,
  addManager,
  addEmployee,
} = require("../controllers/adminController");

router.get(
  "/users",
  auth,
  role("admin"),
  getAllUsers,
);

router.put(
  "/assign/:id",
  auth,
  role("admin"),
  assignManager,
);

// Endpoints mapped to adminApi on the frontend
router.get(
  "/employees",
  auth,
  role("admin"),
  getEmployees,
);

router.get(
  "/managers",
  auth,
  role("admin"),
  getManagers,
);

router.get(
  "/complaints",
  auth,
  role("admin"),
  getComplaints,
);

router.post(
  "/manager",
  auth,
  role("admin"),
  addManager,
);

router.post(
  "/employee",
  auth,
  role("admin"),
  addEmployee,
);

module.exports = router;
