const CategorySlider = (props) => {
  
  return (
    <div className="w-full bg-white py-10 px-16 border border-black">
      <div className=" flex items-start justify-between gap-8 overflow-x-auto">
        {props.data.map((item) => (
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