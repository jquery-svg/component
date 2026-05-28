
import React from 'react';
export default function Testimonialthree({data}) {
  return (
    <div className="w-full py-20 bg-gradient-to-b from-zinc-50 to-white overflow-hidden ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative flex flex-col items-center">

          {/* Floating Images */}
          <div className="relative w-full h-[520px] mb-16">

            <div className="absolute left-[5%] top-[30%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[0].image}
                alt={data[0].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute left-[18%] top-[8%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-20">
              <img
                src={data[1].image}
                alt={data[1].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-[57%] top-[30%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-30">
              <img
                src={data[2].image}
                alt={data[2].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-[44%] top-[8%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[3].image}
                alt={data[3].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute left-[5%] top-[72%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[4].image}
                alt={data[4].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute left-[18%] top-[50%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-30">
              <img
                src={data[5].image}
                alt={data[5].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-[31%] top-[30%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-20">
              <img
                src={data[6].image}
                alt={data[6].name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute right-[18%] top-[8%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[7].image}
                alt={data[7].name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-[18%] top-[50%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[8].image}
                alt={data[8].name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-[5%] top-[30%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[9].image}
                alt={data[9].name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute right-[5%] top-[72%] w-28 h-32 md:w-36 md:h-40 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-300 hover:scale-105 z-10">
              <img
                src={data[9].image}
                alt={data[9].name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="max-w-2xl mx-auto text-center relative z-40">

            <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-1.5 shadow-sm border border-zinc-100 mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>

              <span className="text-sm font-semibold tracking-wider text-zinc-600 uppercase">
                Testimonials
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-zinc-900 leading-tight tracking-tighter mb-6">
              Trusted by leaders
              <br />
              from various industries
            </h2>

            <p className="text-xl text-zinc-600 max-w-md mx-auto mb-10 leading-relaxed">
              Learn why professionals trust our solutions to complete their
              customer journeys.
            </p>

            <button
              className="group inline-flex items-center gap-3 bg-zinc-900 hover:bg-black text-white font-semibold text-lg px-10 py-4 rounded-2xl transition-all duration-300 active:scale-95 shadow-xl shadow-zinc-900/30"
              onClick={() => window.alert("Navigating to success stories...")}
            >
              Read Success Stories

              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </button>

            <div className="flex items-center justify-center gap-8 mt-16 opacity-75">
              <div className="text-xs uppercase tracking-widest text-zinc-500 font-mono">
                Featured in
              </div>

              <div className="flex gap-8 text-zinc-400">
                <span className="font-semibold">Forbes</span>
                <span className="font-semibold">TechCrunch</span>
                <span className="font-semibold">CNBC</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
} 