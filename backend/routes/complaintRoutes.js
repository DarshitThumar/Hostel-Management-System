const express = require("express");
const { getAdminComplaints, updateComplaintStatus, getStudentComplaints, createComplaint } = require("../controllers/complaintController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Admin routes
router.get("/admin", authMiddleware.requireAdmin, getAdminComplaints);
router.put("/admin/:id", authMiddleware.requireAdmin, updateComplaintStatus);

// Student routes
router.get("/student", authMiddleware.requireStudent, getStudentComplaints);
router.post("/student", authMiddleware.requireStudent, createComplaint);

module.exports = router;
