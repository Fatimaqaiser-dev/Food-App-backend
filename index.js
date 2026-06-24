
import mongoose from "mongoose";
import cors from "cors"
import cookieParser from "cookie-parser"
import dotenv from "dotenv";

dotenv.config();
import express from "express";
import authRouter from  "./Routes/authRouter.js"
import orderRouter from "./Routes/orderRouter.js";
import reviewRouter from "./Routes/reviewRouter.js"
import {errorMiddleware} from "./Error/errorHandler.js"

//Creating Express App

const app = express();
//Configuring Express App
app.use(express.json());
app.use(cookieParser())
app.use(cors({
   origin:"http://localhost:5173",
   credentials:true
}))
app.use("/api",authRouter)
app.use("/api/orders", orderRouter);
app.use("/api/reviews", reviewRouter);

app.use(errorMiddleware)



  
  mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("DB is running")
  })


app.listen(4000, () => {
    console.log("Server is running");
  });