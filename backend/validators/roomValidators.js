const { body, param, query } = require("express-validator");
const mongoose = require("mongoose");

const roomIdParamValidator = [
  param("id").custom((value) => mongoose.Types.ObjectId.isValid(value)).withMessage("Invalid room id"),
];

const createRoomValidator = [
  body("roomNumber").isString().trim().isLength({ min: 1, max: 20 }).withMessage("Invalid roomNumber"),
  body("capacity").isInt({ min: 1, max: 1000 }).withMessage("Invalid capacity"),
];

const listRoomsValidator = [
  query("page").optional().isInt({ min: 1, max: 100000 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
  query("search").optional().isString().trim().isLength({ min: 1, max: 60 }),
  // available=true means at least 1 seat free; available=false means full
  query("available").optional().isIn(["true", "false"]),
];

module.exports = {
  roomIdParamValidator,
  createRoomValidator,
  listRoomsValidator,
};

