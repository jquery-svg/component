import React from "react";

const SocialLinks = () => {
  return (
    <div className="max-w-md mx-auto bg-white overflow-hidden">
      <div className="px-6 py-4 border-b">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Social Links
        </h2>
        <div className="flex gap-6 text-[#0A66C2]">
          <a href="#" className="hover:text-blue-700 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" className="hover:text-black transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H0l8.597-9.824L0 1.153h7.594l5.243 6.932L18.901 1.153zM17.61 20.644h1.822L6.486 3.155H4.51L17.61 20.644z" />
            </svg>
          </a>
          <a href="#" className="hover:text-pink-600 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.849.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.982-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.2-4.359-2.62-6.78-6.98-6.98C15.667.014 15.259 0 12 0z" />
            </svg>
          </a>
          <a href="#" className="hover:text-blue-700 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.447 20.452H16.89v-5.57c0-1.328-.027-3.037-1.852-3.037-1.854 0-2.135 1.446-2.135 2.942v5.665H9.356V9.075h3.492v1.563h.049c.486-.92 1.672-1.89 3.443-1.89 3.683 0 4.36 2.424 4.36 5.57v6.134zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063-2.063 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.556V9.075h3.563v11.377zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
            </svg>
          </a>
          <a href="#" className="hover:text-red-600 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12 9.545 15.568z" />
            </svg>
          </a>
        </div>
      </div>
      <div className="relative bg-black text-white overflow-hidden">
        <div className="relative h-[420px]">
          <img
            src="/api/placeholder/400/420"
            alt="Smartwatch on wrist"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80"></div>
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-8">
            <div className="mb-8">
              <h3 className="text-4xl font-bold tracking-tight">
                Free Shipping
              </h3>
              <h3 className="text-4xl font-bold tracking-tight -mt-1">
                Wearable Tech
              </h3>
            </div>
            <button className="bg-emerald-600 hover:bg-emerald-700 transition-colors text-white font-medium px-8 py-3 rounded-full text-sm tracking-wider uppercase">
              Shop Now
            </button>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-72">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
              alt="Smartwatch"
              className="drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
