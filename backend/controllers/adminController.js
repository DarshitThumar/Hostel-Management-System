const AppError = require("../utils/AppError");
const Admin = require("../models/Admin");

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    const { adminId, hostelId } = req;

    const admin = await Admin.findOne({ _id: adminId, hostel: hostelId }).select(
      "+password"
    );
    if (!admin) {
      return next(new AppError("Admin not found", 404));
    }

    const matches = await admin.comparePassword(currentPassword);
    if (!matches) {
      return next(new AppError("Current password is incorrect", 400));
    }

    admin.password = await Admin.hashPassword(newPassword);
    await admin.save();

    return res.json({ success: true, message: "Password updated" });
  } catch (err) {
    return next(err);
  }
}

async function getSettings(req, res, next) {
  try {
    const { hostelId } = req;
    const Hostel = require("../models/Hostel");
    const hostel = await Hostel.findById(hostelId);
    if (!hostel) return next(new AppError("Hostel not found", 404));

    return res.json({ success: true, data: { monthlyFee: hostel.monthlyFee } });
  } catch (err) {
    return next(err);
  }
}

async function updateSettings(req, res, next) {
  try {
    const { hostelId } = req;
    const { monthlyFee } = req.body;
    
    if (monthlyFee !== undefined && monthlyFee < 0) {
      return next(new AppError("Monthly fee cannot be negative", 400));
    }

    const Hostel = require("../models/Hostel");
    const hostel = await Hostel.findByIdAndUpdate(
      hostelId,
      { $set: { monthlyFee: Number(monthlyFee) || 0 } },
      { new: true }
    );

    if (!hostel) return next(new AppError("Hostel not found", 404));

    return res.json({ success: true, data: { monthlyFee: hostel.monthlyFee } });
  } catch (err) {
    return next(err);
  }
}

module.exports = { changePassword, getSettings, updateSettings };

