import { useState } from "react";
import image1 from "../../assets/hipbag.png"
const Cart = () => {

   const [openCart, setOpenCart] = useState(false);

   return (

      <div>
         <button onClick={() => setOpenCart(!openCart)}className="text-2xl">🛒</button>
         
         {
            openCart && (
               <div
                  className="fixed inset-0 bg-black/30"
                  onClick={() => setOpenCart(false)}
               ></div>
            )
         }

         {/* Cart Slider */}
         <div
            className={`
               fixed top-0 right-0
               h-screen w-[350px]
               bg-white shadow-xl
               p-5
               ${openCart ? "translate-x-0" : "translate-x-full"}
            `}
         >

            {/* Top */}
            <div className="flex justify-between items-center">
               <h1 className="text-2xl font-bold">Shopping Cart</h1>
               <button onClick={() => setOpenCart(false)}>✖</button>
            </div>

            {/* Cart Items */}
            <div className="mt-8 flex flex-col gap-16">
            
               <div className="flex gap-2">
                <span className="w-[80px] h-[80px] aspect-auto object-contain"><img src={image1} alt="image1" /></span>
                <div>
                <div className="flex gap-9">
                    <h6>Throwback Hip Bag</h6>
                    <h6>$90.00</h6>
                </div>
                <div><p className="text-sm text-[#969db4]">Salman</p></div>
                <div className="flex justify-between">
                    <p className="text-sm text-[#969db4]">Qty 1</p>
                    <p className=" text-blue-800 text-sm">Remove</p>
                </div>
               </div>
            
                </div>
               <div className="flex gap-2">
                <span className="w-[80px] h-[80px] aspect-auto object-contain"><img src={image1} alt="image1" /></span>
                <div>
                <div className="flex gap-9">
                    <h6>Throwback Hip Bag</h6>
                    <h6>$90.00</h6>
                </div>
                <div><p className="text-sm text-[#969db4]">Salman</p></div>
                <div className="flex justify-between">
                    <p className="text-sm text-[#969db4]">Qty 1</p>
                    <p className=" text-blue-800 text-sm">Remove</p>
                </div>
               </div>
            
                </div>
               <div className="flex gap-2">
                <span className="w-[80px] h-[80px] border aspect-auto object-contain"><img src={image1} alt="image1" /></span>
                <div>
                <div className="flex gap-9">
                    <h6>Throwback Hip Bag</h6>
                    <h6>$90.00</h6>
                </div>
                <div><p className="text-sm text-[#969db4]">Salman</p></div>
                <div className="flex justify-between">
                    <p className="text-sm text-[#969db4]">Qty 1</p>
                    <p className=" text-blue-800 text-sm">Remove</p>
                </div>
               </div>
            
                </div>
            </div>
            
            <div className="mt-20">
               <div className="flex justify-between">
                  <h6>Subtotal</h6>
                  <h6>$262.00</h6>
               </div>
               <p className="text-sm text-[#969db4]">Shipping and taxes calculated at checkout</p>
            </div>
            <div className="w-full bg-blue-700 text-center p-2 text-white rounded mt-5 hover:bg-blue-900 transition-all duration-500"><button>Checkout</button></div>
            <div className="flex gap-1 items-center justify-center mt-3">
               <span className="text-sm text-[#969db4]">or</span>
               <span className="text-blue-900 text-sm hover:text-blue-600 transition-all duration-500 cursor-pointer">Continue Shopping</span>
               <span>-</span>
            </div>
         </div>

      </div>
   );
};

export default Cart;