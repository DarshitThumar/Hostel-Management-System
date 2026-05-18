const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachHostelMiddleware = require("../middleware/attachHostelMiddleware");
const validateRequest = require("../middleware/validateRequest");
const {
  createStudentValidator,
  listStudentsValidator,
  updateStudentValidator,
  studentIdParamValidator,
} = require("../validators/studentValidators");
const studentController = require("../controllers/studentController");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student CRUD (hostel-scoped)
 */

router.use(authMiddleware.requireAdmin, attachHostelMiddleware);

/**
 * @swagger
 * /api/students:
 *   post:
 *     tags: [Students]
 *     summary: Add a student to current hostel
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, phone, course]
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               phone: { type: string }
 *               course: { type: string }
 *               feesStatus: { type: string, enum: [Paid, Pending] }
 *     responses:
 *       201:
 *         description: Student created
 *       409:
 *         description: Email already exists in this hostel
 */
router.post(
  "/",
  createStudentValidator,
  validateRequest,
  studentController.createStudent
);

/**
 * @swagger
 * /api/students:
 *   get:
 *     tags: [Students]
 *     summary: List students in current hostel with pagination/search/filter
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
 *         name: course
 *         schema: { type: string }
 *       - in: query
 *         name: feesStatus
 *         schema: { type: string, enum: [Paid, Pending] }
 *     responses:
 *       200:
 *         description: Students list
 */
router.get(
  "/",
  listStudentsValidator,
  validateRequest,
  studentController.listStudents
);

/**
 * @swagger
 * /api/students/{id}:
 *   patch:
 *     tags: [Students]
 *     summary: Update student fields (hostel-scoped)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string }
 *               phone: { type: string }
 *               course: { type: string }
 *               feesStatus: { type: string, enum: [Paid, Pending] }
 *     responses:
 *       200:
 *         description: Student updated
 *       404:
 *         description: Student not found
 */
router.patch(
  "/:id",
  updateStudentValidator,
  validateRequest,
  studentController.updateStudent
);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     tags: [Students]
 *     summary: Delete a student (also unassigns from any room)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Student deleted
 *       404:
 *         description: Student not found
 */
router.delete(
  "/:id",
  studentIdParamValidator,
  validateRequest,
  studentController.deleteStudent
);

module.exports = router;

