import dotenv from "dotenv";
import { connectDB } from "./db/connect.js";
import User from "./models/User.js";
import bcrypt from "bcryptjs";

dotenv.config();
await connectDB(process.env.MONGODB_URI);

await User.deleteMany({});
const users = [
  { name: "Alice Employee", email:"alice@company.com", role:"employee", hourly_rate:25 },
  { name: "Mark Manager", email:"mark@company.com", role:"manager", hourly_rate:40 },
  { name: "Hannah HR", email:"hannah@company.com", role:"admin", hourly_rate:50 }
];
for (const u of users){
  const hashed = await bcrypt.hash("password123", 10);
  await User.create({ ...u, password: hashed });
}
console.log("Seeded users with password 'password123'");
process.exit(0);
