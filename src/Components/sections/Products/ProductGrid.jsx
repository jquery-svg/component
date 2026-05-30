
import ProductsCard from "./ProductCard";
import { Fullscreen, Loader } from "lucide-react";
import { ImSpinner2 } from "react-icons/im";
import { BsGrid3X3Gap } from "react-icons/bs";
import { TfiLayoutGrid4 } from "react-icons/tfi";
import { List } from 'lucide-react';
import { useState } from "react";
const ProductGrid = (props) => {
 const {loader , erorr , filterProducts,productsHover,setProductsHover} = props.data;
 const [grid , setGrid] = useState(3);
 const [itemsPerPage, setItemsPerPage] = useState([12,24,36,48]);
 const [productsPerPage, setProductsPerPage] = useState(10);
  const [selected, setSelected] = useState("Default sorting");
  const options = [
    "Default sorting",
    "Sort by popularity",
    "Sort by average rating",
    "Sort by latest",
    "Sort by price: low to high",
    "Sort by price: high to low",
  ];

  return (
    <>
    <div className="w-full ml-auto min-h-screen bg-white p-6 border border-black">
    
      <div className="flex items-center justify-between border border-black p-4 mb-6">
    
        <div className="flex items-center gap-3">
          <div className="w-4 h-4"><BsGrid3X3Gap className="w-full h-full" onClick={(e)=>setGrid(3)} /></div>
          <div className="w-4 h-4"><TfiLayoutGrid4 className="w-full h-full" onClick={(e)=>setGrid(4)}/></div>
          <div className="w-4 h-4"><TfiLayoutGrid4 className="w-full h-full" onClick={(e)=>setGrid(5)} /></div>
          <div className="w-4 h-4"><List className="w-full h-full" onClick={(e)=>setGrid(1)}/></div>
        </div>
        <div className="flex h-9 items-center gap-4">
          <div className=" flex gap-2 border border-black px-4 py-2">
            <span className="text-[16px] font-medium text-gray-700">Show</span>
            <select className="outline-none w-10 text-[16px] bg-transparent">
              {itemsPerPage.map((item,index)=>(
                <option key={index}>{item}</option>
              ))}
            
            </select>
          </div>

          <div className="border border-black">
              <select value={selected}
                 onChange={(e) => setSelected(e.target.value)}
                className="w-[220px] h-9 p-1
                 text-[16px] border border-gray-300 rounded-md bg-white text-gray-700 outline-none cursor-pointer"
                >
               {options.map((option) => (
                   <option 
                   key={option} value={option}>{option}</option>
                ))}
                </select>
          </div>
        </div>
      </div>

      <div className={
        grid === 3 ? "grid grid-cols-3 gap-3" :
        grid === 4 ? "grid grid-cols-4 gap-3" :
        grid === 5 ? "grid grid-cols-5 gap-3":
        grid === 1 ? "grid grid-cols-1 gap-3":
        "grid grid-cols-1 gap-4"}>
      {loader ? <div className="flex items-center justify-center w-full ms-72 h-screen">
      <ImSpinner2 className="animate-spin text-5xl text-black" />
    </div> : filterProducts.length === 0 ? <div className=" relative left-80 top-40 text-3xl "><h1>NO Products</h1></div>: 
    filterProducts.map((product)=>(
              <div key={product.id}
              onMouseEnter={()=>setProductsHover(product.id)}
              onMouseLeave={()=>setProductsHover(null)}
              className="h-[450px]">
              <ProductsCard product={{product,productsHover}} />
        </div>
           ))
          }
      </div>
    </div>
    </>
  );
};

export default ProductGrid;
