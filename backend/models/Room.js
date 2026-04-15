const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomNumber: { type: String, required: true, trim: true },
    capacity: { type: Number, required: true, min: 1 },
    occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
  },
  { timestamps: true }
);

roomSchema.index({ roomNumber: 1, hostel: 1 }, { unique: true });

roomSchema.set("toJSON", {
  transform: (_, ret) => ret,
});

module.exports = mongoose.model("Room", roomSchema);

