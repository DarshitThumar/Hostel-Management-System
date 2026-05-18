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
  authMiddleware.requireAdmin,
  attachHostelMiddleware,
  changePasswordValidator,
  validateRequest,
  adminController.changePassword
);

/**
 * @swagger
 * /api/admin/settings:
 *   get:
 *     tags: [Admin]
 *     summary: Get hostel settings
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Settings fetched successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/settings",
  authMiddleware.requireAdmin,
  attachHostelMiddleware,
  adminController.getSettings
);

/**
 * @swagger
 * /api/admin/settings:
 *   put:
 *     tags: [Admin]
 *     summary: Update hostel settings
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               monthlyFee: { type: number }
 *     responses:
 *       200:
 *         description: Settings updated successfully
 *       401:
 *         description: Unauthorized
 */
router.put(
  "/settings",
  authMiddleware.requireAdmin,
  attachHostelMiddleware,
  adminController.updateSettings
);

module.exports = router;

