import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
const MainLayout = ()=>{
    const [openSlide , setOpenSlide ] = useState(300);
console.log(openSlide);

    

    return(
        <>
         <div className={` w-full h-full  grid  grid-cols-[${openSlide}px_1fr]  transition-all duration-500 opacity-100 z-50 border border-black`}>
           <div>
            <Sidebar/>
           </div>
           <div className=" relative top-0 left-0 z-50 bg-white border border-black ">
            <Navbar data={{openSlide, setOpenSlide}}/>
            <Outlet/>
           </div>
         </div>

        </>
    )
}
export default MainLayout;