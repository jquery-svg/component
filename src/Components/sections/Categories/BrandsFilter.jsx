import { IoSearchOutline } from "react-icons/io5";

const brands = [
  { name: "Envato", count: 3, checked: false },
  { name: "HTC", count: 3, checked: false },
  { name: "Huawei", count: 4, checked: true },
  { name: "Oculus Rift", count: 2, checked: false },
];

export default function BrandsFilter(props) {
  const {search , setSearch} = props.data

  
  return (
    <div className="w-full  bg-[#f5f5f5] p-1 ">
      <h2 className="text-sm font-semibold text-black mb-3">
        Brands
      </h2>
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Find a brand"
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
          className="w-full h-7 border border-gray-300 rounded-md bg-white px-4 pr-10 text-xs outline-none placeholder:text-gray-500"
        />

        <IoSearchOutline
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-black"
        />
      </div>
      <div className="flex flex-col gap-3 pe-10">
        {brands.map((brand, index) => (
          <div
            key={index}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked={brand.checked}
                className="w-3 h-3 accent-gray-500 cursor-pointer"
              />

              <span className="text-xs text-black">
                {brand.name}
              </span>
            </div>
            <span
              className={`min-w-[22px] h-4  flex items-center justify-center rounded text-xs font-medium ${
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
    </div>
  );
}