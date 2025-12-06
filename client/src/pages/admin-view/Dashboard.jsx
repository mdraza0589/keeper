import React from "react";

const Dashboard = () => {
    return (
        <div className="min-h-screen flex bg-gray-100">

            {/* Sidebar */}
            <aside className="w-64 bg-indigo-600 text-white p-6 hidden md:block">
                <h2 className="text-2xl font-bold mb-10">Dashboard</h2>
                <nav className="space-y-4 text-lg">
                    <a href="#" className="block hover:text-yellow-300">🏠 Overview</a>
                    <a href="#" className="block hover:text-yellow-300">📦 Products</a>
                    <a href="#" className="block hover:text-yellow-300">🛒 Orders</a>
                    <a href="#" className="block hover:text-yellow-300">👤 Users</a>
                    <a href="#" className="block hover:text-yellow-300">⚙️ Settings</a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6">

                {/* Top Header */}
                <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow mb-6">
                    <h1 className="text-xl font-bold">Welcome Admin 👋</h1>
                    <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                        Logout
                    </button>
                </div>

                {/* Stats Section */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h3 className="text-gray-500">Total Products</h3>
                        <p className="text-3xl font-bold mt-2 text-indigo-600">120</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <h3 className="text-gray-500">Total Orders</h3>
                        <p className="text-3xl font-bold mt-2 text-green-600">98</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow">
                        <h3 className="text-gray-500">Total Users</h3>
                        <p className="text-3xl font-bold mt-2 text-orange-600">45</p>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-200 text-gray-700">
                            <tr>
                                <th className="p-3 text-left">Order ID</th>
                                <th className="p-3 text-left">Customer</th>
                                <th className="p-3 text-left">Amount</th>
                                <th className="p-3 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b hover:bg-gray-100">
                                <td className="p-3">#001</td>
                                <td className="p-3">John Doe</td>
                                <td className="p-3">₹1200</td>
                                <td className="p-3 text-green-600 font-semibold">Delivered</td>
                            </tr>
                            <tr className="border-b hover:bg-gray-100">
                                <td className="p-3">#002</td>
                                <td className="p-3">Ayesha Khan</td>
                                <td className="p-3">₹999</td>
                                <td className="p-3 text-yellow-500 font-semibold">Pending</td>
                            </tr>
                            <tr className="hover:bg-gray-100">
                                <td className="p-3">#003</td>
                                <td className="p-3">Michael Smith</td>
                                <td className="p-3">₹2100</td>
                                <td className="p-3 text-red-500 font-semibold">Cancelled</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
