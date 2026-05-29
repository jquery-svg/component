import { IoSearchOutline } from "react-icons/io5";

const brands = [
  { name: "Envato", count: 3, checked: false },
  { name: "HTC", count: 3, checked: false },
  { name: "Huawei", count: 4, checked: true },
  { name: "Oculus Rift", count: 2, checked: false },
];

export default function BrandsFilter() {
  return (
    <div className="w-[300px] bg-[#f5f5f5] p-5">
      
      {/* Heading */}
      <h2 className="text-[20px] font-semibold text-black mb-5">
        Brands
      </h2>

      {/* Search Input */}
      <div className="relative mb-5">
        <input
          type="text"
          placeholder="Find a brand"
          className="w-full h-10 border border-gray-300 rounded-md bg-white px-4 pr-10 text-[16px] outline-none placeholder:text-gray-500"
        />

        <IoSearchOutline
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[20px] text-black"
        />
      </div>

      {/* Brand List */}
      <div className="space-y-3">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-between"
          >
            
            {/* Left Side */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked={brand.checked}
                className="w-4 h-4 accent-gray-500 cursor-pointer"
              />

              <span className="text-[16px] text-black">
                {brand.name}
              </span>
            </div>

            {/* Count */}
            <span
              className={`min-w-[24px] h-6 flex items-center justify-center rounded text-[13px] font-medium ${
                brand.checked
                  ? "bg-gray-400 text-white"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {brand.count}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Border */}
      <div className="border-b border-gray-300 mt-8"></div>
    </div>
  );
}