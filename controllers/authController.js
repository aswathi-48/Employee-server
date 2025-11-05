// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";
// import User from "../models/User.js";

// const sign = (user) =>
//   jwt.sign(
//     { id: user._id, role: user.role, name: user.name },
//     process.env.JWT_SECRET,
//     { expiresIn: "7d" }
//   );

// export async function register(req, res) {
//   const {
//     name,
//     email,
//     password,
//     role = "employee",
//     hourly_rate = 20,
//   } = req.body;
//   if (!name || !email || !password)
//     return res.status(400).json({ error: "missing fields" });
//   const exists = await User.findOne({ email });
//   if (exists) return res.status(400).json({ error: "Email already in use" });
//   const hashed = await bcrypt.hash(password, 10);
//   const user = await User.create({
//     name,
//     email,
//     password: hashed,
//     role,
//     hourly_rate,
//   });
//   res.json({
//     user: {
//       id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       hourly_rate: user.hourly_rate,
//     },
//     token: sign(user),
//   });
// }

// export async function login(req, res) {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });
//   if (!user) return res.status(401).json({ error: "Invalid credentials" });
//   const ok = await bcrypt.compare(password, user.password);
//   if (!ok) return res.status(401).json({ error: "Invalid credentials" });
//   res.json({
//     user: {
//       id: user._id,
//       name: user.name,
//       email: user.email,
//       role: user.role,
//       hourly_rate: user.hourly_rate,
//     },
//     token: sign(user),
//   });
// }


import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import Counter from "../models/Counter.js";

// Token includes the employee_code so the frontend can show it without another call
const sign = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, name: user.name, employee_code: user.employee_code },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

// EMP001, EMP002, ...
async function nextEmployeeCode() {
  const doc = await Counter.findOneAndUpdate(
    { key: "employee_code" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  const n = doc.seq || 1;
  return `EMP${String(n).padStart(3, "0")}`;
}

export async function register(req, res) {
  const { name, email, password, role = "employee", hourly_rate = 20 } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "missing fields" });

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "Email already in use" });

  const hashed = await bcrypt.hash(password, 10);
  const employee_code = await nextEmployeeCode();

  const user = await User.create({
    name,
    email,
    password: hashed,
    role,
    hourly_rate,
    employee_code,
  });

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      hourly_rate: user.hourly_rate,
      employee_code: user.employee_code,
    },
    token: sign(user),
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      hourly_rate: user.hourly_rate,
      employee_code: user.employee_code,
    },
    token: sign(user),
  });
}
