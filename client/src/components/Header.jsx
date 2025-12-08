import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/common/user";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token, user } = useSelector((state) => state.user);

  const handleLogout = () => {
    const confirmToLogout = confirm("Do you want to logout")
    if (confirmToLogout) {
      dispatch(logout());
      navigate("/login");
    }
  };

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

          {!token ? (
            <Link to="/login" className="text-gray-700 hover:text-indigo-500 duration-200">
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 duration-200"
            >
              Logout
            </button>
          )}

          <Link to="/contact" className="text-gray-700 hover:text-indigo-500 duration-200">
            Contact
          </Link>
        </nav>

        {/* Auth Button Right Side */}
        {!token ? (
          <Link to="/login">
            <button className="hidden md:block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 duration-200">
              Login
            </button>
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="hidden md:block bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 duration-200"
          >
            Logout
          </button>
        )}

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-3xl cursor-pointer">&#9776;</div>
      </div>
    </header>
  );
};

export default Header;
