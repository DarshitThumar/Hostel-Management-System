const Complaint = require("../models/Complaint");
const AppError = require("../utils/AppError");

// Admin gets all complaints for their hostel
async function getAdminComplaints(req, res, next) {
  try {
    const { hostelId } = req.user;
    const complaints = await Complaint.find({ hostel: hostelId })
      .populate({
        path: "student",
        select: "name assignedRoom",
        populate: { path: "assignedRoom", select: "roomNumber" }
      })
      .sort({ createdAt: -1 });
    
    return res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
}

// Admin updates complaint status
async function updateComplaintStatus(req, res, next) {
  try {
    const { hostelId } = req.user;
    const { id } = req.params;
    const { status } = req.body;

    const complaint = await Complaint.findOneAndUpdate(
      { _id: id, hostel: hostelId },
      { status },
      { new: true }
    );

    if (!complaint) return next(new AppError("Complaint not found", 404));
    return res.json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
}

// Student gets their own complaints
async function getStudentComplaints(req, res, next) {
  try {
    const { studentId } = req.user;
    const complaints = await Complaint.find({ student: studentId }).sort({ createdAt: -1 });
    return res.json({ success: true, complaints });
  } catch (err) {
    next(err);
  }
}

// Student creates a complaint
async function createComplaint(req, res, next) {
  try {
    const { studentId, hostelId } = req.user;
    const { title, description } = req.body;

    const complaint = await Complaint.create({
      student: studentId,
      hostel: hostelId,
      title,
      description
    });

    return res.status(201).json({ success: true, complaint });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAdminComplaints,
  updateComplaintStatus,
  getStudentComplaints,
  createComplaint
};
