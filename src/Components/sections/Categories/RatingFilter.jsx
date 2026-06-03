import { FaStar } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
const RatingFilter = (props) => {


const {productsRating , selectedRating , setSelectedRating , loader} = props.data;

  // console.log(productsRating);
  // console.log(selectedRating);
  
  return (
    <div className="border-b border-gray-300 pb-6">
      <h2 className="text-sm font-bold mb-5">Filter By Rating</h2>
      <div className="flex flex-col justify-center gap-2">
        {
          loader ? 
                <div className="flex items-center justify-center w-full h-[300px]">
                <ImSpinner2 className="animate-spin text-5xl text-black" />
                </div>
          : productsRating.map((productStar)=>(
          <label className="flex items-center justify-between group hover:cursor-pointer" key={productStar.id}>
          <div className="flex items-center gap-3">
            <input type="checkbox" 
          
             onChange={() => setSelectedRating(productStar.id)}
            className="opacity-0 group-hover:opacity-100 checked:opacity-100 transition-all duration-500 cursor-pointer"
            />
            <div className="flex items-center gap-1">
              {
                [...Array.from({length:productStar.star})].map((empty , index)=>(
                  <FaStar key={index} color="#008060" size={14} />
                ))
              }
            </div>
          </div>
          <div className="flex  gap-16">
           <div className="text-[0.7rem] flex justify-center items-center">{productStar.star === 5 ? 5 : `${productStar.star} & up`}</div>
          <div className="w-5 h-4  flex justify-center items-center  text-xs text-black group-hover:text-white group-hover:bg-black duration-500 transition-all rounded">
            {productStar.totalProducts}
          </div>
          </div>
        </label>
          ))
        }
      </div>
    </div>
  );
};

export default RatingFilter;
