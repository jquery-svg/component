import SidebarFilters from "../layout/Sidebar/SidebarFilters";
import ProductGrid from "../sections/Products/ProductGrid";

const ShopLayout = ()=>{
    return(
        <>
        <div className="flex gap-8  px-16">

   {/* Sidebar */}
   <div className="w-[300px] shrink-0">
      <SidebarFilters />
   </div>

   {/* Products */}
   <div className="flex-1">
      <ProductGrid />
   </div>

</div>
        </>
    )
}
export default ShopLayout;