import jwt from 'jsonwebtoken'
import { User } from "../model/userModel.js";
import { CatchAsyncError } from './CatchAsyncError.Middleware.js'

export const IsAuthenticated = CatchAsyncError(async(req,res,next)=>{
    const {token} = req.cookies;
    if(!token){
        return res.status(401).json({success:false,message:"user Is not authenticated !please sign in"})
    }

    const decoded = jwt.verify(token,process.env.Jwt_Secret_Key);
    console.log("decoded token"+decoded);
    if(!decoded){
        return res.status(501).json({success:false,message:"Token verfication failed,please sign in again!"})
    }
    const user = await User.findById(decoded.id);;
    req.user = user;
    next();
})