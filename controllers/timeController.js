import TimeEntry from "../models/TimeEntry.js";

export async function clockIn(req,res){
  const date = new Date().toISOString().slice(0,10);
  const now = new Date();
  const entry = await TimeEntry.create({ user: req.user.id, date, clock_in: now });
  res.json({ ok:true, id: entry._id, date, clock_in: now });
}

export async function clockOut(req,res){
  const now = new Date();
  const entry = await TimeEntry.findOne({ user: req.user.id, clock_out: { $exists: false } }).sort({ _id: -1 });
  if(!entry) return res.status(400).json({ error: "No active shift" });
  entry.clock_out = now;
  await entry.save();
  res.json({ ok:true, clock_out: now });
}

export async function listTime(req,res){
  const { user } = req;
  if(user.role === "employee"){
    const rows = await TimeEntry.find({ user: user.id }).sort({ date: -1 });
    return res.json(rows);
  }else{
    const user_id = req.query.user_id;
    const q = user_id ? { user: user_id } : {};
    const rows = await TimeEntry.find(q).sort({ date: -1 });
    return res.json(rows);
  }
}

export async function approveTime(req,res){
  const { id } = req.params;
  await TimeEntry.findByIdAndUpdate(id, { approved: true });
  res.json({ ok:true });
}
