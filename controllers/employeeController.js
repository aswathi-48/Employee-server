// import User from "../models/User.js";

// export async function listEmployees(req,res){
//   const rows = await User.find({}, "name email role hourly_rate");
//   const mapped = rows.map(u=>({ id:u._id, name:u.name, email:u.email, role:u.role, hourly_rate:u.hourly_rate }));
//   res.json(mapped);
// }


import User from "../models/User.js";

export async function listEmployees(req, res) {
  const rows = await User.find({}, "name email role hourly_rate employee_code");
  const mapped = rows.map(u => ({
    id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    hourly_rate: u.hourly_rate,
    employee_code: u.employee_code,
  }));
  res.json(mapped);
}
