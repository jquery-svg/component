const categories = [
  {
    id: 1,
    title: "Shop All",
    image: "",
    bg: "bg-white",
    text: "text-black",
  },
  {
    id: 2,
    title: "New Arrivals",
    image: "",
    bg: "bg-[#dcebe3]",
    text: "text-[#2e7d32]",
    label: "NEW",
  },
  {
    id: 3,
    title: "Sale",
    image: "",
    bg: "bg-[#f3e2e2]",
    text: "text-[#d32f2f]",
    label: "SALE",
  },
  {
    id: 4,
    title: "Daily Deals",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-1-min.png",
  },
  {
    id: 5,
    title: "Audio",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-2-min.png",
  },
  {
    id: 6,
    title: "Camera & Drone",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-3-min.png",
  },
  {
    id: 7,
    title: "Cell Phones",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-4-min.png",
  },
  {
    id: 8,
    title: "Computers",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-5-min.png",
  },
  {
    id: 9,
    title: "iPad & Tablets",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-6-min.png",
  },
  {
    id: 10,
    title: "Portable Speakers",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-1-min.png",
  },
  {
    id: 11,
    title: "Portable Speakers",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-1-min.png",
  },
  {
    id: 12,
    title: "Portable Speakers",
    image:
      "https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2024/01/Image-1-min.png",
  },
];

const CategorySlider = () => {
  return (
    <div className="w-full bg-white py-10 px-16 border border-black">
      <div className=" flex items-start justify-between gap-8 overflow-x-auto border border-black">
        {categories.map((item) => (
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
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySlider;