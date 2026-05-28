// PriceFilter.jsx

const PriceFilter = () => {
  return (
    <div className="border-b border-gray-300 pb-6">
      <h2 className="text-[22px] font-bold mb-5">
        Filter By Price
      </h2>

      <div className="flex flex-col gap-4">
        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <p className="text-[15px]">$0 - $500.00</p>
        </label>

        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <p className="text-[15px]">$500.00-$1,000.00</p>
        </label>

        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <p className="text-[15px]">$1,000.00-$1,500.00</p>
        </label>

        <label className="flex items-center gap-3">
          <input type="checkbox" />
          <p className="text-[15px]">$1,500.00-$2,000.00</p>
        </label>
      </div>

      {/* Min Max */}
      <div className="flex gap-3 mt-5">
        <input
          type="text"
          placeholder="Min"
          className="w-full h-[42px] border border-gray-300 rounded-md px-3 outline-none bg-white"
        />

        <input
          type="text"
          placeholder="Max"
          className="w-full h-[42px] border border-gray-300 rounded-md px-3 outline-none bg-white"
        />
      </div>

      <button className="w-full h-[45px] bg-[#008060] rounded-lg text-white font-semibold mt-4">
        APPLY
      </button>
    </div>
  );
};

export default PriceFilter;