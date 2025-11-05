import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  shift_date: { type: String, required: true },
  shift: { type: String, required: true } // Morning / Afternoon / Night
},{ timestamps: true });

export default mongoose.model("Schedule", scheduleSchema);
