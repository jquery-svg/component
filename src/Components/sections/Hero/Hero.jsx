const Banner = () => {
  return (
    <div className="w-full h-[600px] bg-[#f3f3f3] py-28 px-16 border border-black">
      <div className="relative max-w-7xl mx-auto bg-[#007f73] rounded-xl  h-[340px] flex items-center px-16">
        <div className="w-1/2 text-white z-10">
          <p className="text-1xl font-medium mb-4">
            Find the right keyboard for you
          </p>
          <div>
            <h1 className="text-3xl font-bold leading-tight">
              Keyboards That Have
            </h1>
            <h1 className="text-3xl font-bold leading-tight mb-6">
              You Covered.
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <p className=" text-sm font-semibold uppercase">Now On Sale</p>

              <h2 className="text-3xl font-bold text-yellow-400">45% Flat</h2>
            </div>
            <button className="bg-black text-white px-8 py-4 rounded-xl  font-semibold hover:bg-gray-900">
              Shop Now
            </button>
          </div>
        </div>
        <div className="absolute z-30 right-12 bottom--12">
          <img
            src="https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2023/11/Image-min.png"
            alt="keyboard"
            className="w-[650px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
