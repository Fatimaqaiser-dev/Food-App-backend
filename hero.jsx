import React from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex items-center px-5 md:px-12 py-10">

      <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10">

        
        <div className="w-full md:w-1/2 text-center md:text-left">

          <h1 className="text-red-600 italic font-bold text-4xl md:text-6xl leading-tight">
            Hungry? <br />
            You're in the <br />
            Right Place
          </h1>

          <p className="text-gray-700 text-sm md:text-lg mt-6 leading-relaxed max-w-xl mx-auto md:mx-0">
            Fresh and tasty meals delivered straight to your doorstep in just a few clicks.
            Enjoy every bite with rich flavors made to satisfy your cravings.
          </p>

          <button
            onClick={() => navigate("/menu")}
            className="bg-red-600 text-white font-semibold mt-8 py-3 px-8 rounded-lg hover:bg-red-700 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Order Now
          </button>

        </div>

    
       <div className="bg-white flex items-center justify-center">
  <img
    src="homeP.jpg"
    alt="Food"
    className="w-64 h-64 md:w-96 md:h-96 object-contain animate-[spin_12s_linear_infinite]"
  />
</div>

      </div>

    </div>
  );
}

export default Hero;
