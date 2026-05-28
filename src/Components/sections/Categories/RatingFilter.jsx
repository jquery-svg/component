// RatingFilter.jsx

import { FaStar } from "react-icons/fa";

const RatingFilter = () => {
  return (
    <div className="border-b border-gray-300 pb-6">
      <h2 className="text-[22px] font-bold mb-5">
        Filter By Rating
      </h2>

      <div className="flex flex-col gap-4">
        {/* 5 Star */}
        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" checked />

            <div className="flex items-center gap-1">
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />

              <span className="text-sm ml-1">5</span>
            </div>
          </div>

          <span className="w-6 h-6 bg-black text-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        {/* 4 & Up */}
        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />

            <div className="flex items-center gap-1">
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />
              <FaStar color="#008060" size={14} />

              <span className="text-sm ml-1">4 & Up</span>
            </div>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            1
          </span>
        </label>
      </div>
    </div>
  );
};

export default RatingFilter;