import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import shoppingCartAnimation from "../animations/shopping-cart.json";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("access");
      const response = await axios.get("https://promocart-e-commerce-website.onrender.com/api/my-cart/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(response.data);
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId) => {
    try {
      const token = localStorage.getItem("access");
      await axios.delete(`https://promocart-e-commerce-website.onrender.com/api/cart/remove/${itemId}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartItems(cartItems.filter((item) => item.id !== itemId));
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

const handleBuyNow = (item) => {
  navigate("/payment", {
    state: {
      fromCart: false,
      product: {
        id: item.product_id,
        name: item.product_name,
      },
      quantity: item.quantity,
      total: parseFloat(item.product_price) * item.quantity,
    },
  });
};

  const handleBuyAll = () => {
    navigate("/payment", {
      state: {
        fromCart: true,
        cartItems,
        total,
      },
    });
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20 text-xl font-semibold text-gray-700">
        Loading your cart...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Top AppBar */}
      
      <div className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
  <h1 className="text-2xl sm:text-3xl font-bold text-orange-600">PROMOKART</h1>
  <button
    onClick={() => navigate("/my-orders")}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
  >
    Track Order
  </button>
</div>


      <div className="p-6">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center mt-20">
            <div className="w-64 h-64">
              <Lottie animationData={shoppingCartAnimation} loop={true} />
            </div>
            <p className="text-xl font-medium text-gray-600 mt-4">Your cart is empty.</p>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-sm p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                >
                  <img
                    src={item.product_image || "/images/default.jpg"}
                    alt={item.product_name}
                    className="w-28 h-28 object-cover rounded-md border"
                  />
                  <div className="flex-1">
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                      {item.product_name}
                    </h2>
                    <p className="text-sm text-gray-600">
                      Price: ₹{parseFloat(item.product_price).toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                    <p className="text-md font-medium text-gray-900 mt-1">
                      Subtotal: ₹{item.subtotal.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => handleBuyNow(item)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded font-medium"
                    >
                      Buy Now
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="border border-red-500 text-red-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded font-medium transition"
                    >
                      Remove
                    </button>
                  </div>
                  
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center mt-10 border-t pt-6">
              <div className="text-2xl font-semibold text-gray-800">
                Total: ₹{total.toFixed(2)}
              </div>
              <button
                onClick={handleBuyAll}
                className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-semibold"
              >
                Buy All Products
              </button>
            </div>
          </>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0">

 

</div>

    </div>
    
  );
};

export default Cart;
