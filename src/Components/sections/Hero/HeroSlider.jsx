import { ImSpinner2 } from "react-icons/im";
const CategorySlider = (props) => {
  const {loader , categories} = props.data

  
  return (
    <div className="w-full bg-white py-1 px-16">
      <div className=" flex items-start  gap-7 overflow-x-auto">
        {
         loader ? <div className="flex items-center pe-60 justify-center w-full ms-72">
               <ImSpinner2 className="animate-spin text-5xl text-black" />
             </div> :
        categories.map((item) => (
          <div
            key={item.id}
            className="min-w-[110px] flex flex-col items-center text-center cursor-pointer"
          >
   
            <div className={`w-[95px] h-[95px] rounded-full border border-gray-200 flex items-center justify-center ${item.bg || "bg-[#f7f7f7]"}`}>
              {item.label ? (
                <span className={`text-sm font-bold ${item.text}`}>
                  {item.label}
                </span>
              ) : item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[48px] h-[48px] object-contain"
                />
              ) : (
                <span className="text-[16px] font-bold text-black">ALL</span>
              )}
            </div>    
            <h3 className=" text-[14px] font-semibold text-black leading-6">
              {item.name}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySlider;