// ProductStatusFilter.jsx

const ProductStatusFilter = () => {
  return (
    <div>
      <h2 className="text-[22px] font-bold mb-5">
        Product Status
      </h2>

      <div className="flex flex-col gap-4">
        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">In stock</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            4
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">Out of stock</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            0
          </span>
        </label>

        <label className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">On sale</p>
          </div>

          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
            1
          </span>
        </label>
      </div>
    </div>
  );
};

export default ProductStatusFilter;