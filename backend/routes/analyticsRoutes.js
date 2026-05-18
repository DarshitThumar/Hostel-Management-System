const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachHostelMiddleware = require("../middleware/attachHostelMiddleware");
const analyticsController = require("../controllers/analyticsController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Real-time (polled) analytics, filtered by hostelId
 */

router.use(authMiddleware.requireAdmin, attachHostelMiddleware);

/**
 * @swagger
 * /api/analytics/fees:
 *   get:
 *     tags: [Analytics]
 *     summary: Fees analytics (Paid vs Pending) for current hostel
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Fees chart data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     labels:
 *                       type: array
 *                       items: { type: string }
 *                     values:
 *                       type: array
 *                       items: { type: integer }
 */
router.get("/fees", analyticsController.getFeesAnalytics);

/**
 * @swagger
 * /api/analytics/room-occupancy:
 *   get:
 *     tags: [Analytics]
 *     summary: Room occupancy analytics for current hostel
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Occupancy chart data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalRooms: { type: integer }
 *                     totalCapacity: { type: integer }
 *                     occupiedSeats: { type: integer }
 *                     occupancyPercent: { type: number }
 */
router.get("/room-occupancy", analyticsController.getRoomOccupancyAnalytics);

module.exports = router;

