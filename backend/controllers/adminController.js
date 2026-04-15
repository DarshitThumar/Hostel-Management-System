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

module.exports = { changePassword };

