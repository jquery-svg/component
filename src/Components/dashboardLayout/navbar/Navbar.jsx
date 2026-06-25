import { FiSearch } from "react-icons/fi";
import { FiMoon } from "react-icons/fi";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { FiBell } from "react-icons/fi";
import { FiChevronDown } from "react-icons/fi";
import { BsNutFill } from "react-icons/bs";
const Navbar = (props) => {
  const {openSlide , setOpenSlide} = props.data;

  return (
    <>
      <div 
  
      className="w-full pt-5 h-16 px-7 flex justify-between items-center border border-black">
        <div>
          <ul className="flex gap-5 justify-center items-center">
            <li>
              <button onClick={()=>setOpenSlide(openSlide === 300 ? 80 : 300)}>
                <HiOutlineMenuAlt3 size={30} />
              </button>
            </li>
            <li className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2">
                <FiSearch className="absolute left-1 top-1/2 -translate-y-1/2 text-gray-500" />
              </span>
              <input
                type="search"
                placeholder="Search or type command..."
                name=""
                className=" text-xs ps-10 p-2 w-80 
                     rounded
                     border  focus:border-blue-700 focus:ring-2 focus:ring-blue-300 outline-none"
              />
            </li>
          </ul>
        </div>
        <div>
          <div>
            <ul className="flex justify-center items-center gap-7">
              <li>
                <button>
                  <FiMoon size={24} />
                </button>
              </li>
              <li>
                <FiBell size={24} />
              </li>
              <li>
                <span>
                  <img
                    src="https://randomuser.me/api/portraits/men/32.jpg"
                    alt="profile"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                </span>
              </li>
              <li className="flex items-center justify-center gap-1">
                <span>Monk</span>
                 <span><FiChevronDown size={20} /></span>  
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
export default Navbar;
