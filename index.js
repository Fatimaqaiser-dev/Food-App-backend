
import mongoose from "mongoose";
import cors from "cors"
import cookieParser from "cookie-parser"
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
//Mounting Product Router

//Connecting to MongoDB
//mongoose.connect("mongodb+srv://rubabpakeeza436:rubabkhan12345@cluster0.prvbc.mongodb.net/Product").then(()=>{
   // console.log("DB is running")
  //})mongodb+srv://chohanfatima1231_db_user:<db_password>@cluster0.wlsw8yc.mongodb.net/Backened
  mongoose.connect('mongodb+srv://rubabpakeeza436:rubabkhan12345@cluster0.prvbc.mongodb.net/new').then(()=>{
    console.log("DB is running")
  })

//Starting Express Server
app.listen(4000, () => {
    console.log("Server is running");
  });