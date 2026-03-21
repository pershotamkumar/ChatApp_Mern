import { Server } from 'socket.io';

const useSocketMap = {}; // { userId: socketId }
let io;

export function initSocket(server) {
    io = new Server(server, {
        cors: {
            origin: [process.env.Frontend_Url]
        }
    });

    io.on("connection", (socket) => {
        
       const user_id = socket.handshake.query.user_id; 

    if (user_id && user_id !== "undefined") {
       
        useSocketMap[user_id] = socket.id;
        console.log(`NEW CONNECTION stored for ${user_id}: ${socket.id}`);
    } 
        // Broadcast online users
        io.emit("getOnlineUsers", Object.keys(useSocketMap));

        socket.on("disconnect", () => {
            console.log(`❌ User Disconnected: ${user_id}`);
            delete useSocketMap[user_id];
            io.emit("getOnlineUsers", Object.keys(useSocketMap));
        });
    });
} 


export const getreceiverSocket_Id = (user_id) => {
   
    if (useSocketMap[user_id]) return useSocketMap[user_id];
    
    if (useSocketMap[String(user_id)]) return useSocketMap[String(user_id)];
    
    // 3. Last resort: Look through the map keys manually
    const foundKey = Object.keys(useSocketMap).find(key => String(key) === String(user_id));
    return useSocketMap[foundKey];
};

export { io };