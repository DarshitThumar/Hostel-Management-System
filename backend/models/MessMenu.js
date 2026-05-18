const mongoose = require("mongoose");

const messMenuSchema = new mongoose.Schema(
  {
    hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
    dayOfWeek: { 
      type: String, 
      required: true,
      enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    },
    breakfast: { type: String, default: "" },
    lunch: { type: String, default: "" },
    dinner: { type: String, default: "" },
    snacks: { type: String, default: "" },
  },
  { timestamps: true }
);

messMenuSchema.index({ hostel: 1, dayOfWeek: 1 }, { unique: true });

module.exports = mongoose.model("MessMenu", messMenuSchema);
