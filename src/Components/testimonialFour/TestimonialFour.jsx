import {
  FaStar,
  FaHeart,
  FaGithub,
  FaGoogle,
  FaTrophy,
  FaCheck,
  FaCircle,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { AiFillStar } from "react-icons/ai";
import { MdFavorite } from "react-icons/md";
import { Trophy, TrophyIcon } from "lucide-react";
import { BiTrophy } from "react-icons/bi";
import { FaTimesCircle } from "react-icons/fa";
import { useState } from "react";
const TestimonialFour = ({ testimonialData }) => {
  const [slide, setSlide] = useState(0);

  const leftBtn = () => {
    const prevSlide = slide + 405;
    console.log(prevSlide);

    if (prevSlide > 0) {
      setSlide(-2025);
    } else {
      setSlide(prevSlide);
    }
  };
  const rightBtn = () => {
    const nextSlide = slide - 405;
    console.log(nextSlide);

    if (slide <= -2430) {
      setSlide(0);
    } else {
      setSlide(nextSlide);
    }

    console.log(slide);
  };

  return (
    <>
      <div className="w-full flex justify-center relative bg-gray-50 py-16 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 animate__animated animate__backInLeft ">
              {testimonialData.brandName}
            </h2>
            <h3 className="text-3xl font-semibold text-gray-800 mt-2  animate__animated animate__backInRight">
              {testimonialData.sectionTitle}
            </h3>
          </div>

          <span className=" absolute z-20 left-20 top-96">
            <button className="w-10" onClick={leftBtn}>
              <FaChevronLeft size={30} />
            </button>
          </span>
          <span className=" absolute z-20 right-20 top-96">
            <button className="w-1" onClick={rightBtn}>
              <FaChevronRight size={30} />
            </button>
          </span>

          <div className="w-[1200px] h-[500px] overflow-hidden p-3">
            <div
              className="flex gap-4 transition-transform duration-500"
              style={{ transform: `translateX(${slide}px)` }}
            >
              {testimonialData.testimonials.map((data) => (
                <div
                  key={data.id}
                  className="min-w-[calc((100%-32px)/3)] bg-white rounded-2xl shadow hover:shadow-2xl animate__animated animate__fadeInUp transition-all duration-500 hover:scale-110 cursor-pointer p-6 border"
                >
                  <div className="flex justify-center -mt-4 mb-4">
                    <img
                      src={data.avatar}
                      alt="Customer"
                      className="w-20 h-20 rounded-full object-cover ring-4 ring-white"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-lg">{data.name}</h4>
                    <p className="text-amber-600 text-sm">{data.role}</p>

                    <div className="flex justify-center my-3 text-yellow-400 text-2xl">
                      {[...Array.from({ length: data.rating })].map(
                        (_, index) => (
                          <FaStar key={index} size={25} color="#FFD700" />
                        ),
                      )}
                    </div>

                    <p className="text-gray-600 text-sm italic leading-relaxed">
                      {data.quote}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-1 bg-gray-100 px-3 py-1 rounded-full text-xs">
                      {data.verified === true ? (
                        <span className="flex gap-1 items-center">
                          <FaCheck size={15} /> Verified Buyer
                        </span>
                      ) : (
                        <span className="flex gap-1 items-center">
                          <FaTimesCircle size={15} /> Not Verified Buyer
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gray-900 text-white rounded-3xl py-8 px-12 flex items-center justify-between">
            {testimonialData.stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-4xl h-8 font-bold text-amber-400">
                  {stat.id === 3 ? (
                    <span className="flex gap-2">
                      <TrophyIcon size={28} color="#FFD700" />
                      {[...Array.from({ length: stat.value })].map(
                        (empty, index) => (
                          <FaStar key={index} size={28} />
                        ),
                      )}
                    </span>
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimonialFour;
