import  {FiHeart} from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
const FavoritesContent = (props) => {
  const {open , setOpen} = props.data;



  
  return (
    <>
    <div className={`fixed top-0 right-0 h-screen w-[350px] bg-[#FFFFFF] text-black transition-all duration-500 ${open === "Favorites" ? " opacity-100 translate-x-0": " opacity-0 translate-x-80"} z-50`}>
       <button className="flex justify-center items-center text-black absolute -left-10 top-5 bg-[#FFFFFF] rounded-full w-7 h-7"
           onClick={()=> setOpen(null)}><IoCloseOutline className="text-xl text-[#4B4B4B]" /></button>
      <div className="flex items-center justify-center gap-2 border-b border-gray-300 py-5">
        <FiHeart className="text-2xl" />
        <h1 className="text-sm font-medium uppercase">
          FAVORITES
        </h1>
      </div>
      <div className="flex flex-col items-center justify-center gap-5 py-10 px-5">
        <p className="text-gray-600 text-xs text-center">
          No products in the wishlist.
        </p>
        <button className="bg-[#00796B] text-xs text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#00695C] transition-all duration-300">
          RETURN TO SHOP
        </button>
      </div>
    </div>
    </>
  );
};

export default FavoritesContent;