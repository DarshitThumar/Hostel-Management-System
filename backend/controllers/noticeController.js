const Notice = require("../models/Notice");
const AppError = require("../utils/AppError");

async function getNotices(req, res, next) {
  try {
    const { hostelId } = req.user;
    const notices = await Notice.find({ hostel: hostelId }).sort({ createdAt: -1 });
    return res.json({ success: true, notices });
  } catch (err) {
    next(err);
  }
}

async function createNotice(req, res, next) {
  try {
    const { hostelId } = req.user;
    const { title, content } = req.body;

    const notice = await Notice.create({ hostel: hostelId, title, content });
    return res.status(201).json({ success: true, notice });
  } catch (err) {
    next(err);
  }
}

async function deleteNotice(req, res, next) {
  try {
    const { hostelId } = req.user;
    const { id } = req.params;

    const notice = await Notice.findOneAndDelete({ _id: id, hostel: hostelId });
    if (!notice) return next(new AppError("Notice not found", 404));

    return res.json({ success: true, notice });
  } catch (err) {
    next(err);
  }
}

module.exports = { getNotices, createNotice, deleteNotice };
