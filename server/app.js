import express, { json } from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { config } from "dotenv";
import fileUpload from "express-fileupload";
import cors from 'cors';
import dbConnection from "./db connection/connection.js";
import UserRouter from "./Routes/UserRoute.js";
import MessageRouter from "./Routes/MessageRoute.js";

const app = express();
config({path:"config/config.env"});
//middlwere
dotenv.config();
app.use(cors({origin:process.env.Frontend_Url,credentials:true, methods:["GET","POST","PUT","DELETE"]}));
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(fileUpload({useTempFiles:true,tempFileDir:'./temp'}));

dbConnection();

//User Router
app.use('/api/v1/user',UserRouter);
app.use('/api/v1/Message',MessageRouter);



 

export default app;