import { CatchAsyncError } from "../Middleware/CatchAsyncError.Middleware.js"
import { User } from "../model/userModel.js";
import {Message} from '../model/messageMode.js'
import { sanitizeFilter } from "mongoose";
import {v2 as cloudinary} from 'cloudinary'
import { getreceiverSocket_Id } from "../utils.js/socket.js";
import {io} from '../utils.js/socket.js'

export const getalluser = CatchAsyncError(async(req,res,next)=>{

    const user = req.user;
    const users = await User.find({_id:{$ne:user}}).select("-password");
    return res.status(201).json({success:true ,users ,message:"Fetched!!"});
})

export const getMessages = CatchAsyncError(async(req,res,next)=>{

    const receiver_Id = req.params.id;
    const my_Id = req.user._id;

    const reciever = await User.findById(receiver_Id);
    
    if(!reciever){
        return res.status(501).json({success:true,reciever , messages:"Receiver_ID Invalid!"})
    }

    const Messages = await Message.find({
        $or:[
            {
           Sender_ID :my_Id ,Receiver_ID:receiver_Id 
            },
            {
           Sender_ID :receiver_Id , Receiver_ID:my_Id
            }
        ]
    }).sort({createdAt:1});
    console.log("Messages",Messages);

    return res.status(201).json({success:true , Messages,messages:"Feteched Messagess!!"});

 
})
  
export const sendMessages = async (req, res) => {
  try {
    const Sender_id = req.user._id;
    
    
  
    const body = JSON.parse(JSON.stringify(req.body)); 
    const text = body.text; 
    
    const Media = req.files?.media;
    const { id: Reciver_id } = req.params;

    const receiver = await User.findById(Reciver_id);
    if (!receiver) return res.status(404).json({ success: false, message: "Receiver not found" });

    let MediaUrl = "";
    if (Media) {
      const uploadResponse = await cloudinary.uploader.upload(
        Media.tempFilePath, 
        { resource_type: "auto", folder: "CHATAPP_MEDIA" }
      );
      MediaUrl = uploadResponse.secure_url;
    }

    const newMessage = await Message.create({
      Sender_ID: Sender_id,
      Receiver_ID: Reciver_id,
      text: text || "",
      media: MediaUrl
    }); 

   const ReciverSocket_Id = getreceiverSocket_Id(Reciver_id);

   if (ReciverSocket_Id) {
    io.to(ReciverSocket_Id).emit("newMessage", newMessage);
} else {
    console.log("⚠️ Receiver not online. Message saved to DB but not emitted.");
}

    return res.status(201).json({ success: true, message: "Message sent", newMessage });

  } catch (err) {
    console.error("Controller Error:", err);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
}
