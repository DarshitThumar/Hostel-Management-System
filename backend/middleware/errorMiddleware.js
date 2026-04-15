const AppError = require("../utils/AppError");

function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
}

function errorMiddleware(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error("API Error:", err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}

module.exports = { errorMiddleware, notFoundHandler };

