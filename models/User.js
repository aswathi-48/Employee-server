// import mongoose from "mongoose";

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true, index: true },
//   password: { type: String, required: true },
//   role: { type: String, enum: ["employee","manager","admin"], default: "employee" },
//   hourly_rate: { type: Number, default: 20 }
// },{ timestamps: true });

// export default mongoose.model("User", userSchema);


import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["employee", "manager", "admin"], default: "employee" },
    hourly_rate: { type: Number, default: 20 },
    employee_code: { type: String, unique: true, index: true }, // e.g., EMP001
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
