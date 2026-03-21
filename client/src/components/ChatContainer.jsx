import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMessages, pushNewMessage } from "../store/slices/chatSlice.js";
import { getSocket } from "../lib/socket.js";
import ChatHeader from "../components/ChatHeader.jsx";
import MessageSkelton from "../components/skeletons/MessageSkeleton.jsx";
import MessageInput from "../components/MessageInput.jsx";

const ChatContainer = () => {
  const { messages, isMessageLoading, selectedUser } = useSelector((state) => state.chat);
  const { authUser } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const messageEndRef = useRef(null);

  // 1. Fetch messages on user selection
  useEffect(() => {
    if (selectedUser?._id) {
      dispatch(getMessages(selectedUser._id));
    }
  }, [selectedUser?._id, dispatch]);

  // 2. Auto-scroll to bottom whenever messages array updates
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  // 3. REAL-TIME LISTENER (The "Live" Fix)
// 3. NUCLEAR OPTION: No ID checks, no filters.
useEffect(() => {
  const socket = getSocket();
  if (!socket) {
    console.error("NUCLEAR ERROR: No socket found!");
    return;
  }

  const handleNewMessage = (newMessage) => {
    // This MUST print if the backend emit is working
    console.log("NUCLEAR RECEIVE:", newMessage);
    
    // WE REMOVE THE IF (sender === selected) CHECK ENTIRELY
    // We force every incoming message into the UI
    dispatch(pushNewMessage(newMessage)); 
  };

  socket.on("newMessage", handleNewMessage);

  return () => {
    socket.off("newMessage", handleNewMessage);
  };
}, [dispatch]); // Removed selectedUser dependency to keep listener "always on"


// Format message time safely
  function formatMessageTime(data) {
    if (!data) return "";
    return new Date(data).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  if (isMessageLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto">
        <ChatHeader />
        <MessageSkelton />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <ChatHeader />

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length > 0 ? (
          messages.map((message, index) => {
            const isSender = String(message.Sender_ID) === String(authUser._id);
            return (
              <div
                key={message._id || index}
                className={`flex items-end ${isSender ? "justify-end" : "justify-start"}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full overflow-hidden shrink-0 ${isSender ? "order-2 ml-3" : "order-1 mr-3"}`}>
                  <img
                    src={isSender ? authUser?.avatar?.url || "/avatar-holder.avif" : selectedUser?.avatar?.url || "/avatar-holder.avif"}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Bubble */}
                <div className={`px-4 py-2 max-w-xs sm:max-w-sm md:max-w-md text-sm flex flex-col ${isSender ? "bg-blue-600 text-white rounded-tr-none rounded-xl" : "bg-gray-200 text-black rounded-tl-none rounded-xl"}`}>
                  {message.media && (
                    <div className="mb-2">
                      {message.media.match(/\.(mp4|webm|mov)$/i) ? (
                        <video src={message.media} controls className="w-full rounded-md" />
                      ) : (
                        <img src={message.media} alt="Attachment" className="w-full rounded-md" />
                      )}
                    </div>
                  )}
                  {message.text && <p className="break-words">{message.text}</p>}
                  <span className={`block text-[10px] mt-1 text-right ${isSender ? "text-blue-100" : "text-gray-400"}`}>
                    {formatMessageTime(message.createdAt)}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            No messages yet. Say hi!
          </div>
        )}
        {/* Invisible div to anchor the scroll-to-bottom */}
        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;