import { Router } from "express";
import { auth } from "./middleware.js";
import { summary } from "../controllers/reportController.js";
const router = Router();
router.get("/summary", auth(["manager","admin"]), summary);
export default router;
