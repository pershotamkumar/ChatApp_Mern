import mongoose from "mongoose";


export default function dbConnection (){

    try {
        mongoose.connect(process.env.MONGO_URI,{dbName:"CHATAPP_MERN"})
        .then(()=>{
            console.log("DB IS CONNECTED!...");
        })
        .catch((Error)=>{
            console.log("Error occur while connecting with db:"+Error)
        })
        
    } catch (error) {
         console.log("Catch run in db connection"+error)
    }
}