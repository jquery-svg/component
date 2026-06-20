import { HiOutlineBars3 } from "react-icons/hi2";
import MegaMenu from "../mega menu/MegaMenu";
import Shop from "../shop/Shop";
import Blog from "../blog/Blog";
import Language from "../language/Language";
import Currency from "../Currency/Currency";
import Cart from "../cart/Cart";

function Navbar() {  
 return (
    <>
      <nav className="flex justify-center items-center px-20 sticky top-0 z-40 bg-white">
        <div className="flex justify-between items-center w-full">
          <div><MegaMenu/></div>
          <div className="">
            <ul className="flex gap-5 items-center text-xs text font-semibold">
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer">Home</li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer">Demos</li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer">Elements</li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer"><Shop/></li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer">Our Story</li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer"><Blog/></li>
              <li className="hover:text-[#00796b] transition-all duration-500 cursor-pointer">Contacts</li>
            </ul>
          </div>

          <div>
            <ul className="flex gap-5 items-center cursor-pointer">
              <li><Language/></li>
                <li><Currency/></li>
                <li>
              <button className=" text-xs h-7 w-28 flex 
              hover:border border-black justify-center 
              items-center bg-black rounded-xl text-white 
              p-2 hover:bg-white transition-all duration-500
               hover:text-black cursor-pointer">
                Sale! 30% OFF!
              </button>
                </li>
            </ul>
          </div>
        </div>
      </nav>
  
    </>
  );
}

export default Navbar;
