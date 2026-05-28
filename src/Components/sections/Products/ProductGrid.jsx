import axios from "axios";
import { useEffect, useState } from "react";
import ProductsCard from "./ProductCard";

const ProductGrid = () => {
  
  const [products , setProducts] = useState([]);
  const [loader , setLoader] = useState(false);
  const [erorr , setErorr] = useState(false);

  useEffect(()=>{
    
     const getProducts = async ()=>{
      try {
         setLoader(true);
         const response = await axios.get("/api/wp-json/wc/store/products"); 
       
         const filterData =  response.data.map((product)=>(
           {
             id:product.id,
             name:product.name,
             categories:product.categories,
             images:product.images,
             prices:product.prices,
             rating:product.average_rating,
             on_sale:product.on_sale,
            }      
          ))
          
          setProducts(filterData);
         setLoader(true);
      } catch (error) {
        console.log(erorr);
        setErorr(true);
      }
     }

     getProducts();

  },[]);
   



  return (
    <div className="w-full ml-auto min-h-screen bg-white p-6 border border-black">
      {/* Top Navbar */}
      <div className="flex items-center justify-between border border-black p-4 mb-6">
        {/* Left Icons */}
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 border border-black"></div>
          <div className="w-6 h-6 border border-black"></div>
          <div className="w-6 h-6 border border-black"></div>
          <div className="w-6 h-6 border border-black"></div>
        </div>

        {/* Right Controls */}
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

      <div className="grid grid-cols-3 gap-3 border border-black">
          {
            products.map((product)=>(
              <div key={product.id} className="border border-black h-[450px]">
              <ProductsCard product={product} />
        </div>
           ))
          }
      </div>
    </div>
  );
};

export default ProductGrid;
