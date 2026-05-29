
import ProductsCard from "./ProductCard";
import { Fullscreen, Loader } from "lucide-react";
import { ImSpinner2 } from "react-icons/im";
import { BsGrid3X3Gap } from "react-icons/bs";
import { TfiLayoutGrid4 } from "react-icons/tfi";
import { List } from 'lucide-react';
const ProductGrid = (props) => {
 const {loader , erorr , products,productsHover,setProductsHover} = props.data;
  return (
    <div className="w-full ml-auto min-h-screen bg-white p-6 border border-black">
    
      <div className="flex items-center justify-between border border-black p-4 mb-6">
    
        <div className="flex items-center gap-3">
          <div className="w-4 h-4"><BsGrid3X3Gap className="w-full h-full" /></div>
          <div className="w-4 h-4"><TfiLayoutGrid4 className="w-full h-full" /></div>
          <div className="w-4 h-4"><TfiLayoutGrid4 className="w-full h-full" /></div>
          <div className="w-4 h-4"><List className="w-full h-full" /></div>
        </div>
        <div className="flex items-center gap-4">
          <div className=" flex gap-2 border border-black px-4 py-2">
            <span className="text-sm font-medium">Show</span>
            <select className="outline-none w-10 bg-transparent">
              <option>12</option>
              <option>24</option>
              <option>36</option>
              <option>48</option>
            </select>
          </div>

          <div className="border border-black px-4 py-2">Default sort...</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 ">
      {loader ? <div className="flex items-center justify-center w-full ms-72 h-screen">
      <ImSpinner2 className="animate-spin text-5xl text-black" />
    </div> : products.map((product)=>(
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
  );
};

export default ProductGrid;
