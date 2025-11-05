import mongoose from "mongoose";

const timeEntrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: String, required: true }, // yyyy-mm-dd
  clock_in: { type: Date },
  clock_out: { type: Date },
  break_minutes: { type: Number, default: 0 },
  approved: { type: Boolean, default: false },
},{ timestamps: true });

export default mongoose.model("TimeEntry", timeEntrySchema);
