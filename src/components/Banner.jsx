import React from "react";
import { Link } from "react-router-dom";
import { Truck, Star, Sparkles } from "lucide-react";

const Banner = () => {
  return (
    <section className="relative w-full">
      
      <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px]">
        <img
          src="/banner.jpg"
          alt="The-Fairy Banner"
          className="w-full h-full object-cover"
        />

        
        <div className="absolute inset-0"></div>

        
        <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-6 md:px-16 lg:px-24">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-lg drop-shadow-lg">
            Where Style Meets Confidence!!!
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-6 max-w-md drop-shadow-md">
            Explore a curated collection of chic, modern outfits designed to
            empower women to express their individuality, embrace elegance, and
            feel confident every day.
          </p>
          <Link
            to="/shop"
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-3 rounded-full transition"
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Feature  */}
      <div className="bg-white py-12 px-6 md:px-16 lg:px-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="flex flex-col items-center">
          <Truck className="w-10 h-10 text-pink-500 mb-3" />
          <h3 className="font-semibold text-lg text-gray-800">
            Free Shipping
          </h3>
          <p className="text-gray-500 text-sm">
            Enjoy free delivery on all orders above $50.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Star className="w-10 h-10 text-pink-500 mb-3" />
          <h3 className="font-semibold text-lg text-gray-800">
            Top Quality
          </h3>
          <p className="text-gray-500 text-sm">
            Our pieces are crafted with premium materials for lasting elegance.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <Sparkles className="w-10 h-10 text-pink-500 mb-3" />
          <h3 className="font-semibold text-lg text-gray-800">
            New Arrivals Weekly
          </h3>
          <p className="text-gray-500 text-sm">
            Stay trendy with our fresh, fashionable collections.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Banner;
