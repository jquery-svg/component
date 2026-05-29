import { useState } from "react";

const PriceFilter = (props) => {
  console.log(props.data);
  const priceRanges = [
    {
      id: 1,
      min: 0,
      max: 500,
    },
    {
      id: 2,
      min: 500,
      max: 1000,
    },
    {
      id: 3,
      min: 1000,
      max: 1500,
    },
    {
      id: 4,
      min: 1500,
      max: 2000,
    },
  ];
  const [selectedPrice, setSelectedPrice] = useState(null);

  return (
    <div className=" w-60 border-b border-gray-300 pb-6">
      <h2 className="text-[22px] font-bold mb-2">Filter By Price</h2>

      <div className="flex justify-center ps-5 items-start flex-col gap-1">
        {priceRanges.map((range) => (
          <label key={range.id} className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={selectedPrice === range.id}
              onChange={() => setSelectedPrice(range.id)}
            />
            <span className="text-[16px]">
              ${range.min.toFixed(2).toLocaleString()} - $
              {range.max.toFixed(2).toLocaleString()}
            </span>
          </label>
        ))}
      </div>

      <div className="flex  gap-3 mt-3 p-2 ">
        <input
          type="number"
          placeholder="Min"
          className="w-[50px] h-[40px] text-center text-[14px] border border-gray-300 rounded-md  outline-none bg-white"
        />

        <input
          type="number"
          placeholder="Max"
          className="w-[50px] text-center h-[40px] text-[14px] border border-gray-300 rounded-md outline-none bg-white"
        />
        <button className="w-24 h-[40px] bg-[#008060] hover:bg-black transition-all duration-500 text-sm rounded-lg text-white font-semibold ">
          APPLY
        </button>
      </div>
    </div>
  );
};

export default PriceFilter;
