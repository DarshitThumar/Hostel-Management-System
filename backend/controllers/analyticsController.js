const Student = require("../models/Student");
const Room = require("../models/Room");
const mongoose = require("mongoose");

async function getFeesAnalytics(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const [paidCount, pendingCount] = await Promise.all([
      Student.countDocuments({ hostel: hostelId, feesStatus: "Paid" }),
      Student.countDocuments({ hostel: hostelId, feesStatus: "Pending" }),
    ]);

    return res.json({
      success: true,
      data: {
        labels: ["Paid", "Pending"],
        values: [paidCount, pendingCount],
      },
    });
  } catch (err) {
    return next(err);
  }
}

async function getRoomOccupancyAnalytics(req, res, next) {
  try {
    const hostelId = req.hostelId;
    const hostelObjectId = mongoose.Types.ObjectId.isValid(hostelId)
      ? new mongoose.Types.ObjectId(hostelId)
      : hostelId;

    const [result] = await Room.aggregate([
      { $match: { hostel: hostelObjectId } },
      {
        $group: {
          _id: null,
          totalRooms: { $sum: 1 },
          totalCapacity: { $sum: "$capacity" },
          occupiedSeats: { $sum: { $size: "$occupants" } },
        },
      },
      {
        $project: {
          _id: 0,
          totalRooms: 1,
          totalCapacity: 1,
          occupiedSeats: 1,
          occupancyPercent: {
            $cond: [
              { $gt: ["$totalCapacity", 0] },
              { $multiply: [{ $divide: ["$occupiedSeats", "$totalCapacity"] }, 100] },
              0,
            ],
          },
        },
      },
    ]);

    const data =
      result || {
        totalRooms: 0,
        totalCapacity: 0,
        occupiedSeats: 0,
        occupancyPercent: 0,
      };

    return res.json({ success: true, data });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getFeesAnalytics,
  getRoomOccupancyAnalytics,
};

