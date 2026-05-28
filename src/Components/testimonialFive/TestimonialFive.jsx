import React from "react";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";

const TestimonialsFive = ({ testimonialData }) => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-6 font-sans">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-5xl font-bold text-gray-900 tracking-tight">
          {testimonialData.sectionTitle}
        </h2>
      </div>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 relative">
          <button className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg border hidden md:block">
            <FaChevronLeft size={30} />
          </button>
          <button className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg border hidden md:block">
            <FaChevronRight size={30} />
          </button>
          {testimonialData.testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 relative"
            >
              <div className="flex justify-center -mt-2 mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img
                    src={testimonial.avatar? testimonial.avatar : null}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="text-center mb-4">
                <h4 className="font-semibold text-xl text-gray-900">
                  {testimonial.name}
                </h4>
                <p className="text-amber-600 font-medium text-sm tracking-wider">
                  {testimonial.role}
                </p>
              </div>
              <div className="flex justify-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl text-amber-400">
                    <FaStar />
                  </span>
                ))}
              </div>
              <p className="text-gray-600 text-center leading-relaxed italic mb-8 min-h-[120px]">
                "{testimonial.quote}"
              </p>

              <div className="flex justify-center">
                <div
                  className={`inline-flex items-center gap-2 text-xs px-4 py-2 rounded-full ${
                    testimonial.verified
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full ${
                      testimonial.verified ? "bg-green-500" : "bg-gray-400"
                    }`}
                  ></div>

                  {testimonial.verified ? "Verified Buyer" : "Buyer"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-20 bg-gray-900 text-white rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-400">
              {testimonialData.stats[0].value}+
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {testimonialData.stats[0].label}
            </div>
          </div>

          <div>
            <div className="text-4xl font-bold text-amber-400">
              {testimonialData.stats[1].value}
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {testimonialData.stats[1].label}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex gap-1 mb-1">
              <span className="text-2xl">🏆</span>
              {[...Array.from({ length: testimonialData.stats[2].value })].map(
                (empty, index) => (
                  <span key={index} className="text-2xl">
                    <FaStar className="text-[#E1BC38]" />
                  </span>
                ),
              )}
            </div>
            <div className="text-sm text-gray-400">
              {testimonialData.stats[2].label}
            </div>
          </div>

          <div>
            <div className="text-4xl font-bold text-amber-400">
              {testimonialData.stats[3].value}
            </div>
            <div className="text-sm text-gray-400 mt-1">
              {testimonialData.stats[3].label}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsFive;
