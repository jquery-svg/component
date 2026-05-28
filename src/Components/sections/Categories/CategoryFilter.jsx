// CategoryFilter.jsx

import { Search } from "lucide-react";

const CategoryFilter = () => {
  return (
    <div className=" pb-1 pt-16">
      <h2 className="text-[22px] font-bold mb-2">
        All Categories
      </h2>

      {/* Search */}
      <div className="relative mb-2">
        <input
          type="text"
          placeholder="Find a category"
          className="w-full h-[45px] border border-gray-300 rounded-lg px-4 pr-10 bg-white outline-none text-sm"
        />

        <Search
          size={18}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-col ps-5">
        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Daily Deals</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Audio</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            3
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Camera & Drone</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Cell Phones</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            5
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Computers</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">iPad & Tablets</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            11
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Portable Speakers</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Smart Home</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            6
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">TV & Audio</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            5
          </span>
        </label>
      </div>

      <button className="mt-2 text-teal-600 font-medium text-sm ps-5">
        +1 more
      </button>
    </div>
  );
};

export default CategoryFilter;