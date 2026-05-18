const express = require("express");
const { getNotices, createNotice, deleteNotice } = require("../controllers/noticeController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Both roles can view notices
router.get("/", authMiddleware, getNotices);

// Only admin can manage notices
router.post("/", authMiddleware.requireAdmin, createNotice);
router.delete("/:id", authMiddleware.requireAdmin, deleteNotice);

module.exports = router;
