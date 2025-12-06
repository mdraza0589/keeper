import React from "react";

const ProductCart = ({ item }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 p-5 cursor-pointer">

      {/* Product Image */}
      <div className="w-full h-48">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full rounded-lg object-cover"
        />
      </div>

      {/* Product Details */}
      <h2 className="text-lg font-semibold mt-4 truncate">{item.name}</h2>
      <p className="text-sm text-gray-500 mt-1">{item.company}</p>

      {/* Price */}
      <div className="mt-3">
        <span className="text-2xl font-bold text-indigo-600">₹{item.price}</span>
      </div>

      {/* Button */}
      <button
        className="mt-5 w-full cursor-pointer bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition duration-200 active:scale-95"
      >
        Add to Cart 🛒
      </button>
    </div>
  );
};

export default ProductCart;
