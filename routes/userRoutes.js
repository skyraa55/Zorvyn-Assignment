import express from "express";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";
import { getUsers,updateRole,toggleActive } from "../controllers/userController.js";

const userRouter = express.Router();
userRouter.get("/",auth,role("admin"),getUsers);
userRouter.put("/:id/role",auth,role("admin"),updateRole);
userRouter.put("/:id/status",auth,role("admin"),toggleActive);

export { userRouter };