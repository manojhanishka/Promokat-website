import React, { useEffect, useState } from "react";
import axios from "axios";
import Lottie from "lottie-react";
import deliveryAnimation from "../animations/delivery.json";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("access");
      const response = await axios.get("https://promocart-e-commerce-website.onrender.com/api/my-orders/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(response.data.results || []);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "order received":
        return "text-green-600 bg-green-100";
      case "denied":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto min-h-screen bg-gray-50">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">
        My Orders
      </h1>

      {loading ? (
        <p className="text-center text-gray-600 text-lg">Loading...</p>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center mt-16">
          <Lottie animationData={deliveryAnimation} className="w-64 h-64" />
          <p className="text-2xl font-semibold text-gray-600 mt-4">
            No orders found.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  Order #{order.id}
                </h2>
                <span className="text-xs text-gray-500">
                  {new Date(order.created_at).toLocaleString()}
                </span>
              </div>

              <div className="mb-4">
                <p className="mb-1">
                  <strong>Status:</strong>{" "}
                  <span
                    className={`inline-block px-2 py-1 text-xs font-medium rounded ${getStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>
                </p>
                <p>
                  <strong>Total:</strong>{" "}
                  <span className="text-blue-600 font-semibold">
                    ₹{order.total_price}
                  </span>
                </p>
              </div>

              {order.items && order.items.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Items:</h3>
                  <ul className="divide-y divide-gray-200 text-sm">
                    {order.items.map((item, index) => (
                      <li
                        key={index}
                        className="py-2 flex justify-between items-center"
                      >
                        <div className="text-gray-800">{item.product_name}</div>
                        <div className="text-gray-600 text-sm">
                          Qty: {item.quantity} × ₹{item.price}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
