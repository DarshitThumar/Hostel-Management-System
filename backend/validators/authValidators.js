const { body } = require("express-validator");

const registerAdminValidator = [
  body("username").isString().trim().isLength({ min: 3, max: 30 }),
  body("password").isString().isLength({ min: 6, max: 128 }),
  body("hostelName").isString().trim().isLength({ min: 2, max: 80 }),
  body("hostelLocation").isString().trim().isLength({ min: 2, max: 120 }),
];

const loginValidator = [
  body("username").isString().trim().isLength({ min: 3, max: 30 }),
  body("password").isString().isLength({ min: 6, max: 128 }),
];

const changePasswordValidator = [
  body("currentPassword").isString().isLength({ min: 6, max: 128 }),
  body("newPassword").isString().isLength({ min: 6, max: 128 }),
];

module.exports = {
  registerAdminValidator,
  loginValidator,
  changePasswordValidator,
};

