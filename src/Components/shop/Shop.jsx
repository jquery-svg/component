import { useState } from "react";
import { navigationZero } from "../../data/data0";
import { FiChevronDown } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
const Shop = () => {
  const shopData = navigationZero.find((data) => data.label === "Shop");
  const [openShop, setOpenShop] = useState(false);
  const [textBlack, setTextBlack] = useState("");
  const [lists, setList] = useState([
    "20% off and over - Final Sale",
    "Up to 20% off Mobile & PC Accessories",
    "Extra 30% off Smart Watch",
    "Up to 35% off Refrigerator & Appliances",
  ]);

  return (
    <>
      <div
        onMouseEnter={() => {
          setOpenShop(true);
        }}
        onMouseLeave={()=>{setOpenShop(false)}}
   
      >
        <div className="flex items-center gap-1 ">
        <span className=" relative">
          <button>Shop</button>
        </span>
        <span>
           <FiChevronDown className="mt-[2px]" />
        </span>
        </div>
        {openShop && (
          <div className=" h-[600px] w-[90%] absolute top-24 left-16 z-50 pt-10  ">
            <div className="h-[100%] w-[100%] bg-white flex justify-between pe-3 animate__animated animate__fadeIn">
              <div>
                <ul class="space-y-4 ps-5">
                  <li>
                    <h3 class="font-semibold flex items-center gap-1">
                      <span className="text-black">Hot Deals</span>
                      <span class="bg-pink-600 text-white text-[10px] px-1 rounded">
                        HOT
                      </span>
                    </h3>
                  </li>
                  {lists.map((list, index) => {
                    return (
                      <li
                        onMouseEnter={() => setTextBlack(index)}
                        onMouseLeave={() => setTextBlack("")}
                        style={{
                          color: `${index == textBlack ? "blue" : "black"}`,
                        }}
                        key={index}
                      >
                        {list}
                      </li>
                    );
                  })}
                  <li>
                    <button class="border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-600 hover:text-white duration-300">
                      All Campaigns →
                    </button>
                  </li>
                </ul>
              </div>

          
              <div>
                <div>
                  <h4 className="text-black">{shopData.title}</h4>
                </div>
                <div className="flex p-2 gap-3">
                  {shopData.products.map((product) => (
                    <div className="" key={product.id}>
                      <div className=" relative w-[300px] h-[300px] object-contain">
                        <img
                          src={product.images[0]}
                          alt="homePod"
                          className=" absolute transition-all duration-500 ease-in-out hover:scale-110"
                        />
                      </div>
                      <div>
                        <p className="text-sm">{product.category}</p>
                      </div>
                      <div>
                        <h6 className="text-black">{product.name}</h6>
                      </div>
                      <div class="flex items-center gap-1 text-[#00796b]">
                        {
                          [...Array.from({length:product.rating})].map((emty,index)=>(
                            <FaStar key={index}/>
                          ))
                        }
                      </div>
                      <div>${product.price}.00</div>
                    </div>
                  ))}
                </div>
          
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default Shop;
