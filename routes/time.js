import { Router } from "express";
import { auth } from "./middleware.js";
import { clockIn, clockOut, listTime, approveTime } from "../controllers/timeController.js";
const router = Router();
router.post("/clock-in", auth(["employee","manager","admin"]), clockIn);
router.post("/clock-out", auth(["employee","manager","admin"]), clockOut);
router.get("/", auth(["employee","manager","admin"]), listTime);
router.post("/:id/approve", auth(["manager","admin"]), approveTime);
// router.post("/:id/approve", requireRole(["manager", "admin"]), approveTime);

export default router;
