import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";

const SocialCard = () => {
  return (
    <div className="w-[300px] bg-[#f3f3f3] p-1 font-sans">
      <div>
        <h2 className="text-sm font-semibold text-black mb-3">Social Links</h2>

        <div className="flex items-center gap-3 text-[#008080]">
          <a
            href="#"
            className="text-[24px] hover:scale-110 hover:text-black transition duration-300"
          >
            <FaFacebookF />
          </a>

          <a
            href="#"
            className="text-[24px] hover:scale-110 hover:text-black transition duration-300"
          >
            <RiTwitterXLine />
          </a>

          <a
            href="#"
            className="text-[24px] hover:scale-110 hover:text-black transition duration-300"
          >
            <FaInstagram />
          </a>

          <a
            href="#"
            className="text-[24px] hover:scale-110 hover:text-black transition duration-300"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="#"
            className="text-[24px] hover:scale-110 hover:text-black transition duration-300"
          >
            <FaYoutube />
          </a>
        </div>
      </div>

      <div className="mt-8 relative overflow-hidden rounded-[14px] group cursor-pointer">
        <img
          src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=1000&auto=format&fit=crop"
          alt="watch"
          className="w-full h-[380px] object-contain transition duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 -left-[120%] w-[70%] h-full bg-white/10 rotate-[35deg] blur-md transition-all duration-700 group-hover:left-[130%]" />
        </div>

        <div className="absolute inset-0 bg-black/35 flex flex-col items-center pt-10">
          <h1 className="text-white text-[24px] font-bold leading-none">
            Free Shipping
          </h1>

          <p className="text-white text-[20px] mt-3 font-light">
            Wearable Tech
          </p>

          <button className="mt-7 bg-[#008080] text-white text-[20px] font-medium px-7 py-3 rounded-xl hover:bg-black transition duration-300">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialCard;
