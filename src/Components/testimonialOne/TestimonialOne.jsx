import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

export default function TestimonialOne({testimoniaOne}) {
  return (
    <div className="py-16 px-6 bg-gray-50">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-800">
          {testimoniaOne.sectionTitle}
        </h1>
        <p className="text-sm text-gray-500 mt-2">
          {testimoniaOne.subSectionTitle}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimoniaOne.testimonials.map((data) => (
          <div
            key={data.id}
            className="group relative p-6 bg-white border border-gray-100 
            rounded-2xl shadow-sm hover:shadow-xl 
            transition-all duration-300 hover:-translate-y-2"
          >
            <div className="mb-4 text-gray-300 group-hover:text-[#e28f56] transition">
              <FaQuoteLeft size={22} />
            </div>

            <div className="text-gray-600 text-sm leading-relaxed mb-6">
              <p>
                {data.text.map((item, index) =>
                  item.type === "highlight" ? (
                    <span key={index} className="text-[#e28f56] font-medium">
                      {item.value}
                    </span>
                  ) : (
                    <span key={index}>{item.value}</span>
                  ),
                )}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-gray-100">
                <img
                  src={data.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  {data.name}
                </h3>
                <p className="text-xs text-gray-400">@{data.username}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  

    
    
    
  );
}
