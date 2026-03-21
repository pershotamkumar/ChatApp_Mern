import { Image, Send, X, Video } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from 'react-toastify';
import { getSocket } from '../lib/socket.js';
import { sendMessage } from '../store/slices/chatSlice.js';

const MessageInput = () => {
  const [text, setText] = useState("");
  const [mediaPreview, setMediaPreview] = useState(null);
  const [media, setmedia] = useState(null);
  const [mediaType, setmediaType] = useState();
  const fileInputRef = useRef(null);

  const dispatch = useDispatch();
  const { selectedUser } = useSelector((state) => state.chat);

  const handleMediaChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setmedia(file);
    const type = file.type;

    if (type.startsWith("image/")) {
      setmediaType("image");
      const reader = new FileReader();
      reader.onload = () => setMediaPreview(reader.result);
      reader.readAsDataURL(file);
    } else if (type.startsWith("video/")) {
      setmediaType("video");
      const videoUrl = URL.createObjectURL(file);
      setMediaPreview(videoUrl);
    } else {
      toast.error("Please select an image or video file.");
      setmedia(null);
      setMediaPreview(null);
      setmediaType(null);
    }
  };

  const removeMedia = () => {
    setmedia(null);
    setMediaPreview(null);
    setmediaType("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  const messageHandler = (e) => {
    e.preventDefault();

    if (!text.trim() && !media) return;
    const data = new FormData();
    data.append("text", text.trim());
    data.append("media", media);

    dispatch(sendMessage(data));

    //reset all
    setText("");
    setmedia(null);
    setMediaPreview(null);
    setmediaType("");

    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  // FIXED SOCKET LOGIC
  useEffect(() => {
    const socket = getSocket();
    if (!socket || !selectedUser?._id) return;

    const handleNewMessage = (newMessage) => {
      // Check if message belongs to the current open chat
      if (newMessage.Sender_ID === selectedUser._id || newMessage.Receiver_ID === selectedUser._id) {
        dispatch({ type: "chat/pushNewMessage", payload: newMessage });
      }
    };

    // Correctly attaching the listener OUTSIDE the function
    socket.on("newMessage", handleNewMessage);

    // Correctly returning cleanup
    return () => socket.off("newMessage", handleNewMessage);
    
  }, [selectedUser?._id, dispatch]);

  return (
    <>
      <div className="p-4 w-full">
        {mediaPreview && (
          <div className="mb-3 flex items-center gap-2">
            <div className="relative">
              {mediaType === 'image' ? (
                <img src={mediaPreview} alt="Preview" className="w-20 h-20 object-cover rounded-lg border border-gray-700" />
              ) : (
                <video src={mediaPreview} controls className="w-32 h-20 object-cover rouned-lg border border-gray-700"></video>
              )}
              <button onClick={removeMedia} type="button" className="absolute top-2 right-2 w-3 h-5 bg-zinc-800 text-white rounded-full flex justify-center hover:bg-black">
                <X className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
        <form onSubmit={messageHandler} className="flex items-center gap-2">
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              placeholder="type a message..."
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
              value={text}
              onChange={(e) => { setText(e.target.value) }}
            />
            <input type="file" accept="image/*,video/*" ref={fileInputRef} className="hidden" onChange={handleMediaChange} />
            <button
              type="button"
              onClick={() => { fileInputRef?.current?.click() }}
              className={`hidden sm:flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:border-gray-100 transition ${mediaPreview ? "text-emerald-500" : "text-gray-400"}`}
            >
              <Image size={20} />
            </button>
          </div>
          <button
            type="submit"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition disabled:opacity-50"
            disabled={!text.trim() && !media}
          >
            <Send size="32" />
          </button>
        </form>
      </div>
    </>
  );
};

export default MessageInput;