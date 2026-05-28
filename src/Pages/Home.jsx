import TestimonialOne from "../Components/testimonialOne/TestimonialOne";
import TestimonialTwo from "../Components/testimonialTwo/TestimonialTwo";
import TestimonialThree from "../Components/testimonialThree/TestimonialThree";
import TestimonialFour from "../Components/testimonialFour/TestimonialFour";
import TestimonialsFive from "../Components/testimonialFive/TestimonialFive";
import { testimoniaOne } from "../data/data1";
import { testimonialsTwo } from "../data/data2";
import { testimonialPeople } from "../data/data3";
import { testimonialData } from "../data/data4";
import Slider from "../Components/demo/Demo";
import KeyboardBanner from "../Components/sections/Hero/Hero";
import Banner from "../Components/sections/Hero/Hero";
import CategorySlider from "../Components/sections/Hero/HeroSlider";
import ShopLayout from "../Components/shop/ShopLayout";


// import CounterApp from "../Components/counterApp/CounterApp";
const Home = () => {
  return (
    <>
      {/* <TestimonialOne testimoniaOne={testimoniaOne} />
      <div className="my-20"></div>
      <TestimonialTwo data={testimonialsTwo} />
      <div className="my-20"></div>
      <TestimonialTwo data={testimonialsTwo} />
      <div className="my-20"></div>
      <TestimonialThree data={testimonialPeople} />
      <div className="my-20"></div>
      <TestimonialFour testimonialData={testimonialData} />
      <div className="my-20"></div>
      <TestimonialsFive testimonialData={testimonialData} />
      <div className="my-40"></div>
      <Slider />
      <div className="my-40"></div>
      <div className="my-40"></div> */}
      {/* <CounterApp/>  */}

   <Banner/>
  <CategorySlider/>
  <ShopLayout/>

    </>
  );
};
export default Home;
