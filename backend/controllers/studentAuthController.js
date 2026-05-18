const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const Student = require("../models/Student");
const Hostel = require("../models/Hostel");

function signStudentToken(studentId, hostelId) {
  const secret = process.env.JWT_SECRET || "dev_secret_not_safe_for_prod";
  return jwt.sign(
    { studentId, hostelId },
    secret,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
}

const { sendEmail } = require("../utils/mailer");

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit OTP
}

async function sendOtp(req, res, next) {
  try {
    const { email } = req.body;
    if (!email) return next(new AppError("Email is required", 400));

    const student = await Student.findOne({ email });
    if (!student) {
      // Return 200 even if not found to prevent email enumeration, or 404 if preferred.
      // We will return 404 for clarity in this specific system.
      return next(new AppError("Student not found with this email", 404));
    }

    const otp = generateOTP();
    // 5 minutes expiry
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); 

    student.otp = otp;
    student.otpExpires = otpExpires;
    await student.save();

    await sendEmail({
      to: student.email,
      subject: "Your Student Portal Login OTP",
      text: `Your OTP for logging in is: ${otp}\nThis code will expire in 5 minutes.`
    });

    return res.json({ 
      success: true, 
      message: "OTP sent successfully",
      testOtp: otp // Included for easy local testing
    });
  } catch (err) {
    return next(err);
  }
}

async function studentLogin(req, res, next) {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return next(new AppError("Email and OTP are required", 400));
    }

    const student = await Student.findOne({ email }).populate("hostel");
    if (!student) {
      return next(new AppError("Invalid email or OTP", 401));
    }

    if (!student.otp || student.otp !== otp) {
      return next(new AppError("Invalid email or OTP", 401));
    }

    if (!student.otpExpires || new Date() > student.otpExpires) {
      return next(new AppError("OTP has expired", 401));
    }

    // Clear OTP after successful login
    student.otp = null;
    student.otpExpires = null;
    await student.save();

    const hostelId = student.hostel._id.toString();
    const token = signStudentToken(student._id.toString(), hostelId);

    return res.json({
      success: true,
      token,
      student: { id: student._id, name: student.name, email: student.email, course: student.course },
      hostel: { id: hostelId, name: student.hostel.name },
    });
  } catch (err) {
    return next(err);
  }
}

async function getMe(req, res, next) {
  try {
    const studentId = req.user.studentId;
    const student = await Student.findById(studentId).populate("assignedRoom").populate("hostel");
    if (!student) return next(new AppError("Student not found", 404));

    return res.json({
      success: true,
      student
    });
  } catch (err) {
    return next(err);
  }
}

async function payFee(req, res, next) {
  try {
    const studentId = req.user.studentId;
    const { monthsToPay } = req.body;
    
    if (!monthsToPay || monthsToPay < 1 || !Number.isInteger(Number(monthsToPay))) {
      return next(new AppError("Invalid number of months", 400));
    }

    const student = await Student.findById(studentId).populate("hostel");
    if (!student) return next(new AppError("Student not found", 404));

    const hostel = student.hostel;
    if (!hostel) return next(new AppError("Hostel not found", 404));

    const monthlyFee = hostel.monthlyFee || 0;
    const amount = monthsToPay * monthlyFee;

    const currentDate = new Date();
    let startMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1); // 1st day of current month

    if (student.feesToDate && new Date(student.feesToDate) >= startMonthDate) {
      startMonthDate = new Date(student.feesToDate);
      startMonthDate.setDate(startMonthDate.getDate() + 1); // next day
    }

    // Force to 1st of the month just in case previous data was not aligned to end of month
    startMonthDate.setDate(1);

    // Calculate end date based on start date + months
    const endMonthDate = new Date(startMonthDate.getFullYear(), startMonthDate.getMonth() + Number(monthsToPay), 0); 

    student.feesStatus = "Paid";
    student.feesAmount = (student.feesAmount || 0) + amount;
    
    if (!student.feesFromDate) {
      student.feesFromDate = startMonthDate;
    }
    
    student.feesToDate = endMonthDate;

    await student.save();

    return res.json({
      success: true,
      message: "Payment successful",
      student
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = { sendOtp, studentLogin, getMe, payFee };
