import { Router } from "express";
import { auth } from "./middleware.js";
import { runPayroll } from "../controllers/payrollController.js";
const router = Router();
router.get("/run", auth(["admin"]), runPayroll);
export default router;
