import React from "react";

const Account = () => {

    const user = {
        name: "Zue",
        email: "ZueZue@gmail.com",
        
    };

    const orders = [
        { id: 1, product: " Dress", date: "2025-10-10", status: "Delivered" },
        { id: 2, product: "Set Top&Skirt", date: "2025-10-12", status: "Processing" },
    ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Account</h1>

      
      <section className="bg-white p-6 rounded-xl shadow-md mb-8 flex items-center gap-6">
        <img
          src="https://i.pinimg.com/1200x/6a/fc/5c/6afc5c43a5050054d7482202e3b75239.jpg"
          alt="User Avatar"
          className="h-24 w-24 rounded-full border-2 border-pink-500 object-cover"
        />
        <div>
          <h2 className="text-xl font-semibold text-gray-700">{user.name}</h2>
          <p className="text-gray-500">{user.email}</p>
          <button className="mt-3 px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600 transition">
            Edit Profile
          </button>
        </div>
      </section>

      {/* Orders Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Orders</h2>
        <div className="bg-white shadow-md rounded-xl p-6">
          {orders.length === 0 ? (
            <p className="text-gray-500">You have no orders yet.</p>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="flex justify-between items-center border-b pb-2 last:border-b-0"
                >
                  <span className="font-medium text-gray-700">{order.product}</span>
                  <span className="text-gray-500">{order.date}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      
      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Account Settings</h2>
        <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
          <button className="w-full text-left px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition">
            Change Password
          </button>
          <button className="w-full text-left px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200 transition">
            Manage Addresses
          </button>
          <button className="w-full text-left px-4 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition">
            Delete Account
          </button>
        </div>
      </section>
    </div>
  );
};

export default Account;
