import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import axios from "axios";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const ProductCard = ({ product, index, onBuyNow }) => {
  const [isFav, setIsFav] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const productImage = product.image || "/images/placeholder.jpg";

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105 flex flex-col"
      variants={fadeInUp}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="relative w-full h-56">
        <img
          src={productImage}
          alt={product.name}
          className="rounded-t-2xl w-full h-full object-cover"
        />
        <button
          onClick={() => setIsFav(!isFav)}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow"
        >
          <Heart
            size={20}
            className={`${isFav ? "fill-red-500 text-red-500" : "text-gray-400"}`}
          />
        </button>
      </div>

      <div className="p-4 flex flex-col justify-between flex-grow">
        <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1 mb-2">Brand: {product.brand || "N/A"}</p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-red-600 font-bold text-lg">₹{parseFloat(product.price).toFixed(2)}</span>
          <button
            onClick={() => onBuyNow(product)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 text-sm rounded-full transition"
          >
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ProductSection = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://promocart-e-commerce-website.onrender.com/api/products/");
      setProducts(response.data.results || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleBuyNow = (product) => {
    navigate(`/product/${product.id}`, { state: product });
  };

  return (
    <section className="bg-gray-50 pt-16 pb-20 px-4 md:px-20">
      {/* Top Description Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div className="max-w-2xl mb-6 md:mb-0">
          <motion.h2
            className="text-4xl font-bold text-gray-800 mb-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
          >
            Discover Stylish & Affordable Products
          </motion.h2>
          <motion.p
            className="text-gray-600 text-lg leading-relaxed"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            variants={fadeInUp}
          >
            Welcome to <span className="text-red-600 font-semibold">PromoKart</span> – your one-stop destination for
            handpicked items that combine style, performance, and affordability. Shop smart, shop better.
          </motion.p>
        </div>
        <motion.div
          className="bg-red-100 p-4 rounded-xl shadow-md"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          variants={fadeInUp}
        >
          <ShoppingBag size={40} className="text-red-600" />
        </motion.div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {products.length > 0 ? (
          products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onBuyNow={handleBuyNow}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">Loading products...</p>
        )}
      </div>
    </section>
  );
};

export default ProductSection;
