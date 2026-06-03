import { FiSearch, FiUser, FiHeart, FiShoppingCart } from "react-icons/fi";

import { BiBarChart } from "react-icons/bi";
import { IoCallOutline } from "react-icons/io5";

const TopNavbar = () => {
  return (
    <header className="w-full border-black ">
      <div className="max-w-[1400px] mx-auto px-1 py-1 flex items-center justify-between gap-6 border border-black">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 bg-teal-600 rounded-md"></div>

          <h1 className="text-[28px] font-bold text-gray-800">XStore</h1>
        </div>

        <div className="flex-1">
          <div className="flex border border-gray-300 rounded-xl overflow-hidden">
            <input
              type="text"
              placeholder="Search for iPhone 14"
              className="w-full px-5 py-1 outline-none text-gray-700"
            />

            <button className="bg-teal-700 px-6 text-white hover:bg-teal-800 transition">
              <FiSearch size={22} />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-2 text-[15px] text-gray-500">
            <span>Bluetooth</span>
            <span>|</span>

            <span>Earphones</span>
            <span>|</span>

            <span>Laptop</span>
            <span>|</span>

            <span>Controller</span>
            <span>|</span>

            <span>Smartphone</span>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-4 border border-gray-300 rounded-xl px-1 py-4">
          <IoCallOutline size={34} className="text-teal-700" />

          <div>
            <p className="text-xs text-gray-500">Need help? Call us:</p>

            <p className="text-sm  text-gray-800">+11800 212 3434</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex flex-col items-center cursor-pointer group">
            <FiUser
              size={20}
              className="group-hover:text-teal-700 transition"
            />

            <span className="text-xs mt-1">Sign In</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer group relative">
            <div className="relative">
              <BiBarChart
                size={20}
                className="group-hover:text-teal-700 transition"
              />

              <span className="absolute -top-2 -right-3 bg-teal-700 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>

            <span className="text-xs mt-1">Comparison</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer group relative">
            <div className="relative">
              <FiHeart
                size={20}
                className="group-hover:text-teal-700 transition"
              />

              <span className="absolute -top-2 -right-3 bg-teal-700 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>

            <span className="text-xs mt-1">Favorites</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer group relative">
            <div className="relative">
              <FiShoppingCart
                size={20}
                className="group-hover:text-teal-700 transition"
              />

              <span className="absolute -top-2 -right-3 bg-teal-700 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>

            <span className="text-xs mt-1">My Cart</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
