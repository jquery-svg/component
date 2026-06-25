import { sidebarData } from "../data/sidebarData";
import { MdSpaceDashboard } from "react-icons/md";
import { ChevronDown } from "lucide-react";
import { FaChevronDown } from "react-icons/fa";
import { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [dropdown , setDropDown ] = useState(null);
  const handleDropDown = (title)=>{
   
    
         setDropDown(dropdown === title ? null : title);
  }
  return (
    <>

      <div className="w-full h-[800px] flex flex-col p-1 pt-6 ps-4 gap-2 justify-center ">
        <div className=" w-full h-full "> 
        <div className="flex items-center gap-2 ps-4">
          <span> <MdSpaceDashboard size={35} className=" text-[#465FFF]" /></span>
          <span> <h1 className="font-bold text-lg">Command Center</h1></span>
        </div>
        
        {sidebarData.map((section) => (      
       <div className=" p-3" key={section?.id}>
            <p className="text-xs pb-3  text-[#BDBCCE]">{section?.section}</p>
     
            {section.items.map((item,index) => (
             <>
            
              <div   onClick={() => handleDropDown(item.title)} 
              key={index} className=" w-full ps-2  flex justify-between cursor-pointer items-center py-2 pe-3">
              <div className="flex  items-center gap-3 ">
                <span><item.icon size={22} className="text-[#9097A2] hover:text-blue-700 transition-all duration-500 " /></span>
                <p className="text-xs font-semibold text-[#4c5055]  hover:text-blue-700 transition-all duration-500"><Link to={item?.path}>{item?.title}</Link></p>
           
                </div>
                 <span>{item?.children && <ChevronDown className={` transition-all duration-700  ${dropdown === item.title ? "rotate-180" : ""} `} size={18} /> }</span>
                </div>


               {  dropdown === item.title && item.children && (
      <div  className="pl-10 py-2 ">
        {item.children.map((child , index) => (
          <li key={index} className="py-1 cursor-pointer text-xs list-none  animate__animated animate__fadeInDown "><Link to={child?.path}>{child?.title}</Link></li>
        ))}
      </div>
    )}             

 </>

            ))}
             

    
  </div>
))}
      
      </div>
      </div>

      
    </>
  );
};
export default Sidebar;
