import User from "../models/User.js";
import TimeEntry from "../models/TimeEntry.js";

export async function runPayroll(req,res){
  const { from, to } = req.query;
  const users = await User.find({});
  const result = [];
  for(const u of users){
    const entries = await TimeEntry.find({ user: u._id, date: { $gte: from, $lte: to }, approved: true, clock_out: { $ne: null } });
    const hours = entries.reduce((sum,e)=>{
      const s = new Date(e.clock_in).getTime();
      const ed = new Date(e.clock_out).getTime();
      const hrs = Math.max(0, (ed - s)/3600000) - (e.break_minutes||0)/60;
      return sum + hrs;
    }, 0);
    result.push({ user_id: String(u._id), name: u.name, hours, hourly_rate: u.hourly_rate, gross_pay: hours * u.hourly_rate });
  }
  res.json(result);
}
