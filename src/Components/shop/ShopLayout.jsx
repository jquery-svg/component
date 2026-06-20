import { useEffect,useState } from "react";
import SidebarFilters from "../layout/Sidebar/SidebarFilters";
import ProductGrid from "../sections/Products/ProductGrid";
import axios from "axios";
import CategorySlider from "../sections/Hero/HeroSlider";
import Banner from "../sections/Hero/Hero";
import { Type } from "lucide-react";
import TopNavbar from "../layout/Header/TopNavbar";
import { navbar } from "../../data/navbar";
import SigninSidebar from "../slide bar/SigninSidbar";
import Navbar from "../navbar/Navbar";

const ShopLayout = () => {
  const [products , setProducts] = useState([]);
  const [loader , setLoader] = useState(false);
  const [erorr , setErorr] = useState(false);
  const [productsHover , setProductsHover] = useState(null);
  const [categories, setCategories] = useState([]);
  const [prices , setPrices] = useState([]);
  const [Customcategories, setCustomCategories] = useState([  {
    id: 13,
    name: "Shop All",
    image: "",
    bg: "bg-white",
    text: "text-black",
    label:"All"
  },
  {
    id: 14,
    name: "New Arrivals",
    image: "",
    bg: "bg-[#dcebe3]",
    label: "NEW",
  },
  {
    id: 15,
    name: "Sale",
    image: "",
    bg: "bg-[#f3e2e2]",
    text: "text-[#d32f2f]",
    label: "SALE",
  },
  {
    id: 16,
    name: "Daily Deals",
    image:"https://xstore.8theme.com/elementor3/electronic-mega-market/wp-content/uploads/sites/4/2023/11/Image-product-5.1-min.jpg",
  },
]);
const [selectedPrice, setSelectedPrice] = useState(null);
const [selectedRating, setSelectedRating] = useState(null);
const [selectedProductStatus, setSelectedProductStatus] = useState(null);
const [selectedProductColor, setSelectedProductColor] = useState(null);
const [search, setSearch] = useState("");



  useEffect(()=>{
    
     const getProducts = async ()=>{
      try {
         setLoader(true);
         const response = await axios.get("/api/wp-json/wc/store/products");
         console.log(response.data);
         
         const filterData =  response.data.map((product)=>(
           {
             id:product.id,
             name:product.name,
             categories:product.categories,
             images:product.images,
             prices:product.prices,
             rating:product.average_rating,
             on_sale:product.on_sale,
             is_in_stock: product.is_in_stock,
             colorCategories: product.attributes[0].terms,

            }      
          ))
          const categoriesFilter = response.data[0].categories;
         
               const categoriesImages = filterData.map((productImages)=>(
                 {
                  images:productImages.images[0]
                 }
               ))
               const updateCategories = categoriesFilter.map((item,index)=>(
                {...item,image:categoriesImages[index]?.images?.src,}
               ))
               setCategories([...Customcategories,...updateCategories])
              
           const filterPrices = response.data.map((product) => {
                  const { prices, ...rest } = product.prices;

                          return {
                             ...rest,
                             ...prices,
                                        };
                                   });
               setPrices(filterPrices)   
          setProducts(filterData);
         setLoader(false);
      } catch (error) {
        console.log(erorr);
        setErorr(true);
      }
     }
     getProducts();
  },[]);

    const priceRanges = [{id: 1,min: 0,max: 5000,},
                    {id: 2,min: 5000,max: 10000,},
                    {id: 3,min: 10000,max: 15000,},
                    {id: 4,min: 15000,max: 20000,},];
 const maxPrice = products.map((item)=>((Number(item.price)))).reduce((acc , curVal)=> acc + curVal,0);
 const selectedPriceObj = priceRanges.find((rang)=> rang.id === selectedPrice);
  // const filterProducts = products.filter((product)=>{
  //   if (!selectedPriceObj) {
  //     return products
  //   }else{
  //     const price = Number(product.prices.price)
  //     return(
  //       price >= selectedPriceObj.min && price <= selectedPriceObj.max
  //     )

  //   }
    
  // })

const ProductRatingExtract  = products.map((product)=> (
  { 
    rating: Number(product.rating), 
  }
));

const productsRating = [
  { 
    id:1,
    star: 5,
    totalProducts : ProductRatingExtract.filter((product)=>product.rating === 5).length
  },
  { id:2,
    star: 4,
    totalProducts : ProductRatingExtract.filter((product)=>product.rating >= 4).length
  },
  { 
    id:3,
    star: 3,
    totalProducts : ProductRatingExtract.filter((product)=>product.rating >= 3).length
  }
]

const selectedRatingObj = productsRating.find((rating)=> rating.id === selectedRating);

// const filterByRating = products.filter((product)=>{
//   if (!selectedRatingObj) {
//     return product;
//   } else {
//     const rating = Number(product.rating);
//     // console.log(rating);
//     // console.log(selectedRatingObj)
//     return(
//       rating >= selectedRatingObj?.star
//     )
//   }
// })

// console.log(products);
 
const inStockCount = products.filter((product)=>(
       product.is_in_stock
)).length;

const outOfStockCount = products.filter((product)=>(
       product.is_in_stock !== true
)).length;

const onSale = products.filter((product)=>(
  product.on_sale
)).length;

// console.log(inStockCount);
// console.log(outOfStockCount);
// console.log(onSale);

const productStatus = [
  {
    id:1,
    label:  "In Stock",
    count : inStockCount,
     type: "inStock",
  },
  {
    id:2,
    label:  "Out of Stock",
    count : outOfStockCount,
    type: "outOfStock",
  },
  {
    id:3,
    label:  "On Sale",
    count : onSale,
    type: "onSale",
  },
]
const selectedPrductStatusObj = productStatus.find((status)=>(status.id === selectedProductStatus));

// console.log(products);
const colorData = [...products.map((product)=>([...product.colorCategories]))]

const colorName = colorData.flat()

// console.log(colorName);

const uniqueColorsName = [];

colorName.forEach(item =>{
  if (!uniqueColorsName.includes(item.slug)) {
    uniqueColorsName.push(item.slug)
  }
});

// console.log(uniqueColorsName);


const filterProducts = products.filter((product) => {

  const price = Number(product.prices.price);
  
  const rating = Number(product.rating);

 

  const matchPrice = selectedPriceObj
    ? price >= selectedPriceObj.min &&
      price <= selectedPriceObj.max
    : true;
  const matchRating = selectedRatingObj
    ? rating >= selectedRatingObj.star
    : true;

   let matchProductStatus = true;

  if (selectedPrductStatusObj) {

  if (selectedPrductStatusObj.type === "inStock") {

  matchProductStatus = product.is_in_stock;
      }

     if (selectedPrductStatusObj.type === "outOfStock") {
          matchProductStatus = !product.is_in_stock;
     }

         if (selectedPrductStatusObj.type === "onSale") {
    matchProductStatus = product.on_sale;
  }

}


let matchColor = true;

if (selectedProductColor) {

  matchColor = product.colorCategories.some((color) => {

    if (color.slug === selectedProductColor) {
      return true;
    }

  });

}

const searchPeoductsByName = product.name.toLowerCase().includes(search.toLowerCase());

       
  return matchPrice && matchRating && matchProductStatus && matchColor && searchPeoductsByName ;
  
});

// console.log(navbar);


// console.log(products);

  return (
    <> 
    <TopNavbar data={navbar}/>
      <Navbar/>
      <Banner/>
      <CategorySlider data={{categories , loader}}/>
      <div className="flex  px-10">
        <div className="w-[300px]">
          <SidebarFilters  data={{categories,loader,priceRanges,setSelectedPrice ,selectedPrice 
            , productsRating , setSelectedRating , selectedRating , 
            productStatus , selectedProductStatus , setSelectedProductStatus, 
            uniqueColorsName , selectedProductColor , setSelectedProductColor , search , setSearch }} />
        </div>

        <div className="flex-1">
          <ProductGrid  data={{filterProducts,loader,erorr,productsHover,setProductsHover}}/>
        </div>
      </div>
  
    </>
  );
};
export default ShopLayout;
