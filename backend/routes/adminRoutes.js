const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachHostelMiddleware = require("../middleware/attachHostelMiddleware");
const validateRequest = require("../middleware/validateRequest");
const adminController = require("../controllers/adminController");
const { changePasswordValidator } = require("../validators/authValidators");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin settings
 */

/**
 * @swagger
 * /api/admin/change-password:
 *   post:
 *     tags: [Admin]
 *     summary: Change current admin password
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [currentPassword, newPassword]
 *             properties:
 *               currentPassword: { type: string }
 *               newPassword: { type: string }
 *     responses:
 *       200:
 *         description: Password updated
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/change-password",
  authMiddleware,
  attachHostelMiddleware,
  changePasswordValidator,
  validateRequest,
  adminController.changePassword
);

module.exports = router;

