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
    <div className=" pb-1 pt-16">
      <h2 className="text-[22px] font-bold mb-2">All Categories</h2>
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
      <div className="flex flex-col ps-5">
        {
        props.data.loader ? 
        <div className="flex items-center justify-center w-full h-[300px]">
        <ImSpinner2 className="animate-spin text-5xl text-black" />
        </div>
        :updateData.map((item,index)=>(
          <label key={item?.id} className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <p className="text-[15px]">{item?.name}</p>
          </div>
          <span className="w-6 h-6 bg-white rounded flex items-center justify-center text-xs">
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
