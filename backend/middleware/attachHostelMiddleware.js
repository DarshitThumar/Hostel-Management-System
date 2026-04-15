const AppError = require("../utils/AppError");

function attachHostelMiddleware(req, res, next) {
  if (!req.user?.hostelId) {
    return next(new AppError("Hostel context missing from token", 401));
  }

  req.hostelId = req.user.hostelId;
  req.adminId = req.user.adminId;
  return next();
}

module.exports = attachHostelMiddleware;

