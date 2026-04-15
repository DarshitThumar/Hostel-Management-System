const Room = require("../models/Room");
const Student = require("../models/Student");
const AppError = require("../utils/AppError");
const mongoose = require("mongoose");

function normalizeDuplicateRoomError(err) {
  if (err && err.code === 11000) {
    return new AppError("Room number already exists in this hostel", 409);
  }
  return err;
}

async function createRoom(req, res, next) {
  try {
    const hostelId = req.hostelId;

    const room = await Room.create({
      roomNumber: req.body.roomNumber,
      capacity: req.body.capacity,
      hostel: hostelId,
    });

    return res.status(201).json({ success: true, data: { room } });
  } catch (err) {
    return next(normalizeDuplicateRoomError(err));
  }
}

async function listRooms(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const hostelObjectId = mongoose.Types.ObjectId.isValid(hostelId)
      ? new mongoose.Types.ObjectId(hostelId)
      : hostelId;

    const page = req.query.page ? Number(req.query.page) : 1;
    const limit = req.query.limit ? Number(req.query.limit) : 10;
    const skip = (page - 1) * limit;

    const pipeline = [
      { $match: { hostel: hostelObjectId } },
      ...(req.query.search
        ? [
            {
              $match: {
                roomNumber: { $regex: String(req.query.search), $options: "i" },
              },
            },
          ]
        : []),
      {
        $addFields: {
          occupiedSeats: { $size: { $ifNull: ["$occupants", []] } },
          availableSeats: {
            $max: [
              0,
              { $subtract: ["$capacity", { $size: { $ifNull: ["$occupants", []] } }] },
            ],
          },
          isFull: {
            $gte: [
              { $size: { $ifNull: ["$occupants", []] } },
              "$capacity",
            ],
          },
        },
      },
      ...(req.query.available !== undefined
        ? [
            {
              $match:
                req.query.available === "true"
                  ? { availableSeats: { $gt: 0 } }
                  : { availableSeats: 0 },
            },
          ]
        : []),
      { $sort: { createdAt: -1 } },
      {
        $facet: {
          results: [{ $skip: skip }, { $limit: limit }],
          meta: [{ $count: "total" }],
        },
      },
      {
        $addFields: {
          total: { $ifNull: [{ $arrayElemAt: ["$meta.total", 0] }, 0] },
        },
      },
    ];

    const [agg] = await Room.aggregate(pipeline);
    const rooms = agg?.results || [];
    const totalRooms = agg?.total || 0;

    return res.json({
      success: true,
      data: {
        rooms,
        pagination: {
          page,
          limit,
          total: totalRooms,
          totalPages: Math.max(1, Math.ceil(totalRooms / limit)),
        },
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getRoomAvailability(req, res, next) {
  try {
    const hostelId = req.hostelId;

    const rooms = await Room.find({ hostel: hostelId }).select("capacity occupants");
    let availableRooms = 0;
    let occupiedRooms = 0;

    for (const r of rooms) {
      const occupiedSeats = r.occupants?.length || 0;
      const isFull = occupiedSeats >= r.capacity;
      if (isFull) occupiedRooms += 1;
      else availableRooms += 1;
    }

    return res.json({
      success: true,
      data: { availableRooms, occupiedRooms, totalRooms: rooms.length },
    });
  } catch (err) {
    return next(err);
  }
}

async function deleteRoom(req, res, next) {
  const { id } = req.params;
  const hostelId = req.hostelId;

  try {
    const room = await Room.findOneAndDelete({ _id: id, hostel: hostelId });
    if (!room) return next(new AppError("Room not found", 404));

    // Unassign occupants from this room.
    if (room.occupants?.length) {
      await Student.updateMany(
        { _id: { $in: room.occupants }, hostel: hostelId },
        { $set: { assignedRoom: null } }
      );
    }

    return res.json({ success: true, message: "Room deleted" });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createRoom,
  listRooms,
  getRoomAvailability,
  deleteRoom,
};

