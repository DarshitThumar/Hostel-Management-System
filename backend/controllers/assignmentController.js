const Student = require("../models/Student");
const Room = require("../models/Room");
const AppError = require("../utils/AppError");

async function assignRoomToStudent(req, res, next) {
  const hostelId = req.hostelId;
  const { studentId, roomId } = req.body;

  try {
    let responsePayload = null;
    const student = await Student.findOne({ _id: studentId, hostel: hostelId });
    if (!student) throw new AppError("Student not found", 404);

    if (student.assignedRoom && String(student.assignedRoom) === String(roomId)) {
      // Best-effort idempotency: ensure the room occupant list includes the student.
      await Room.updateOne(
        {
          _id: roomId,
          hostel: hostelId,
          $expr: {
            $or: [
              { $lt: [{ $size: "$occupants" }, "$capacity"] },
              { $in: [studentId, "$occupants"] },
            ],
          },
        },
        { $addToSet: { occupants: studentId } }
      );

      const finalStudent = await Student.findOne({ _id: studentId, hostel: hostelId }).populate(
        "assignedRoom",
        "roomNumber capacity"
      );
      responsePayload = { student: finalStudent };
    } else {
      const previousRoomId = student.assignedRoom ? String(student.assignedRoom) : null;

      // Capacity-safe atomic update (no transaction needed): only add occupant if room has free seats.
      // Also allow idempotency when the student is already present in occupants (inconsistent state).
      const updatedRoom = await Room.findOneAndUpdate(
        {
          _id: roomId,
          hostel: hostelId,
          $expr: {
            $or: [
              { $lt: [{ $size: "$occupants" }, "$capacity"] },
              { $in: [studentId, "$occupants"] },
            ],
          },
        },
        { $addToSet: { occupants: studentId } },
        { new: true }
      );

      if (!updatedRoom) {
        // Could be either "room not found" or "room is full". Check quickly for room existence.
        const roomExists = await Room.exists({ _id: roomId, hostel: hostelId });
        if (!roomExists) throw new AppError("Room not found", 404);
        throw new AppError("Room is full", 409);
      }

      // Update student assignedRoom.
      await Student.updateOne(
        { _id: studentId, hostel: hostelId },
        { $set: { assignedRoom: roomId } }
      );

      // Cleanup: remove student from any other rooms in the hostel.
      await Room.updateMany(
        { hostel: hostelId, occupants: studentId, _id: { $ne: roomId } },
        { $pull: { occupants: studentId } }
      );

      // Also cleanup previous room if present (defensive; might already be handled above).
      if (previousRoomId && previousRoomId !== String(roomId)) {
        await Room.updateOne(
          { _id: previousRoomId, hostel: hostelId },
          { $pull: { occupants: studentId } }
        ).catch(() => {});
      }

      const finalStudent = await Student.findOne({ _id: studentId, hostel: hostelId }).populate(
        "assignedRoom",
        "roomNumber capacity"
      );

      responsePayload = { student: finalStudent };
    }

    return res.json({ success: true, data: responsePayload });
  } catch (err) {
    return next(err);
  }
}

module.exports = { assignRoomToStudent };

