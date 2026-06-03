import { ImSpinner2 } from "react-icons/im";
export default function FilterByColor(props) {
  
  const {uniqueColorsName , selectedProductColor , setSelectedProductColor , loader} = props.data;

  // console.log(selectedProductColor);
  // console.log(setSelectedProductColor);
  

  return (
    <div className="w-[300px] bg-[#f3f3f3] p-1 ">
      <h2 className="text-sm font-semibold text-black mb-3">
        Filter By Color
      </h2>
      <div className="flex flex-wrap gap-3">
        {
        
        loader ? 
                <div className="flex items-center justify-center w-full h-[300px]">
                <ImSpinner2 className="animate-spin text-5xl text-black" />
                </div>
        :
            uniqueColorsName.map((color, index) => (
          <button
            key={index}
            className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center"
            onClick={()=>{setSelectedProductColor(color)}}
          >
            <span
              className="w-5 h-5 rounded-full"
              style={color === "dark"?{backgroundColor: '#333333' }: {backgroundColor: color}}
            ></span>
          </button>
        ))}
      </div>
    </div>
  );
}
