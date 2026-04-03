import express from "express";
import ConnectDB from "./db.js";
import dotenv from "dotenv";
import { router } from "./routes/authRoutes.js";
import { userRouter } from "./routes/userRoutes.js";
dotenv.config();
const app = express();
app.use(express.json());

ConnectDB();

app.use("/auth",router);
app.use("/users",userRouter);

app.listen(3000,()=>{
    console.log("port running on 3000");
});


