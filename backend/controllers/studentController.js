const Student = require("../models/Student");
const Room = require("../models/Room");
const AppError = require("../utils/AppError");

function normalizeDuplicateEmailError(err) {
  // Mongo error code for duplicate key
  if (err && err.code === 11000) {
    return new AppError("Email already exists in this hostel", 409);
  }
  return err;
}

async function createStudent(req, res, next) {
  try {
    const hostelId = req.hostelId;

    const payload = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      course: req.body.course,
      feesStatus: req.body.feesStatus || "Pending",
      feesAmount: req.body.feesAmount,
      feesFromDate: req.body.feesFromDate,
      feesToDate: req.body.feesToDate,
      hostel: hostelId,
      assignedRoom: null,
    };

    const student = await Student.create(payload);
    return res.status(201).json({ success: true, data: { student } });
  } catch (err) {
    return next(normalizeDuplicateEmailError(err));
  }
}

async function listStudents(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const skip = (page - 1) * limit;

    const filter = { hostel: hostelId };

    if (req.query.course) {
      filter.course = req.query.course;
    }

    if (req.query.feesStatus) {
      filter.feesStatus = req.query.feesStatus;
    }

    if (req.query.search) {
      const q = String(req.query.search);
      const regex = new RegExp(q, "i");
      filter.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { course: regex },
      ];
    }

    const [total, students] = await Promise.all([
      Student.countDocuments(filter),
      Student.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("assignedRoom", "roomNumber capacity"),
    ]);

    return res.json({
      success: true,
      data: {
        students,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function updateStudent(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const { id } = req.params;

    const allowedUpdates = ["name", "email", "phone", "course", "feesStatus", "feesAmount", "feesFromDate", "feesToDate"];
    const update = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) update[key] = req.body[key];
      // explicitly allow setting to null to clear them
      if (req.body[key] === null) update[key] = null;
    }

    if (Object.keys(update).length === 0) {
      return next(new AppError("No valid fields to update", 400));
    }

    const student = await Student.findOneAndUpdate(
      { _id: id, hostel: hostelId },
      { $set: update },
      { new: true, runValidators: true }
    );

    if (!student) {
      return next(new AppError("Student not found", 404));
    }

    return res.json({ success: true, data: { student } });
  } catch (err) {
    return next(normalizeDuplicateEmailError(err));
  }
}

async function deleteStudent(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const { id } = req.params;

    const student = await Student.findOneAndDelete({ _id: id, hostel: hostelId });

    if (!student) {
      return next(new AppError("Student not found", 404));
    }

    // If the student was assigned to a room, remove them from occupants list.
    if (student.assignedRoom) {
      await Room.updateOne(
        { _id: student.assignedRoom, hostel: hostelId },
        { $pull: { occupants: student._id } }
      );
    }

    return res.json({ success: true, message: "Student deleted" });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createStudent,
  listStudents,
  updateStudent,
  deleteStudent,
};

