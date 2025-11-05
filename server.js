import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db/connect.js";

import authRoutes from "./routes/auth.js";
import timeRoutes from "./routes/time.js";
import leaveRoutes from "./routes/leave.js";
import scheduleRoutes from "./routes/schedules.js";
import employeeRoutes from "./routes/employees.js";
import payrollRoutes from "./routes/payroll.js";
import reportRoutes from "./routes/reports.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_,res)=>res.json({ ok:true }));

app.use("/api/auth", authRoutes);
app.use("/api/time", timeRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/reports", reportRoutes);

const start = async () => {
  const port = process.env.PORT || 4000;
  await connectDB(process.env.MONGODB_URI);
  app.listen(port, ()=> console.log("API on http://localhost:"+port));
};
start();
