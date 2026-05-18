const mongoose = require("mongoose");

const feesStatusEnum = ["Paid", "Pending"];

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    course: { type: String, required: true, trim: true },
    feesStatus: { type: String, enum: feesStatusEnum, default: "Pending" },
    feesAmount: { type: Number },
    feesFromDate: { type: Date },
    feesToDate: { type: Date },
    assignedRoom: { type: mongoose.Schema.Types.ObjectId, ref: "Room", default: null },
    otp: { type: String, default: null },
    otpExpires: { type: Date, default: null },
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
  },
  { timestamps: true }
);

studentSchema.index({ email: 1, hostel: 1 }, { unique: true });

studentSchema.set("toJSON", {
  transform: (_, ret) => {
    delete ret.otp;
    return ret;
  },
});

module.exports = mongoose.model("Student", studentSchema);

