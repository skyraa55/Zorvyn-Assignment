import express from "express";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";
import { getSummary,categorySummary } from "../controllers/dashboardController.js";
const dashboardRouter = express.Router();

dashboardRouter.get("/",auth,role("admin","analyst"),getSummary);
dashboardRouter.get("/category",auth,role("admin","analyst"),categorySummary);


export { dashboardRouter };

