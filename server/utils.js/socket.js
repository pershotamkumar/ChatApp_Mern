import {Server} from 'socket.io';

const useSocketMap = {};

let io ;

export function initSocket (server){
    
 io = new Server(server,{
    cors:{
        origin:[process.env.Frontend_Url]
    }
 })

 io.on("connection",(socket)=>{
    console.log("User connected to the Server"+socket.id);

    const user_id = socket.handshake.query.user_id;

    if(user_id){
        useSocketMap[user_id] = socket.id
    }
    io.emit("getOnlineUsers" ,Object.keys(useSocketMap))

    socket.on("disconnect",()=>{
        console.log("A user Disconnected!",socket.io);
        delete useSocketMap[user_id];
        io.emit("getOnlineUsers",Object.keys(useSocketMap))
    })
 });
}

export const getreceiverSocket_Id = (user_id)=>{
return useSocketMap;
}
export {io};