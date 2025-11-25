import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import registerAnimation from "../animations/register.json";

const Register = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    address: "",
    profile_picture: null,
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "profile_picture") {
      setFormData({ ...formData, profile_picture: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value) payload.append(key, value);
    });

    try {
      await axios.post("https://promocart-e-commerce-website.onrender.com/api/register/", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const loginResponse = await axios.post("https://promocart-e-commerce-website.onrender.com/api/login/", {
        email: formData.email,
        password: formData.password,
      });

      const { access, refresh } = loginResponse.data;
      localStorage.setItem("access", access);
      localStorage.setItem("refresh", refresh);

      setMessage("Logged in successfully!");
      setError("");
      navigate("/home");
    } catch (err) {
      const errMsg =
        err.response?.data?.detail ||
        err.response?.data?.email?.[0] ||
        err.response?.data?.error ||
        err.message;
      setError("Failed: " + errMsg);
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="flex-grow flex items-center justify-center px-6 py-10">
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden flex flex-col lg:flex-row w-full max-w-6xl">
          {/* Left - Form */}
          <div className="w-full lg:w-1/2 p-10">
            <h2 className="text-3xl font-bold mb-6 text-blue-600 text-center">
              Create Your Account
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="file"
                name="profile_picture"
                accept="image/*"
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-3"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition"
              >
                Register & Login
              </button>
            </form>
            {message && <p className="text-green-600 text-sm text-center mt-2">{message}</p>}
            {error && <p className="text-red-600 text-sm text-center mt-2">{error}</p>}

            {/* Login redirect */}
            <div className="mt-6 text-center">
              <span className="text-gray-600">Already have an account?</span>
              <button
                onClick={() => navigate("/login")}
                className="ml-2 text-blue-600 font-medium hover:underline"
              >
                Login
              </button>
            </div>
          </div>

          {/* Right - Animation */}
          <div className="hidden lg:flex items-center justify-center w-full lg:w-1/2 bg-gradient-to-r from-blue-500 to-indigo-600">
            <div className="p-10">
              <Lottie animationData={registerAnimation} loop={true} className="w-full h-96" />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Register;
