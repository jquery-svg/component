import { useState } from "react";
import { FiUser } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import { TiTick } from "react-icons/ti";
import ComparisonContent from "./ComparisonContent";
import FavoritesContent from "./FavoritesContent";
import CartContent from "./CartSidebar";
const SigninSidebar = (props)=>{
   const {open , setOpen} =  props.data;

  const [togle , setTogle ] = useState("login");
  return (
<>
      {
   open && (
     <div
       className="fixed inset-0 bg-black/20 z-40"
       onClick={() => setOpen(null)}
     ></div>
   ) }



    <div className={`fixed top-0 right-0 h-screen w-[350px] bg-[#FFFFFF] text-black transition-all duration-500 ease-in-out ${open === "Sign In" ? " opacity-full translate-x-0": " opacity-0 translate-x-full"} z-50`}>
    <button className="flex justify-center items-center text-black absolute -left-10 top-5 bg-[#FFFFFF] rounded-full w-7 h-7"
     onClick={()=> setOpen(null)}><IoCloseOutline className="text-xl text-[#4B4B4B]" /></button>
    <div className="flex justify-center items-start mt-5"><span><FiUser/></span><h6 className="text-sm">SIGN IN</h6></div>
    <div className="flex flex-col px-3 py-4 gap-1 pb-0">
      <div className="flex justify-between items-start px-12 ">
        <span><button className={`text-xs font-sans ${togle === "login" ? "text-black": "text-gray-400"}`} onClick={()=>setTogle("login")}>LOGIN</button></span>
        <span><button className={`text-xs font-sans ${togle === "register" ? "text-black": "text-gray-400"}`} onClick={()=>setTogle("register")}>REGISTER</button></span>
      </div>
        <div className="relative w-full h-[2px] bg-gray-300 mt-2">
  <div
    className={`absolute top-0 h-full w-1/2 bg-black transition-all duration-300 ${
      togle === "login" ? "left-0" : "left-1/2"
    }`}
  ></div>

</div>
    </div>

{
  togle === "login" ? (

    <form className="w-full flex flex-col gap-3 px-3">
      <div className="px-1 py-1">
        <label className="text-xs font-semibold text-[#777777]">Username or email *</label>
        <input type="text" className="w-full rounded-md mt-1 border border-gray-300 px-3  outline-none focus:border-black"/>
      </div>
      <div className="px-1 py-1">
        <label className="text-xs font-semibold text-[#777777]">Password *</label>
        <input type="password" className="w-full rounded-md mt-1 border border-gray-300 px-3  outline-none focus:border-black"/>
      </div>
      <div className="flex items-center">
        <input type="checkbox" className="w-3" /><span className="text-xs font-semibold text-[#777777] ms-1">Remember me</span>
      </div>
      <button className="w-full h-9 text-sm bg-black text-white rounded-md hover:bg-[#00796B] transition-all duration-500">LOGIN</button>
    </form>

  ) : (

    <form className="w-full flex flex-col gap-3 px-3">
      <div className="px-1 py-1">
        <label className="text-xs font-semibold text-[#777777]">
          Email address *
        </label>
        <input type="email" className="w-full rounded-md mt-1 border border-gray-300 px-3  outline-none focus:border-black"/>
      </div>
      <div className="px-1 py-1">
        <label className="text-xs font-semibold text-[#777777]">Password *</label>
        <input type="password"className="w-full rounded-md mt-1 border border-gray-300 px-3  outline-none focus:border-black"/>
      </div>
      <button className="w-full h-9 text-sm bg-black text-white rounded-md hover:bg-[#00796B] transition-all duration-500">REGISTER</button>
    </form>

  )
}
          {
            togle === "login"? <div className="flex justify-center items-center pt-3"><p className="text-xs text-[#6e6e6e]">Lost your password?</p></div>
            : <div className="p-4">
              <h1 className=" font-semibold text-sm">Sign up today and you will be able to:</h1>
              <ul className="text-[#777777] text-[0.6rem] flex flex-col gap-2 mt-2">
                <li className="flex  items-center"><span><TiTick className="w-3 text-lg"/></span>Quick checkout for seamless shopping expirence</li>
                <li className="flex  items-center"><span><TiTick className="w-3 text-lg"/></span>Stay up-to-date with order tracking </li>
                <li className="flex  items-center"><span><TiTick className="w-3 text-lg"/></span>Simply record keeping with purchase history</li>
              </ul>
           </div>
          }
        </div>

        

<ComparisonContent data={{open,setOpen}}/>
<FavoritesContent data={{open,setOpen}}/>
<CartContent data={{open,setOpen}}/>





</>
  );
}
export default SigninSidebar;