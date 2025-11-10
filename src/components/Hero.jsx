import React from "react";
import img from "../assets/img/gg.PNG";

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-between px-6 lg:px-20 py-10 bg-gradient-to-r from-[#d7e8dc] to-[#c4dbce]">
      {/* Text Section */}
      <div className="text-center md:text-left md:w-1/2 space-y-6">
        <h3 className="text-lg text-green-700 font-semibold tracking-wide">
          Fresh From Farm to Your Plate
        </h3>
        <h1 className="text-4xl lg:text-5xl font-bold text-green-900 leading-tight">
          Healthy Eating<br />
          The Organic Way
        </h1>
        <p className="text-gray-700 text-base lg:text-lg">
          Discover fresh, organic and handpicked vegetables directly from local farms to your kitchen.
        </p>
        <button className="mt-4 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition duration-300">
          Explore Menu
        </button>
      </div>

      {/* Image Section */}
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src={img}
          alt="Organic Vegetables"
          className="w-4/5 md:w-3/4 rounded-full shadow-lg border-4 border-white"
        />
      </div>
    </section>
  );
};

export default Hero;
