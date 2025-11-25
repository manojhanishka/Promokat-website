import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const ProductPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const initialQuery = queryParams.get("q") || "";
  const initialCat = queryParams.get("category") || "";
  const initialSub = queryParams.get("subcategory") || "";
  const initialBrand = queryParams.get("brand") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [brands, setBrands] = useState([]);

  const [filterCategory, setFilterCategory] = useState(initialCat);
  const [filterSub, setFilterSub] = useState(initialSub);
  const [filterBrand, setFilterBrand] = useState(initialBrand);

  // Fetch category data
  useEffect(() => {
    const fetchFilters = async () => {
      try {
        const [cat, sub, br] = await Promise.all([
          axios.get("https://promocart-e-commerce-website.onrender.com/api/categories/"),
          axios.get("https://promocart-e-commerce-website.onrender.com/api/subcategories/"),
          axios.get("https://promocart-e-commerce-website.onrender.com/api/brands/"),
        ]);

        setCategories(cat.data.results || []);
        setSubcategories(sub.data.results || []);
        setBrands(br.data.results || []);
      } catch (error) {
        console.error("Error fetching filters:", error);
      }
    };
    fetchFilters();
  }, []);

  // Fetch products dynamically
  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();

      if (searchQuery) params.append("q", searchQuery);
      if (filterCategory) params.append("category", filterCategory);
      if (filterSub) params.append("subcategory", filterSub);
      if (filterBrand) params.append("brand", filterBrand);

      const url = `https://promocart-e-commerce-website.onrender.com/api/search-products/?${params.toString()}`;
      const response = await axios.get(url);
      const result = response.data.results || response.data;
      setProducts(result);

      // Update URL
      navigate(
        `?q=${searchQuery}&category=${filterCategory}&subcategory=${filterSub}&brand=${filterBrand}`
      );
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filterCategory, filterSub, filterBrand]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const onProductClick = (id) => navigate(`/product/${id}`);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="sticky top-0 left-0 z-50 bg-white shadow px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <FaArrowLeft
              onClick={() => navigate("/home")}
              className="cursor-pointer text-xl text-gray-800"
            />
            <h1 className="text-2xl font-bold text-blue-600">PROMOKAT</h1>
          </div>
          <form onSubmit={handleSearch} className="flex flex-1 mx-6 max-w-xl">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 border border-gray-300 rounded-l-md text-sm focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="px-4 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 transition"
            >
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Filters */}
      <div className="p-4 bg-white shadow-sm">
        <div className="flex flex-wrap gap-4">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="p-2 border rounded bg-white text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <select
            value={filterSub}
            onChange={(e) => setFilterSub(e.target.value)}
            className="p-2 border rounded bg-white text-sm"
          >
            <option value="">All Subcategories</option>
            {subcategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>

          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="p-2 border rounded bg-white text-sm"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-6 py-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          {searchQuery ? `Results for "${searchQuery}"` : "Explore Products"}
        </h2>

        {products.length ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 cursor-pointer"
                onClick={() => onProductClick(p.id)}
              >
                <div className="h-40 w-full flex items-center justify-center border-b p-2">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="object-contain max-h-36 w-full"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {p.name}
                  </h3>
                  <p className="text-green-600 font-bold text-sm">
                    ₹{parseFloat(p.price).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">Free Delivery</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10 text-sm">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductPage;
