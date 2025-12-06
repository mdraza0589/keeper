import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "../../components/header";
import ProductCart from "../../components/ProductCart";
import Footer from "../../components/Footer";
import { fetchProducts } from "../../../server/product-api";

const Homepage = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  useEffect(() => {
    if (products.length > 0) {
      console.log("Updated Products:", products);
    }
  }, [products]);

  
  return (
    <div className="bg-gray-50">
      <Header />

      <section className="mt-20 px-6 py-16 text-center text-white bg-linear-to-r from-indigo-500 to-purple-600">
        <h1 className="text-4xl md:text-6xl font-bold">Welcome to My Store 🛍️</h1>
        <p className="mt-4 text-lg text-gray-200 max-w-2xl mx-auto">
          Get the best products at exclusive prices. Fast delivery and premium quality.
        </p>
        <button className="mt-6 bg-white text-indigo-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-200 duration-200">
          Shop Now
        </button>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">🔥 Trending Products</h2>

        {loading && <p className="text-center text-blue-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products?.map((item) => (
            <ProductCart key={item._id} item={item} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Homepage;
