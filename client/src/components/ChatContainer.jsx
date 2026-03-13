import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getMessages } from "../store/slices/chatSlice.js";
import { getSocket } from "../lib/socket.js";
import ChatHeader from "../components/ChatHeader.jsx";
import MessageSkelton from "../components/skeletons/MessageSkeleton.jsx";
import MessageInput from "../components/MessageInput.jsx";

const ChatContainer = () => {
  const { messages, isMessageLoading, selectedUser } = useSelector(
    (state) => state.chat
  );
  const { authUser } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const messageEndRef = useRef(null);

  useEffect(() => {
    dispatch(getMessages(selectedUser._id));
  }, [selectedUser._id]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  function formatMessageTime(data) {
    return new Date(data).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }

  useEffect(() => {
    if (!selectedUser?._id) {
      return;
    }
    dispatch(getMessages(selectedUser._id));

    const socket = getSocket();
    if (!socket) return;
  }, [selectedUser._id]);

  if (isMessageLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto">
        <ChatHeader />
        <MessageSkelton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      <ChatHeader />
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length > 0 &&
          messages.map((message, index) => {
            const isSender = message.Sender_ID == authUser._id;
            return (
              <div
                key={message._id}
                className={`flex items-end ${
                  isSender ? "justify-end" : "justify-start"
                }`}
                ref={index === messages.length - 1 ? messageEndRef : null}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full overflow-hidden shrink-0 ${
                    isSender ? "order-2 ml-3" : "order-1 mr-3"
                  }`}
                >
                  <img
                    src={
                      isSender
                        ? authUser?.avatar?.url || "/avatar-holder.avif"
                        : selectedUser?.avatar?.url || "/avatar-holder.avif"
                    }
                    alt="/avatar-holder.avif"
                    srcset=""
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* bubble */}
                <div
                  className={`px-4 py-2 max-w-xs sm:max-w-sm md:max-w-md text-sm flex flex-col ${
                    isSender
                      ? "bg-blue-600/20 text-black rounded-tr-xl rounded-bl-xl rounded-tl-xl"
                      : "bg-gray-200 text-black rounded-tl-xl rounded-br-xl rounded-tr-xl"
                  }`}
                >
                  {message.media && (
                    <>
                      {message.media.match(/\.(mp4|webm|mov)$/i) ? (
                        <video
                          src={message.media}
                          controls
                          className="w-full rounded-md mb-2"
                        />
                      ) : (
                        <img
                          src={message.media}
                          alt="Attachment"
                          className="w-full rounded-md mb-2"
                        />
                      )}
                    </>
                  )}

                  {message.text && (
                    <p className="break-words">{message.text}</p>
                  )}

                  <span className="block text-[10px] mt-1 text-right text-gray-400">
                    {formatMessageTime(message.createdAt)
                    }
                    {console.log("console.log(message.createdAt)",message)}
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      <div className="mt-auto">
        <MessageInput />
      </div>
    </div>
  );
};

export default ChatContainer;
