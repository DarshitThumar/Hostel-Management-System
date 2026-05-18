const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) {
    return next(new AppError("Not authorized", 401));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { adminId, studentId, hostelId } = decoded || {};

    if (!hostelId) {
      return next(new AppError("Invalid token payload: missing hostel", 401));
    }

    if (!adminId && !studentId) {
      return next(new AppError("Invalid token payload: missing user identity", 401));
    }

    req.user = { 
      adminId, 
      studentId, 
      hostelId,
      role: adminId ? "admin" : "student"
    };
    return next();
  } catch (err) {
    return next(new AppError("Invalid or expired token", 401));
  }
}

// Export specific role guards
authMiddleware.requireAdmin = (req, res, next) => {
  authMiddleware(req, res, (err) => {
    if (err) return next(err);
    if (req.user.role !== "admin") {
      return next(new AppError("Admin access required", 403));
    }
    next();
  });
};

authMiddleware.requireStudent = (req, res, next) => {
  authMiddleware(req, res, (err) => {
    if (err) return next(err);
    if (req.user.role !== "student") {
      return next(new AppError("Student access required", 403));
    }
    next();
  });
};

module.exports = authMiddleware;

