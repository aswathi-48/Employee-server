import User from "../models/User.js";
import TimeEntry from "../models/TimeEntry.js";
import LeaveRequest from "../models/LeaveRequest.js";

export async function summary(req,res){
  const [employees, time_entries, approved_entries, leave_requests] = await Promise.all([
    User.countDocuments({}),
    TimeEntry.countDocuments({}),
    TimeEntry.countDocuments({ approved: true }),
    LeaveRequest.countDocuments({}),
  ]);
  res.json({ employees, time_entries, approved_entries, leave_requests });
}
