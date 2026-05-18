const express = require("express");
const { getMessMenu, updateMessMenu } = require("../controllers/messMenuController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Both roles can view the menu, so we use the base authMiddleware
router.get("/", authMiddleware, getMessMenu);

// Only admin can update the menu
router.put("/", authMiddleware.requireAdmin, updateMessMenu);

module.exports = router;
