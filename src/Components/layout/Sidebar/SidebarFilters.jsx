import BrandsFilter from "../../sections/Categories/BrandsFilter";
import CategoryFilter from "../../sections/Categories/CategoryFilter";
import FilterByColor from "../../sections/Categories/FilterByColor";
import PriceFilter from "../../sections/Categories/PriceFilter";
import ProductStatusFilter from "../../sections/Categories/ProductStatusFilter";
import RatingFilter from "../../sections/Categories/RatingFilter";
import SocialCard from "../../sections/Categories/SocialLinks";
import SocialLinks from "../../sections/Categories/SocialLinks";

const SidebarFilters = (props) => {

  
  return (
    <div className="w-full bg-[#F5F5F5] p-3 rounded-xl flex flex-col gap-3">
      <CategoryFilter data={props.data} />
      <PriceFilter data={props.data} />
      <RatingFilter data={props.data} />
      <ProductStatusFilter data={props.data} />
      <FilterByColor data={props.data}/>
      <BrandsFilter data={props.data}/>
      <SocialCard/>
    </div>
  );
};

export default SidebarFilters;