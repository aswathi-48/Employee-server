import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  type: { type: String, required: true },   // vacation, sick, etc.
  start_date: { type: String, required: true },
  end_date: { type: String, required: true },
  reason: { type: String },
  status: { type: String, enum: ["pending","approved","rejected"], default: "pending" }
},{ timestamps: true });

export default mongoose.model("LeaveRequest", leaveSchema);
