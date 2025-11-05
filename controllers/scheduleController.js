

import Schedule from "../models/Schedule.js";

function mapRow(r) {
  return {
    id: r._id,
    user: String(r.user?._id),
    name: r.user?.name,
    employee_code: r.user?.employee_code,
    shift_date: r.shift_date,
    shift: r.shift,
    // if you have times in your schema, include:
    start_time: r.start_time,
    end_time: r.end_time,
  };
}

export async function listSchedules(req, res) {
  const rows = await Schedule.find({})
    .populate("user")
    .sort({ shift_date: -1 });
  res.json(rows.map(mapRow));
}

export async function addSchedule(req, res) {
  const { user_id, shift_date, shift, start_time = "", end_time = "" } = req.body;
  if (!user_id || !shift_date || !shift) {
    return res.status(400).json({ error: "user_id, shift_date, shift are required" });
  }
  const created = await Schedule.create({ user: user_id, shift_date, shift, start_time, end_time });

  // Re-load with populated user so we can send name + employee_code back
  const populated = await Schedule.findById(created._id).populate("user", "name employee_code");
  return res.json({ ok: true, schedule: mapRow(populated) });
}
