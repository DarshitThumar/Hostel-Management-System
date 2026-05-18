const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachHostelMiddleware = require("../middleware/attachHostelMiddleware");
const validateRequest = require("../middleware/validateRequest");
const {
  createRoomValidator,
  listRoomsValidator,
  roomIdParamValidator,
} = require("../validators/roomValidators");
const roomController = require("../controllers/roomController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management (hostel-scoped)
 */

router.use(authMiddleware.requireAdmin, attachHostelMiddleware);

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     tags: [Rooms]
 *     summary: Add a room to current hostel
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [roomNumber, capacity]
 *             properties:
 *               roomNumber: { type: string }
 *               capacity: { type: integer, minimum: 1 }
 *     responses:
 *       201:
 *         description: Room created
 *       409:
 *         description: Room number already exists in this hostel
 */
router.post(
  "/",
  createRoomValidator,
  validateRequest,
  roomController.createRoom
);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     tags: [Rooms]
 *     summary: List rooms with derived availability fields
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: available
 *         schema: { type: string, enum: [true, false] }
 *     responses:
 *       200:
 *         description: Rooms list
 */
router.get(
  "/",
  listRoomsValidator,
  validateRequest,
  roomController.listRooms
);

/**
 * @swagger
 * /api/rooms/availability:
 *   get:
 *     tags: [Rooms]
 *     summary: Get available vs occupied room counts
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Room availability summary
 */
router.get("/availability", roomController.getRoomAvailability);

/**
 * @swagger
 * /api/rooms/{id}:
 *   delete:
 *     tags: [Rooms]
 *     summary: Delete a room and unassign its occupants
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Room deleted
 *       404:
 *         description: Room not found
 */
router.delete(
  "/:id",
  roomIdParamValidator,
  validateRequest,
  roomController.deleteRoom
);

module.exports = router;

