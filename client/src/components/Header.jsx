import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="shadow-md bg-white fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600 cursor-pointer">
          MyBrand
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8">
          <Link to="/" className="text-gray-700 hover:text-indigo-500 duration-200">
            Home
          </Link>
          <Link to="/cart" className="text-gray-700 hover:text-indigo-500 duration-200">
            Cart
          </Link>
          <Link to="/projects" className="text-gray-700 hover:text-indigo-500 duration-200">
            Projects
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-indigo-500 duration-200">
            Contact
          </Link>
        </nav>

        {/* Button */}
        <Link to="/login">
          <button className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 duration-200">
            Login
          </button>
        </Link>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-3xl cursor-pointer">&#9776;</div>
      </div>
    </header>
  );
};

export default Header;
