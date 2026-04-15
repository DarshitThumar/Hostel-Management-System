const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");

const Hostel = require("../models/Hostel");
const Admin = require("../models/Admin");

function signToken(adminId, hostelId) {
  const secret = process.env.JWT_SECRET || "dev_secret_not_safe_for_prod";

  if (!process.env.JWT_SECRET) {
    // eslint-disable-next-line no-console
    console.warn(
      "WARNING: JWT_SECRET is not set. Using fallback development secret."
    );
  }

  return jwt.sign(
    { adminId, hostelId },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

async function register(req, res, next) {
  try {
    const { username, password, hostelName, hostelLocation } = req.body;

    const existing = await Admin.findOne({ username }).lean();
    if (existing) {
      return next(new AppError("Username already exists", 409));
    }

    const hostel = await Hostel.create({ name: hostelName, location: hostelLocation });

    try {
      const admin = await Admin.create({
        username,
        password: await Admin.hashPassword(password),
        hostel: hostel._id,
      });

      await Hostel.updateOne({ _id: hostel._id }, { $set: { admin: admin._id } });

      const token = signToken(admin._id.toString(), hostel._id.toString());

    return res.status(201).json({
      success: true,
      token,
      admin: { id: admin._id, username: admin.username },
      hostel,
      hostelId: hostel._id.toString(),
    });
    } catch (err) {
      // If admin creation fails after hostel creation, avoid leaving orphan hostels.
      await Hostel.deleteOne({ _id: hostel._id }).catch(() => {});
      throw err;
    }
  } catch (err) {
    return next(err);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({ username }).select("+password");
    if (!admin) {
      return next(new AppError("Invalid credentials", 401));
    }

    const matches = await admin.comparePassword(password);
    if (!matches) {
      return next(new AppError("Invalid credentials", 401));
    }

    const hostelId = admin.hostel.toString();
    const hostel = await Hostel.findById(hostelId).lean();
    const token = signToken(admin._id.toString(), hostelId);

    return res.json({
      success: true,
      token,
      admin: { id: admin._id, username: admin.username },
      hostel: hostel ? { id: hostel._id.toString(), name: hostel.name, location: hostel.location } : null,
      hostelId,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { register, login };

