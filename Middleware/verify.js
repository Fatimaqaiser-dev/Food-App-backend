import jwt from "jsonwebtoken"
const verifyToken= async (req,res,next) =>{
    const { token } = req.cookies
    if (!token){
        res.statyus(400).json({"msg":"Log in First"})
        return
    }
    const isValid = await just.verify(token,'ABC')
    if (!isValid) {
        res.status(400).json({"msg":'Log in First'})
        return
    }
    next()
}
export default verifyToken
