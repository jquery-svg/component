import { FiChevronDown } from "react-icons/fi";
import { TbLayoutGrid } from "react-icons/tb";
import { HiOutlineShoppingCart } from "react-icons/hi"; 
import { HiOutlineCalendar } from "react-icons/hi"; 
import { FiUser } from "react-icons/fi"; 
import { FiCopy } from "react-icons/fi"; 
import {  HiOutlineChatBubbleLeftEllipsis,   HiOutlineDevicePhoneMobile ,  HiOutlineEnvelope ,HiOutlinePower } from "react-icons/hi2";
const Sidebar = () => {
  return (
    <div className="w-full h-full border border-black">
        <p>MENU</p>
        <div>
      <ul>
        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><TbLayoutGrid size={22} /></span>
          <span className="flex-1 ml-3 text-sm">Dashboard</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlineShoppingCart size={22} /></span>
          <span className="flex-1 ml-3 text-sm">E-commerce</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlineCalendar size={22} /></span>
          <span className="flex-1 ml-3 text-sm">Calendar</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><FiUser size={22} /></span>
          <span className="flex-1 ml-3 text-sm">User Profile</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 cursor-pointer">
          <span><FiCopy size={22} /></span>
          <span className="flex-1 ml-3 text-sm">Task</span>
          <FiChevronDown size={20} />
        </li>
      </ul>
      </div>
        <div>
            <p>SUPPORT</p>
      <ul>
        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlineChatBubbleLeftEllipsis size={22}/></span>
          <span className="flex-1 ml-3 text-sm">Chat</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlineDevicePhoneMobile size={22} /></span>
          <span className="flex-1 ml-3 text-sm">Support Ticket</span>
          <FiChevronDown size={20} />
        </li>

        <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlineEnvelope size={22} /></span>
          <span className="flex-1 ml-3 text-sm">E-mail</span>
          <FiChevronDown size={20} />
        </li>
      </ul>
      </div>
      <div>
        <p>OTHERS</p>
        <ul>
          <li className="flex items-center justify-between px-4 py-3 border-b border-black cursor-pointer">
          <span><HiOutlinePower size={22} /></span>
          <span className="flex-1 ml-3 text-sm">Authentication</span>
          <FiChevronDown size={20} />
        </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;