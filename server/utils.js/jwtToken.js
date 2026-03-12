import jwt from 'jsonwebtoken';

export const generate_jwbtoken = async(user, message,StatusCode, res) =>{
  const token = jwt.sign({id:user._id},process.env.Jwt_Secret_Key,{
    expiresIn:process.env.Jwt_Expire
  })
  return res.status(StatusCode).cookie("token",token,{
    maxAge:process.env.Cookie_Expire *48 *60 *60 *1000 ,
    httpOnly:true,
    sameSite:"Strict",
    // secure:process.env.Node_Env !=="Production"? true : false,
  }).json({
    success:true,
    message,
    token,
    user
  })
}  
