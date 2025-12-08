import React from "react";
import Header from "../../components/header";

const CartPage = () => {
    return (
        <div className="min-h-screen">
            <Header />
            <div className=" bg-gray-100 px-6 py-10">

                <h1 className="text-3xl font-bold mb-8">Your Cart 🛒</h1>

                {/* Cart Items */}
                <div className="grid md:grid-cols-3 gap-10">

                    {/* List of items */}
                    <div className="md:col-span-2 space-y-6">
                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className="bg-white p-5 rounded-lg shadow flex gap-5 items-center"
                            >
                                {/* Product Image */}
                                <img
                                    src="https://cdn.pixabay.com/photo/2025/11/11/16/43/16-43-22-580_1280.jpg"
                                    className="w-24 h-24 object-cover rounded"
                                    alt="cart item"
                                />

                                {/* Details */}
                                <div className="flex-1">
                                    <h2 className="text-lg font-semibold">Product Name</h2>
                                    <p className="text-gray-500 text-sm mt-1">Short product description</p>

                                    {/* Quantity */}
                                    <div className="flex items-center gap-4 mt-4">
                                        <button className="bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center text-xl">
                                            -
                                        </button>
                                        <span className="text-lg font-medium">1</span>
                                        <button className="bg-gray-200 w-8 h-8 rounded-full flex items-center justify-center text-xl">
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Price and Remove */}
                                <div className="text-right">
                                    <p className="text-xl font-bold text-indigo-600">₹999</p>
                                    <button className="text-red-500 text-sm hover:underline mt-2">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Billing Summary */}
                    <div className="bg-white p-6 rounded-xl shadow-lg h-fit">
                        <h2 className="text-xl font-semibold mb-5">Order Summary</h2>

                        <div className="flex justify-between mb-3">
                            <span>Subtotal</span>
                            <span>₹1998</span>
                        </div>

                        <div className="flex justify-between mb-3">
                            <span>Delivery Charges</span>
                            <span className="text-green-600 font-semibold">Free</span>
                        </div>

                        <hr className="my-4" />

                        <div className="flex justify-between font-semibold text-lg mb-6">
                            <span>Total</span>
                            <span>₹1998</span>
                        </div>

                        {/* CTA */}
                        <button className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 duration-200">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
