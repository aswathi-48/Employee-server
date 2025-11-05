import { Router } from "express";
import { auth } from "./middleware.js";
import { createLeave, listLeave, decideLeave } from "../controllers/leaveController.js";
const router = Router();
router.post("/", auth(["employee","manager","admin"]), createLeave);
router.get("/", auth(["employee","manager","admin"]), listLeave);
router.post("/:id/:action", auth(["manager","admin"]), decideLeave);
export default router;
