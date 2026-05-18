const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");

const authRoutes = require("./routes/authRoutes");
const studentAuthRoutes = require("./routes/studentAuthRoutes");
const adminRoutes = require("./routes/adminRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const studentRoutes = require("./routes/studentRoutes");
const roomRoutes = require("./routes/roomRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const messMenuRoutes = require("./routes/messMenuRoutes");
const noticeRoutes = require("./routes/noticeRoutes");

const { swaggerSpec } = require("./config/swagger");
const { errorMiddleware, notFoundHandler } = require("./middleware/errorMiddleware");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(",") : true,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 500,
  })
);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);
app.use("/api/auth/student", studentAuthRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/students", studentRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/assignments", assignmentRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/mess-menu", messMenuRoutes);
app.use("/api/notices", noticeRoutes);

app.use(notFoundHandler);
app.use(errorMiddleware);

module.exports = app;

