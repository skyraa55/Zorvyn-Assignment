import express from "express";
import { createRecord,updataRecord,deleteRecord,getRecords } from "../controllers/recordController.js";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";
const recordRouter = express.Router();

recordRouter.post("/",auth,role("admin"),createRecord);
recordRouter.get("/",auth,role("admin","analyst","viewer"),getRecords);
recordRouter.put(":id",auth,role("admin"),updataRecord);
recordRouter.delete(":id",auth,role("admin",deleteRecord));

export { recordRouter };


