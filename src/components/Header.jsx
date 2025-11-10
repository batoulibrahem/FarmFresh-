import React from "react";
import { FiSearch } from "react-icons/fi";
import { IoIosContact } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#c4dbce] shadow-md px-5 py-4 lg:px-14 md:px-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <div>
          <span className="text-2xl font-extrabold text-green-900 tracking-wide">
            FramRoot
          </span>
        </div>

        {/* Navigation + Icons */}
        <div className="hidden md:flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-gray-700 font-medium">
          <nav className="flex flex-wrap gap-6">
            <Link to="/" className="hover:text-green-600 transition duration-200 no-underline">Home</Link>
            <Link to="/menu" className="hover:text-green-600 transition duration-200 no-underline">Menu</Link>
            <Link to="/about" className="hover:text-green-600 transition duration-200 no-underline">About Us</Link>
            <Link to="/subscription" className="hover:text-green-600 transition duration-200 no-underline">Subscription</Link>
            <Link to="/recipes" className="hover:text-green-600 transition duration-200 no-underline">Recipes</Link>
            <Link to="/contact" className="hover:text-green-600 transition duration-200 no-underline">Contact</Link>
          </nav>
          <div className="flex gap-4 text-green-800 text-xl">
            <button className="hover:bg-green-500 hover:text-white p-2 rounded-full transition">
              <FiSearch />
            </button>
            <button className="hover:bg-green-500 hover:text-white p-2 rounded-full transition">
              <IoIosContact />
            </button>
            <button className="hover:bg-green-500 hover:text-white p-2 rounded-full transition">
              <FaShoppingCart />
            </button>
          </div>
        </div>

        {/* زر Shop Now للشاشات الصغيرة */}
        <div className="flex md:hidden">
          <button className="bg-green-700 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-600 transition">
            Shop Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
