import express from "express"
import { get, makeAdmin , registerUser, loginUser, logoutUser  } from "../Controllers/authController.js"

const router=express.Router() 
router.post('/register',registerUser)
router.put("/make-admin", makeAdmin);
router.post('/login',loginUser)
router.get('/getdata',get)
router.get('/logout', logoutUser);
export default router