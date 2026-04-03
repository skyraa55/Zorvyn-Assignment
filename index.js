import express from "express";
import ConnectDB from "./db.js";
import dotenv from "dotenv";
import { authRouter } from "./routes/authRoutes.js";
import { userRouter } from "./routes/userRoutes.js";
import { recordRouter } from "./routes/recordRoutes.js";
import { dashboardRouter } from "./routes/dashboardRoutes.js";
dotenv.config();
const app = express();
app.use(express.json());

ConnectDB();

app.use("/auth",authRouter);
app.use("/users",userRouter);
app.use("/records",recordRouter);
app.use("/dashboard",dashboardRouter);
app.listen(3000,()=>{
    console.log("port running on 3000");
});


