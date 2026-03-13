import { useState } from "react";
import { useSelector } from "react-redux";
import Sidebar from "../components/Sidebar";
import ChatContainer from "../components/ChatContainer";
import NochatSelected from "../components/NoChatSelected";

const Home = () => {
  const { selectedUser } = useSelector((state) => state.chat);

  return(
  <>
    <div className="max-h-screen bg-gray-100">
      <div className="flex items-center justify-center pt-20 px-4">
        <div className="bg-white rounded-lg shadow-md  w-full max-w-6xl h-[calc(100vh-8rem)]">
          <div className="flex h-full rounded overflow-hidden">
            <Sidebar />
            {!selectedUser ? <NochatSelected /> : <ChatContainer />}
          </div>
        </div>
      </div>
    </div>
  </>)
};

export default Home;
