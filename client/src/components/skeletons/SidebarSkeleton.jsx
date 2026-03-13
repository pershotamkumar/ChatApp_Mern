import { User } from "lucide-react";

const SidebarSkeleton = () => {

  const skeletonContact = Array(8).fill(null)
  return (
  <aside className="h-full w-20 lg:w-72 border-right border-gray-200 flex flex-col transition-all duration-200">
   {/* header */}
   <div className="border border-gray-200 2-full p-5">
        <div className="flex items-center gap-2">
          <User className="w-6 h-6 text-gray-700"/>
          <span className="font-medium hidden lg:block text-gray-800" >Contacts</span>
        </div>
    </div>

    {/* skeletonContext */}
    <div className="overflow-y-auto w-full py-3">
      {
        skeletonContact.map((_,index)=>{
          return (
            <div className="w-full p-3 flex items-center gap-3 animate-pulse" key={index}>
              {/* Avatar skeleton Contact */}
              <div className="relative mx-auto lg:mx-0">
                <div className=" w-12 h-12 bg-gray-300 rounded-full"></div>
              </div>

              {/* text skeleton for large screen */}
              <div className="hidden lg:flex flex-col gap-2 flex-1">
              <div className="h-4 w-32 bg-gray-300 rounded"></div>
              <div className="h-4 w-32 bg-gray-300 rounded"></div>
              <div className="h-4 w-32 bg-gray-300 rounded"></div>
              </div>
            </div>
          )
        })
      }
    </div>
  </aside>
)
}

export default SidebarSkeleton;
