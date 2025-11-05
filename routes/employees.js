import { Router } from "express";
import { auth } from "./middleware.js";
import { listEmployees } from "../controllers/employeeController.js";
const router = Router();
router.get("/", auth(["manager","admin"]), listEmployees);
export default router;
