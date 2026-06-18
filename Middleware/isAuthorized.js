import jwt from "jsonwebtoken";
import ErrorHandler from "../Error/errorHandler.js";
import asyncWrapper from "express-async-handler";
import Auth from "../Models/authModel.js";

export const isAuthorized = asyncWrapper(async (req,res,next)=>{
    const {token} = req.cookies
    if(!token){
        throw new ErrorHandler("User not authorized!",400)
        next()
    }
    const payload = jwt.verify(token,"abc")
    req.user = await Auth.findOne({_id:payload.id})
    next()
})
