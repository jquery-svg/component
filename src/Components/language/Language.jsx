import { useState } from "react";
import { navigationZero } from "../../data/data0";
import { Link } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";

const Language = () => {
  const [openLanguage, setOpenLanguage] = useState(false);
  const languageData = navigationZero.find((data)=>(data.label === "English"))
  return (
    <>
    <div
    onMouseEnter={()=>{setOpenLanguage(true)}}
    onMouseLeave={()=>{setOpenLanguage(false)}}
    > 
    <div className="flex items-center gap-1">
      <span className=" relative">
        <button className="text-xs font-semibold">English</button>
      </span>
      <span><FiChevronDown className="mt-[4px]" /></span>
    </div>
      {openLanguage && (
          <div className="h-[100px] rounded-md w-[200px] absolute top-15 pt-1 right-64 z-50 animate__animated animate__fadeIn">
           <ul className="ps-2 pt-3 flex flex-col gap-1 h-[100%]  shadow-[0px_5px_15px_rgba(0,0,0,0.35)] rounded-md bg-white ">
            {
              languageData.dropdown.map((link , index)=>(
                <li className="hover:text-[#00796b] text-xs transition-all duration-500" key={index}>
                  <Link to={link.url}>{link.name}</Link>
                </li>
              ))
            }
           </ul>
        </div>
      )}
      </div>
    </>
  );
};
export default Language;
