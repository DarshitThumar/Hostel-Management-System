const { body, param, query } = require("express-validator");
const mongoose = require("mongoose");

const studentIdParamValidator = [
  param("id").custom((value) => mongoose.Types.ObjectId.isValid(value)).withMessage("Invalid student id"),
];

const createStudentValidator = [
  body("name").isString().trim().isLength({ min: 2, max: 80 }).withMessage("Invalid name"),
  body("email").isEmail().normalizeEmail(),
  body("phone")
    .isString()
    .trim()
    .isLength({ min: 6, max: 20 })
    .withMessage("Invalid phone"),
  body("course").isString().trim().isLength({ min: 2, max: 60 }).withMessage("Invalid course"),
  body("feesStatus").optional().isIn(["Paid", "Pending"]).withMessage("Invalid feesStatus"),
  body("feesAmount").optional({ nullable: true }).isNumeric(),
  body("feesFromDate").optional({ nullable: true }).isISO8601(),
  body("feesToDate").optional({ nullable: true }).isISO8601(),
];

const listStudentsValidator = [
  query("page").optional().isInt({ min: 1, max: 100000 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
  query("search").optional().isString().trim().isLength({ min: 1, max: 60 }),
  query("course").optional().isString().trim().isLength({ min: 1, max: 60 }),
  query("feesStatus").optional().isIn(["Paid", "Pending"]),
];

const updateStudentValidator = [
  ...studentIdParamValidator,
  body("name").optional().isString().trim().isLength({ min: 2, max: 80 }).withMessage("Invalid name"),
  body("email").optional().isEmail().normalizeEmail(),
  body("phone").optional().isString().trim().isLength({ min: 6, max: 20 }).withMessage("Invalid phone"),
  body("course").optional().isString().trim().isLength({ min: 2, max: 60 }).withMessage("Invalid course"),
  body("feesStatus").optional().isIn(["Paid", "Pending"]).withMessage("Invalid feesStatus"),
  body("feesAmount").optional({ nullable: true }).isNumeric(),
  body("feesFromDate").optional({ nullable: true }).isISO8601(),
  body("feesToDate").optional({ nullable: true }).isISO8601(),
];

module.exports = {
  studentIdParamValidator,
  createStudentValidator,
  listStudentsValidator,
  updateStudentValidator,
};

