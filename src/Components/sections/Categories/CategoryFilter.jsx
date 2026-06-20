import { Search } from "lucide-react";
import { useState } from "react";
import { ImSpinner2 } from "react-icons/im";
const CategoryFilter = (props) => {
 const [stock , setStock] = useState([4,3,4,5,4,11,4,6,5,4]);
  const data = props.data.categories.slice(3,props.data.length);
  const updateData = data.map((item,index)=>(
    {...item,stock:stock[index]}
  ))
  return (
    <div className=" pb-1 pt-5 ">
      <h2 className="text-sm font-bold mb-2">All Categories</h2>
      <div className="relative mb-2">
        <input
          type="text"
          placeholder="Find a category"
          className="w-full h-7 border border-gray-300 rounded-lg px-4 pr-10 bg-white outline-none text-xs"
        />

        <Search
          size={18}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500"
        />
      </div>
      <div className="flex flex-col gap-2  ps-5">
        {
        props.data.loader ? 
        <div className="flex items-center justify-center w-full h-[300px]">
        <ImSpinner2 className="animate-spin text-5xl text-black" />
        </div>
        :updateData.map((item,index)=>(
          <label key={item?.id} className="flex items-center justify-between group hover:cursor-pointer">
          <div className="flex items-center gap-3">
            <input type="checkbox" 
             className="opacity-0 group-hover:opacity-100 checked:opacity-100 transition-all duration-500 cursor-pointer"
            />
            <p className="text-xs">{item?.name}</p>

          </div>
          <span className="w-5 h-4  flex justify-center items-center  text-xs text-black group-hover:text-white group-hover:bg-black duration-500 transition-all rounded">
            {item?.stock}
          </span>
        </label>
          ))
        }
        </div>
      <button className="mt-2 text-teal-600 font-medium text-sm ps-5">
        +1 more
      </button>
    </div>
  );
};

export default CategoryFilter;
