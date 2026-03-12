import { CatchAsyncError } from "../Middleware/CatchAsyncError.Middleware.js";
import { User } from "../model/userModel.js";
import bcrypt from "bcryptjs";
import { generate_jwbtoken } from "../utils.js/jwtToken.js";
import { v2 as cloudinary } from 'cloudinary';

export const login = CatchAsyncError(async (req, res, next) => {
  const { email, password } = req.body || {};
 

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res
      .status(401)
      .json({ success: false, message: "User not found!" });
  }

  const IsPasswordMatch = await bcrypt.compare(password, user.password);

  if (!IsPasswordMatch) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid Credentials!!" });
  }

  generate_jwbtoken(user, "User Login Successfully!", 201, res);
});

export const SignUp = CatchAsyncError(async (req, res, next) => {
  const { Fullname, Email, Password } = req.body;

  if (!Fullname.trim() || !Email.trim() || !Password.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Please Provide  Details!" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(Email)) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid Email Format !" });
  }

  if (Password.length < 8) {
    return res
      .status(400)
      .json({
        success: false,
        message: "Password Must be atleast 8 characters!!",
      });
  }

  // Duplicate email check
  const IsEmailAlreadyUsed = await User.findOne({ email: Email });
  if (IsEmailAlreadyUsed) {
    return res
      .status(400)
      .json({ success: false, message: "Email Already Registered!!" });
  }

  const hashedPassword = await bcrypt.hash(Password, 10);

  const user = await User.create({
    fullname: Fullname,
    email: Email,
    password: hashedPassword,
    avatar: { public_id: "", url: "" },
  });

  return generate_jwbtoken(user, "User Created Successfully!!", 201, res);
});

export const Signout = CatchAsyncError(async (req, res, next) => {
  return res
    .status(201)
    .cookie("token", " ", {
      maxAge: 0,
      httpOnly: true,
      sameSite: "Strict",
    })
    .json({
      success: true,
      message: "Logged out successfully",
    });
});
export const getuser = CatchAsyncError(async (req, res, next) => {
  const user = req.user;
  
  return res.status(201).json({ success: true, message: "User Fetched!!",user });
});
export const UpdateProfile = CatchAsyncError(async (req, res, next) => {
  const { fullname, email } = req.body;
  if (fullname?.trim().length === 0 || email?.trim().length === 0) {
    return res
      .status(401)
      .json({ success: false, message: "Fullname and email cannot be empty!" });
  }

  const avatar = req.files?.avatar || null;
 

  let cloudinaryResponse = {};

  if (avatar) {
    try {

      const oldavatar_Id = req.user.avatar.public_id;
      console.log("old user"+req.user)

      if(oldavatar_Id && oldavatar_Id >0){
        cloudinary.uploader.destroy(oldavatar_Id);
      }
      
      cloudinaryResponse = await cloudinary.uploader.upload(avatar.tempFilePath,{
        folder:"chatApp_User",
        transformation:[
          {
            width:300, height:300,crop:"limit"
          },
          {
            quality:"auto"
          },
          {
            Fetch_format:"auto"
          }
        ]
      } )
    } catch (error) {
      console.error("Cloudinary Failed Error:"+error);
      return res.status(501).json({success:true, message:"Failed to upload avatar! please try again later"})
    }
  }

  let  data = { fullname , email};

  if(avatar && cloudinaryResponse?.public_id && cloudinaryResponse?.secure_url){
    data.avatar = {
      public_id:cloudinaryResponse.public_id,
      url:cloudinaryResponse.secure_url
    }
  }
    const emailExists = await User.findOne({ email: req.body.email });
    if (emailExists && emailExists._id.toString() !== req.user._id.toString()) {
   return res.status(501).json({success:false, message:"Email Already Exists!"});
  }
  
  const user = await User.findByIdAndUpdate(req.user._id,data,{
    new:true,
    runValidators:true
  });

  return res.status(201).json({success:true,user , message:"Profile Update Successfully!",user});

});
