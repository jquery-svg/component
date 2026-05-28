// SidebarFilters.jsx

import CategoryFilter from "../../sections/Categories/CategoryFilter";
import PriceFilter from "../../sections/Categories/PriceFilter";
import ProductStatusFilter from "../../sections/Categories/ProductStatusFilter";
import RatingFilter from "../../sections/Categories/RatingFilter";



const SidebarFilters = () => {
  return (
    <div className="w-full bg-[#F5F5F5] p-5 rounded-xl flex flex-col gap-8">
      <CategoryFilter />
      <PriceFilter />
      <RatingFilter />
      <ProductStatusFilter />
    </div>
  );
};

export default SidebarFilters;