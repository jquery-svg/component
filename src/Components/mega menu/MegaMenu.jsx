import { useState } from "react";
import { HiOutlineBars3 } from "react-icons/hi2";
import { navigationZero } from "../../data/data0";
import { Link } from "react-router-dom";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
function MegaMenu() {
  const [open, setOpen] = useState(false);
  const allDepartments = navigationZero.find(
    (data) => data.label === "All Departments",
  );

  return (
    <>
      <div
        onMouseEnter={() => {
          setOpen(true);
        }}
        onMouseLeave={() => {
          setOpen(false);
        }}
      >
        <div className="flex items-center relative ">
          <button className="text-xs text font-medium  hover:bg-[#00796b] hover:text-white transition-all duration-500 flex items-center gap-5 w-[250px] h-[40px] rounded-md p-3">
            <HiOutlineBars3
              size={22}
              className="bg-[#00796b] p-1 w-[30px] text-white rounded-md text-m text font-medium"
            />
            All Departments
            <span>
              <FiChevronDown className="mt-[2px]" />
            </span>
          </button>
        </div>
        {open && (
          <div className=" p-2 pt-3  w-[240px] z-50  rounded-lg absolute animate__animated animate__fadeIn">
            <ul className=" flex justify-center gap-5 bg-white rounded-md flex-col text-m font-medium border-2 p-1 ps-2 shadow-[0px_5px_15px_rgba(0,0,0,0.35)]">
              {allDepartments.dropdown.map((link, index) => (
                <li key={index} className="hover:text-[#00796b] transition-all duration-500 cursor-pointer flex items-center">
                  <span>
                    <FiChevronRight />
                  </span>
                  <span>
                    <Link to={link.url}>{link.name}</Link>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default MegaMenu;
