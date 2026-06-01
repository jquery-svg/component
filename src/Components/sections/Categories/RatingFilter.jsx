import { FaStar } from "react-icons/fa";
const RatingFilter = (props) => {


const {productsRating , selectedRating , setSelectedRating} = props.data;

  // console.log(productsRating);
  // console.log(selectedRating);
  
  return (
    <div className="border-b border-gray-300 pb-6">
      <h2 className="text-[22px] font-bold mb-5">Filter By Rating</h2>
      <div className="flex flex-col justify-center gap-2">
        {
          productsRating.map((productStar)=>(
          <label className="flex items-center justify-between group hover:cursor-pointer" key={productStar.id}>
          <div className="flex items-center gap-3">
            <input type="checkbox" 
            checked={selectedRating == productStar.id}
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
          <div className="w-5 h-4  flex justify-center items-center  text-[0.6rem] text-black group-hover:text-white group-hover:bg-black duration-500 transition-all rounded">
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
