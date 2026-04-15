const express = require("express");
const authController = require("../controllers/authController");
const { registerAdminValidator, loginValidator } = require("../validators/authValidators");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Admin authentication
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register admin and create a new hostel
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password, hostelName, hostelLocation]
 *             properties:
 *               username: { type: string }
 *               password: { type: string }
 *               hostelName: { type: string }
 *               hostelLocation: { type: string }
 *     responses:
 *       201:
 *         description: Admin registered and hostel created
 *       409:
 *         description: Username already exists
 */
router.post("/register", registerAdminValidator, validateRequest, authController.register);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login admin and receive JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username: { type: string }
 *               password: { type: string }
 *     responses:
 *       200:
 *         description: Logged in successfully
 *       401:
 *         description: Invalid credentials
 */
router.post("/login", loginValidator, validateRequest, authController.login);

module.exports = router;

