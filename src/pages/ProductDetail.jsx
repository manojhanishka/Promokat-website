import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const [feedbacks, setFeedbacks] = useState([]);
const [newFeedback, setNewFeedback] = useState("");
const [userId, setUserId] = useState(null);


  const token = localStorage.getItem("access");
  const fetchUserProfile = async () => {
  if (!token) return;
  try {
    const res = await axios.get("https://promocart-e-commerce-website.onrender.com/api/user/profile/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setUserId(res.data.id); // assuming the API returns { id, name, ... }
  } catch (error) {
    console.error("Error fetching user profile:", error);
  }
};


  const fetchProduct = async () => {
    try {
      const response = await axios.get(`https://promocart-e-commerce-website.onrender.com/api/products/${id}/`);
      setProduct(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCartCount = async () => {
    if (!token) return;

    try {
      const response = await axios.get("https://promocart-e-commerce-website.onrender.com/api/cart/count", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCartCount(response.data.count);
    } catch (error) {
      console.error("Error fetching cart count:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
    fetchCartCount();
  }, [id]);

  const fetchFeedbacks = async () => {
  try {
    const response = await axios.get(`https://promocart-e-commerce-website.onrender.com/api/feedback/product/${id}`,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    setFeedbacks(response.data);
  } catch (error) {
    console.error("Error fetching feedbacks:", error);
  }
};

const handleFeedbackSubmit = async () => {
  if (!token) {
    alert("Please login to give feedback.");
    return;
  }

  try {
    await axios.post(
      `https://promocart-e-commerce-website.onrender.com/api/feedback/create/`,
      {
        product: id,
        message: newFeedback,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setNewFeedback("");
    fetchFeedbacks(); // Refresh after posting
    alert("Feedback submitted!");
  } catch (error) {
    console.error("Error submitting feedback:", error);
    alert("Failed to submit feedback.");
  }
};

useEffect(() => {
  fetchFeedbacks();
}, [id]);
const handleFeedbackDelete = async (feedbackId) => {
  if (!window.confirm("Are you sure you want to delete this feedback?")) return;

  try {
    await axios.delete(`https://promocart-e-commerce-website.onrender.com/api/feedback/${feedbackId}/delete/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    alert("Feedback deleted!");
    fetchFeedbacks(); // refresh
  } catch (error) {
    console.error("Delete error:", error);
    alert("Failed to delete feedback.");
  }
};

const [editingFeedbackId, setEditingFeedbackId] = useState(null);

const handleFeedbackEdit = async () => {
  if (!token || !editingFeedbackId) return;

  try {
    await axios.patch(
      `https://promocart-e-commerce-website.onrender.com/api/feedback/${editingFeedbackId}/edit/`,
      { message: newFeedback },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    alert("Feedback updated!");
    setNewFeedback("");
    setEditingFeedbackId(null);
    fetchFeedbacks();
  } catch (error) {
    console.error("Edit error:", error);
    alert("Failed to edit feedback.");
  }
};

  const handleAddToCart = async () => {
    if (!token) {
      alert("Please login to add items to cart.");
      return;
    }

    try {
      await axios.post(
        "https://promocart-e-commerce-website.onrender.com/api/cart/add/",
        {
          product_id: product.id,
          quantity: quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      alert("Product added to cart!");
      fetchCartCount(); // Refresh cart count
    } catch (error) {
      console.error("Add to cart error:", error);
      alert("Failed to add product to cart.");
    }
  };

  
 const handleBuyNow = () => {
  if (!token) {
    alert("Please login to proceed with purchase.");
    return;
  }

  navigate("/payment", {
    state: {
      fromCart: false,
      product: { name: product.name, id: product.id },
      quantity: quantity,
      total: parseFloat(product.price) * quantity,
    },
  });
  
};

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading product details...</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-red-500">Product not found.</div>;
  }

  const productImage = product.image || "/images/placeholder.jpg";
  const formattedPrice = `₹${parseFloat(product.price).toFixed(2)}`;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-500 cursor-pointer" onClick={() => navigate("/")}>
            PROMOKAT
          </h1>

          <div className="flex-1 mx-6">
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full px-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Cart Icon with Count */}
          <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full px-1.5">
              {cartCount}
            </span>
          </div>
        </div>
      </header>

      {/* Product Detail Section */}
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md p-6 md:flex md:gap-8 mt-6 animate-fade-in">
        {/* Left: Product Image */}
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <img
            src={productImage}
            alt={product.name}
            className="rounded-xl w-full h-[400px] object-cover shadow"
          />
        </div>

        {/* Right: Product Info */}
        <div className="w-full md:w-1/2 space-y-5">
          <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>

          <div className="flex items-center text-green-700 text-sm gap-2">
            <span className="bg-green-100 px-2 py-1 rounded">4.3 ★</span>
            <span className="text-gray-600">1,020 Ratings & 300 Reviews</span>
          </div>

          <div className="text-sm text-gray-700">
            <div><strong>Brand:</strong> {product.brand}</div>
            <div><strong>Category:</strong> {product.category}</div>
            <div><strong>Subcategory:</strong> {product.subcategory}</div>
            <div><strong>Stock:</strong> {product.stock}</div>
          </div>

          <div className="space-x-2 text-2xl font-bold">
            <span className="text-red-600">{formattedPrice}</span>
            <span className="text-gray-500 text-lg line-through">₹{(parseFloat(product.price) * 1.4).toFixed(2)}</span>
            <span className="text-green-600 text-lg">30% off</span>
          </div>

          <p className="text-gray-700 text-sm">{product.description}</p>

          <div>
            <h3 className="font-semibold mb-2">Available Offers:</h3>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
              <li>5% cashback on Flipkart Axis Bank Credit Card</li>
              <li>Extra 10% off with Axis Bank Credit Card</li>
              <li>Get extra ₹300 off (inclusive of all discounts)</li>
              <li>No cost EMI available</li>
            </ul>
          </div>

          <div className="flex gap-4 items-center">
            <label className="font-medium" htmlFor="quantity">Quantity:</label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border rounded px-2 py-1 text-center"
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition shadow"
            >
              ADD TO CART
            </button>
             <button
              onClick={handleBuyNow}
              className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
            >
              Buy Now
            </button>
          </div>
          <button
  onClick={editingFeedbackId ? handleFeedbackEdit : handleFeedbackSubmit}
  className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
>
  {editingFeedbackId ? "Update" : "Submit"}
</button>


          <div className="pt-4 border-t text-sm text-gray-600">
            <label className="block mb-1">Delivery:</label>
            <input
              type="text"
              placeholder="Enter pincode to check delivery"
              className="w-full md:w-1/2 border rounded px-3 py-2"
            />
          </div>
        </div>
      </div>
      {/* Feedback Section */}
<div className="mt-6 border-t pt-4">
  <h3 className="font-semibold mb-2 text-lg">Customer Feedback</h3>

  {/* Comment Input */}
  <div className="flex flex-col sm:flex-row gap-2 sm:items-center mb-4">
    <input
      type="text"
      value={newFeedback}
      onChange={(e) => setNewFeedback(e.target.value)}
      placeholder="Write your feedback..."
      className="flex-1 px-3 py-2 border rounded"
    />
    <button
      onClick={handleFeedbackSubmit}
      className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
    >
      Submit
    </button>
  </div>

  {/* Feedback List */}
  {feedbacks.length > 0 ? (
    <ul className="space-y-3">
      {feedbacks.map((fb) => (
        <li
          key={fb.id}
          className="bg-gray-100 rounded p-3 shadow-sm"
        >
          <div className="flex justify-between items-start">
  <div className="text-sm text-gray-800">{fb.message}</div>
  <div className="flex gap-2 text-xs">
    <button
      onClick={() => {
        setNewFeedback(fb.message);
        setEditingFeedbackId(fb.id);
      }}
      className="text-blue-600 hover:underline"
    >
      Edit
    </button>
    <button
      onClick={() => handleFeedbackDelete(fb.id)}
      className="text-red-600 hover:underline"
    >
      Delete
    </button>
  </div>
</div>

          <div className="text-xs text-gray-500 mt-1">
            by {fb.user} • {new Date(fb.created_at).toLocaleString()}
          </div>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-sm text-gray-500">No feedback yet. Be the first to comment!</p>
  )}
</div>

    </div>
  );
};

export default ProductDetail;
