const mongoose = require("mongoose");

const hostelSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    admin: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
    monthlyFee: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Hostel", hostelSchema);

