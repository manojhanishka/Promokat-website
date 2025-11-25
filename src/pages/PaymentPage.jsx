import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import successAnimation from "../animations/success.json";

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  if (!state) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-red-600 text-lg font-semibold">
          No purchase information found. Please go back and select a product.
        </p>
      </div>
    );
  }

  const { product, quantity, total, fromCart, cartItems } = state;

  const handlePayment = async () => {
    try {
      const token = localStorage.getItem("access");

      if (fromCart) {
        await axios.post(
          "https://promocart-e-commerce-website.onrender.com/api/place-order/",
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      } else {
        await axios.post(
          "https://promocart-e-commerce-website.onrender.com/api/buy-now/",
          {
            product_id: product.id,
            quantity,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
      }

      setPaymentSuccess(true);
    } catch (error) {
      console.error("Payment error:", error);
      alert("Order failed. Please try again.");
    }
  };

  if (paymentSuccess) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white text-center px-4">
        <Lottie
          animationData={successAnimation}
          loop={false}
          className="w-60 h-60"
        />
        <h2 className="text-3xl font-bold text-green-600 mt-4">
          Order Placed Successfully!
        </h2>
        <p className="text-gray-600 mt-2">
          Our admin will contact you shortly.
        </p>
        <button
          onClick={() => navigate("/home")}
          className="mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-8 py-3 rounded-full shadow-md transition duration-200"
        >
          OK
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-blue-100">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
          Order Summary
        </h1>

        {fromCart ? (
          <div className="space-y-6">
            {cartItems?.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-blue-50 shadow-sm"
              >
                <div>
                  <h3 className="text-lg font-semibold text-blue-900">
                    {item.product_name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                  <p className="text-sm text-gray-600">
                    Price: ₹{parseFloat(item.product_price).toFixed(2)}
                  </p>
                </div>
                <div className="text-blue-800 font-bold text-lg">
                  ₹{item.subtotal.toFixed(2)}
                </div>
              </div>
            ))}
            <div className="text-right text-2xl font-bold text-green-700 border-t pt-4">
              Total: ₹{total.toFixed(2)}
            </div>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-6 items-center bg-blue-50 p-6 rounded-lg border shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-32 object-cover rounded-lg border"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-blue-800">
                {product.name}
              </h3>
              <p className="text-gray-600">Quantity: {quantity}</p>
              <p className="text-gray-600">Unit Price: ₹{product.price}</p>
              <p className="text-xl font-bold text-green-700 mt-2">
                Total: ₹{total.toFixed(2)}
              </p>
            </div>
          </div>
        )}

        <div className="text-center mt-10">
          <button
            onClick={handlePayment}
            className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg font-semibold px-10 py-3 rounded-full shadow-md transition duration-200"
          >
            Order Now →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
