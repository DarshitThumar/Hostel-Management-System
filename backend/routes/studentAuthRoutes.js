const express = require("express");
const { studentLogin, getMe, sendOtp, payFee } = require("../controllers/studentAuthController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/send-otp", sendOtp);
router.post("/login", studentLogin);
router.get("/me", authMiddleware.requireStudent, getMe);
router.post("/pay-fee", authMiddleware.requireStudent, payFee);

module.exports = router;
