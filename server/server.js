import app from "./app.js";
import { v2 as cloudinary } from "cloudinary";
import http from 'http';
import { initSocket } from "./utils.js/socket.js";

cloudinary.config({
  cloud_name: process.env.Cloudinary_Cloud_Name,
  api_key: process.env.Cloudinary_Api_Key,
  api_secret: process.env.Cloudinary_Api_Secret,
});
const port = process.env.Port || 8086;

const server = http.createServer(app); 
initSocket(server);



server.listen(port, (req, res) => {
  console.log("Server is running on port:" + port);

});

export default server;