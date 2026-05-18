const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachHostelMiddleware = require("../middleware/attachHostelMiddleware");
const validateRequest = require("../middleware/validateRequest");
const { assignRoomValidator } = require("../validators/assignmentValidators");
const { assignRoomToStudent } = require("../controllers/assignmentController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assign room to student (capacity-safe, hostel-scoped)
 */

router.use(authMiddleware.requireAdmin, attachHostelMiddleware);

/**
 * @swagger
 * /api/assignments/assign:
 *   post:
 *     tags: [Assignments]
 *     summary: Assign a room to a student within the same hostel
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [studentId, roomId]
 *             properties:
 *               studentId: { type: string }
 *               roomId: { type: string }
 *     responses:
 *       200:
 *         description: Room assigned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     student: { type: object }
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Student or room not found
 *       409:
 *         description: Room is full
 */
router.post("/assign", assignRoomValidator, validateRequest, assignRoomToStudent);

module.exports = router;

