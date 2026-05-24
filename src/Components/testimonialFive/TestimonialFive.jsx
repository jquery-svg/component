import React from "react";

const TestimonialsFive = () => {
  const testimonials = [
    {
      id: 1,
      name: "Customer",
      role: "Verified Buyer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote:
        "The end and oney net waltey out monpy mind care writ she leed potnr to prdhate, and oup how walore o fa purchase.",
      verified: true,
    },
    {
      id: 2,
      name: "Customer",
      role: "Verified Buyer",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote:
        "The end and oney net waltey out monpy mind care writ she leed potnr to prdhate, and oup how walore o fa purchase.",
      verified: true,
    },
    {
      id: 3,
      name: "Customer",
      role: "Verified Buyer",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      quote:
        "The end and oney net waltey out monpy mind care writ she leed potnr to prdhate, and oup how walore o fa purchase.",
      verified: true,
    },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 px-6 font-sans">
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <div className="inline-block bg-white px-6 py-2 rounded-full shadow-sm border mb-4">
          <span className="text-sm font-medium tracking-widest text-gray-600">
            TERO HERO
          </span>
        </div>
        <h2 className="text-5xl font-bold text-gray-900 tracking-tight">
          What Our Happy Customers Say
        </h2>
      </div>

      {/* Testimonials Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Navigation Arrows (static) */}
          <button className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg border hidden md:block">
            ←
          </button>
          <button className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white rounded-full p-3 shadow-lg border hidden md:block">
            →
          </button>

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 relative"
            >
              {/* Profile Image */}
              <div className="flex justify-center -mt-2 mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Name and Role */}
              <div className="text-center mb-4">
                <h4 className="font-semibold text-xl text-gray-900">
                  {testimonial.name}
                </h4>
                <p className="text-amber-600 font-medium text-sm tracking-wider">
                  {testimonial.role}
                </p>
              </div>

              {/* Stars */}
              <div className="flex justify-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-2xl text-amber-400">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-600 text-center leading-relaxed italic mb-8 min-h-[120px]">
                "{testimonial.quote}"
              </p>

              {/* Verified Badge */}
              <div className="flex justify-center">
                <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 text-xs px-4 py-2 rounded-full">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  Verified Buyer
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-6xl mx-auto mt-20 bg-gray-900 text-white rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-amber-400">10,000+</div>
            <div className="text-sm text-gray-400 mt-1">Happy Customers</div>
          </div>

          <div>
            <div className="text-4xl font-bold text-amber-400">2.9/5</div>
            <div className="text-sm text-gray-400 mt-1">Review Ratings</div>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex gap-1 mb-1">
              <span className="text-2xl">🏆</span>
              <span className="text-2xl">⭐</span>
              <span className="text-2xl">⭐</span>
              <span className="text-2xl">⭐</span>
            </div>
            <div className="text-sm text-gray-400">Trust</div>
          </div>

          <div>
            <div className="text-4xl font-bold text-amber-400">4.9/5</div>
            <div className="text-sm text-gray-400 mt-1">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsFive;
