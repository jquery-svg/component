import { ImSpinner2 } from "react-icons/im";
const ProductStatusFilter = (props) => {

  const {productStatus, selectedProductStatus , setSelectedProductStatus , loader} = props.data;
  return (
    <div>
      <h2 className="text-sm font-bold ">Product Status</h2>
      <div className="flex flex-col gap-2 ps-1 ">
        {
          loader ? 
                <div className="flex items-center justify-center w-full h-[300px]">
                <ImSpinner2 className="animate-spin text-5xl text-black" />
                </div>
          :
           productStatus.map((status)=>(
            <label key={status.id} className="flex items-center group hover:cursor-pointer justify-between">
          <div className="flex items-center gap-3">
            <input type="checkbox"
            className="opacity-0 group-hover:opacity-100 checked:opacity-100 transition-all duration-500 cursor-pointer"
            checked = {selectedProductStatus === status.id}
            onChange={()=>{setSelectedProductStatus(status.id)} }
            />
            <p className="text-[15px]">{status.label}</p>
          </div>
          <span className="w-5 h-4 text-xs  bg-white rounded flex items-center justify-center text-black group-hover:text-white group-hover:bg-black duration-500 transition-all ">
            {status.count}
          </span>
        </label>
          ))
        }
       
      </div>
    </div>
  );
};

export default ProductStatusFilter;
