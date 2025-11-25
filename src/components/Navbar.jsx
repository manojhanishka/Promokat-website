import React, { useState } from "react";
import { Link } from "react-scroll";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      navigate(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <header className="fixed top-0 w-full bg-white shadow z-50">
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/home")}>
  <img src="/images/logo.jpg" alt="Logo" className="h-10 w-10 object-cover rounded-full" />
  <span className="text-2xl font-bold text-black">PromoKat</span>
</div>


        {/* Navigation + Search */}
        <div className="flex items-center space-x-6">
          {/* Search Box */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              className="pl-10 pr-4 py-2 border rounded-full focus:outline-none"
            />
            <FaSearch
              className="absolute left-3 top-3 text-gray-500 cursor-pointer"
              onClick={handleSearch}
            />
          </div>

          {/* Links */}
          <Link to="products" smooth duration={500} className="cursor-pointer hover:text-red-600">
            Products
          </Link>
          <Link to="about" smooth duration={500} className="cursor-pointer hover:text-red-600">
            About Us
          </Link>

          <a href="/cart" className="flex items-center gap-1 hover:text-red-600">
            <FaShoppingCart className="text-lg" />
            <span>Cart</span>
          </a>

          <a href="/profile" className="flex items-center gap-1 hover:text-red-600">
            <FaUser className="text-lg" />
            <span>Profile</span>
          </a>
        </div>
      </div>
    </header>
  );
};
