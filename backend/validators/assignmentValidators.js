const { body } = require("express-validator");
const mongoose = require("mongoose");

const assignRoomValidator = [
  body("studentId")
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage("Invalid studentId"),
  body("roomId")
    .custom((value) => mongoose.Types.ObjectId.isValid(value))
    .withMessage("Invalid roomId"),
];

module.exports = { assignRoomValidator };

