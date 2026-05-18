const MessMenu = require("../models/MessMenu");
const AppError = require("../utils/AppError");

async function getMessMenu(req, res, next) {
  try {
    const { hostelId } = req.user;
    const menu = await MessMenu.find({ hostel: hostelId });
    return res.json({ success: true, menu });
  } catch (err) {
    next(err);
  }
}

async function updateMessMenu(req, res, next) {
  try {
    const { hostelId } = req.user;
    const { dayOfWeek, breakfast, lunch, dinner, snacks } = req.body;

    const menu = await MessMenu.findOneAndUpdate(
      { hostel: hostelId, dayOfWeek },
      { breakfast, lunch, dinner, snacks },
      { new: true, upsert: true } // Create if doesn't exist
    );

    return res.json({ success: true, menu });
  } catch (err) {
    next(err);
  }
}

module.exports = { getMessMenu, updateMessMenu };
