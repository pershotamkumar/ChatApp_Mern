import mongoose, { Model } from 'mongoose';

const messageSchema = new mongoose.Schema({
   Sender_ID:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"

   },
     Receiver_ID:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"

   },
   text:String,
   media: String //this is beacuse cloudinary everything we add in cloudniary it returns the url in the form form of string


},{
    timestamps:true
})

export const Message = mongoose.model("Message",messageSchema); 