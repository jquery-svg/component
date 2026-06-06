import { FiSearch, FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";
import logo from "../../../assets/logo/logo.jpeg"
import { BiBarChart } from "react-icons/bi";
import { IoCallOutline } from "react-icons/io5";
import SigninSidebar from "../../slide bar/SigninSidbar";
import { useState } from "react";
const TopNavbar = (props) => {
  const navbar  = props.data;
const [activeSidebar , setActiveSidebar] = useState(null);
  

  return (
    <header className="w-full px-20">
      <div className=" px-1 py-1 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2 ">
            <img className="w-36" src={navbar.logo.image} alt="logo" />
        </div>
        <div className="flex-1">
          <div className="flex border border-gray-300 rounded-md overflow-hidden">
            <input
              type="text"
              placeholder={navbar.search.placeholder}
              className="w-full px-5 py-1 text-sm outline-none text-gray-700"
            />
            <button className="bg-teal-700 px-6 text-white hover:bg-teal-800 transition">
              <FiSearch size={22} />
            </button>
          </div>
          <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 ">
            <ul className=" w-full flex justify-start  gap-2 items-center ">
              {
                navbar.search.tags.map((tag)=>(
                <li className=" cursor-pointer" key={tag.id}>{tag.title}<span className="ms-3">|</span></li>
                ))
              }
              </ul>       
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4  rounded-xl px-1 py-4">
          <IoCallOutline size={34} className="text-teal-700" />
          <div>
            <p className="text-xs text-gray-500">{navbar.help.title}</p>
            <p className="text-sm  text-gray-800">{navbar.help.phoneNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-5">
       {navbar.actions.map((item)=>(
            <div key={item.id} className="flex flex-col items-center cursor-pointer group relative">
            <button className="relative"
             onClick={()=>setActiveSidebar(item.title)}
            > 
              {
              <item.icon
                size={20}
                className="group-hover:text-teal-700 transition"
              />
              }
               {
                item.count !== undefined &&(
                 <span className="absolute -top-2 -right-3 bg-teal-700 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                 {item.count}
              </span>
                )
               }
            </button>           
            <span className="text-xs mt-1">{item.title}</span>
          </div>
       ))}
       <SigninSidebar data={{open: activeSidebar , setOpen : setActiveSidebar}}/>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
