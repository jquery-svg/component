import { FaStar } from "react-icons/fa";
import testimonialBG from "../../assets/testimonialTwo/testimonialBG.png";


const TestimonialTwo = ({data}) => {
  return (
    <>
      <div className="relative w-full h-[750px] overflow-hidden">
        <img
          className="h-full w-full object-cover"
          src={testimonialBG}
          alt="testimonial"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-10 rounded-3xl border pb-5 border-white/10 bg-[#071120]/70 backdrop-blur-md px-16 py-10 flex justify-between items-center gap-5 shadow-2xl">
          <div className=" absolute w-full p-1 left-0 flex justify-center top-0">
            <h1 className=" text-white text-[2rem]">
              {data.sectionTitle}
            </h1>
          </div>
          <div className="absolute inset-10 px-16 mt-5 py-10 flex justify-between items-center gap-5 shadow-2xl">
            {data.testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="min-w-[400px] p-2 h-96 rounded-2xl border border-white/10 bg-[#111827]/90 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <div className="flex items-center gap-4 pb-5 border-b border-white/10">
                  <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-cyan-400/40">
                    <img
                      src={testimonial.avatar}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="text-white font-semibold text-base">
                      {testimonial.name}
                    </h3>

                    <p className="text-gray-400 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 pt-5 pb-4">
                  {[...Array.from({ length: testimonial.rating })].map(
                    (_, index) => (
                      <FaStar key={index} className="text-yellow-400 text-sm" />
                    ),
                  )}
                </div>
                <div className="pb-6">
                  <p className="text-gray-300 text-sm leading-7">
                    {testimonial.review}
                  </p>
                </div>
                <div className="flex justify-between items-center gap-4">
                  {testimonial.products.map((product, index) => (
                    <div
                      key={index}
                      className="w-[170px] h-[120px] rounded-xl bg-[#1f2937] border border-white/5 p-3 flex justify-center items-center transition-all duration-300 hover:bg-[#273449]"
                    >
                      <img
                        className="w-full h-full object-contain"
                        src={product}
                        alt=""
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TestimonialTwo;
