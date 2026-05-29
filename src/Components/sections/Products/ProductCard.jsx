import React from "react";
import { ShoppingCart, Heart, MessageCircle, Eye } from "lucide-react";
import { FaStar } from "react-icons/fa";
const ProductsCard = (props) => {
  const { product, productsHover } = props.product;
  return (
    <>
      <div className=" w-full h-full">
        <div>
          <div className=" group relative w-full h-[300px]">
            <img
              src={product.images?.[0]?.src}
              alt={product?.name}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
            />
            <img
              src={product.images?.[1]?.src}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            {productsHover === product.id ? (
              <div className=" absolute top-28 px-5 left-12 z-10 flex justify-between items-center w-[200px] h-auto ">
                <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex justify-center items-center shadow-xl hover:scale-110 transition">
                  <Heart
                    size={20}
                    className="text-red-500"
                    fill="currentColor"
                  />
                </div>
                <div className="w-8 h-8 rounded-full flex justify-center bg-white/90 backdrop-blur-sm items-center shadow-xl hover:scale-110 transition">
                  <MessageCircle size={20} className="text-gray-700" />
                </div>
                <div className="bg-white/90 backdrop-blur-sm w-8 h-8 rounded-full flex justify-center items-center shadow-xl hover:scale-110 transition">
                  <Eye size={20} className="text-gray-700" />
                </div>
              </div>
            ) : null}
          </div>
          <div className="pt-5 ps-3 flex justify-center gap-1 items-start flex-col">
            <p className="text-[15px] text-[#91837c]">Smart Home</p>
            <h4 className=" text-sm ">{product.name}</h4>
            <div className="flex">
              {[...Array.from({ length: product.rating })].map(
                (empty, index) => (
                  <span key={index}>
                    <FaStar className=" text-[#00796B]" />
                  </span>
                ),
              )}
            </div>
            <div className="flex gap-2">
              <span className="text-[15px] text-[#91837c]">$149.70</span>
              <span className="text-[15px] text-[#91837c]">$130.00</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default ProductsCard;
