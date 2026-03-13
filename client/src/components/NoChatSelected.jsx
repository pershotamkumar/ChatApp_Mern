import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="w-full flex flex-1 flex-col items-center justify-center p-16 bg-white/50">
     
      <div className="max-w-md text-center space-y-6">
         {/* ICON DISPLAY */}
        <div className="flex justify-center gap-4 mb-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center animate-bounce" >
              <MessageSquare className="h-8 w-8 text-blue-600"/>
            </div>
          </div>
        </div>
          {/* WELL COME TEXT */}
          <h2 className="text-2xl font-bold text-gray-800">wellcome to talkie</h2>
          <p className="text-gray-500 ">Select the conversation from sidebar to start chating</p>
      </div>
    </div>
  );
};

export default NoChatSelected;
