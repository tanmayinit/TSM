import React, { useState } from "react";

const Bookings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"booking" | "orders">("booking");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Booking & Orders</h1>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-300 mb-6 text-gray-300 hover:bg-gray-800 hover:text-white">
        <button
          onClick={() => setActiveTab("booking")}
          className={`px-4 py-2 font-medium ${
            activeTab === "booking"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Bookings
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 font-medium ${
            activeTab === "orders"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-blue-600"
          }`}
        >
          Orders
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "booking" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Booking List</h2>
          <div className="space-y-4">
            <div className="border p-4 rounded-lg shadow">
              <h3 className="font-medium">Booking #B10112</h3>
              <p>Customer: Tata motors</p>
              <p>Status: Pending</p>
            </div>
            <div className="border p-4 rounded-lg shadow">
              <h3 className="font-medium">Booking #B1002</h3>
              <p>Customer: Ramdev transport</p>
              <p>Status: Confirmed</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div>
          <h2 className="text-xl font-semibold mb-4">Orders List</h2>
          <div className="space-y-4">
            <div className="border p-4 rounded-lg shadow">
              <h3 className="font-medium">Order #O2001</h3>
              <p>Transporter: KK Logistics</p>
              <p>Status: Dispatched</p>
            </div>
            <div className="border p-4 rounded-lg shadow">
              <h3 className="font-medium">Order #O2002</h3>
              <p>Transporter: Akhil Transport</p>
              <p>Status: Delivered</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bookings; 
