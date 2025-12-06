import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        
        {/* Logo + Info */}
        <div>
          <h2 className="text-2xl font-semibold text-white">MyBrand</h2>
          <p className="mt-3 text-sm text-gray-400">
            Modern web solutions to grow your business and brand.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-indigo-400 duration-200">Home</a></li>
            <li><a href="#" className="hover:text-indigo-400 duration-200">About</a></li>
            <li><a href="#" className="hover:text-indigo-400 duration-200">Services</a></li>
            <li><a href="#" className="hover:text-indigo-400 duration-200">Contact</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-indigo-400 duration-200">FAQ</a></li>
            <li><a href="#" className="hover:text-indigo-400 duration-200">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400 duration-200">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-indigo-400 duration-200">🌐</a>
            <a href="#" className="hover:text-indigo-400 duration-200">📘</a>
            <a href="#" className="hover:text-indigo-400 duration-200">📸</a>
            <a href="#" className="hover:text-indigo-400 duration-200">🐦</a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-5">
        © {new Date().getFullYear()} MyBrand — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
