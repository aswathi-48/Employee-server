import { Router } from "express";
import { auth } from "./middleware.js";
import { listSchedules, addSchedule } from "../controllers/scheduleController.js";
const router = Router();
router.get("/", auth(["employee","manager","admin"]), listSchedules);
router.post("/", auth(["manager","admin"]), addSchedule);
export default router;
