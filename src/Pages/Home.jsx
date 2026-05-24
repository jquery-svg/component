
import TestimonialOne from "../Components/testimonialOne/TestimonialOne";
import TrustedByLeaders from "../Components/testimonialThree/TestimonialThree";
import Slider from "../Components/testimonialTwo/Demo";
import TestimonialTwo from "../Components/testimonialTwo/TestimonialTwo";
import { testimonialsTwo } from "../data/data2";
import { testimonialPeople } from "../data/data3";
import { testimoniaOne } from "../data/data1";
import TestimonialSection from "../Components/testimonialTwo/DemoTwo";
import { testimonialData } from "../data/data4";
import TestimonialsFive from "../Components/testimonialFive/TestimonialFive";
const Home = () => {
  return (
    <>
      <TestimonialOne testimoniaOne={testimoniaOne} />
      <div className="my-20"></div>
      <TestimonialTwo data={testimonialsTwo} />
      <div className="my-20"></div>
      <TestimonialTwo data={testimonialsTwo} />
      <div className="my-20"></div>
      <Slider />
      <div className="my-20"></div>
      <div className="my-20"></div>
    <TrustedByLeaders data={testimonialPeople}/>
    <div className="my-40"></div>
    <TestimonialSection testimonialData = {testimonialData}/>
    <div className="my-40"></div>
    <TestimonialsFive/>
    </>
  );
};
export default Home;
