import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Lottie from "lottie-react";
import BusinessTeamAnimation from "../animations/business-team.json";

const backgroundGradients = [
  "from-purple-600 via-pink-500 to-red-600",
  "from-blue-600 via-cyan-500 to-green-600",
  "from-yellow-500 via-orange-500 to-pink-600",
  "from-gray-900 via-gray-700 to-black",
];

const textColors = ["text-white", "text-white", "text-black", "text-white"];

const HeroSection = () => {
  const [currentBg, setCurrentBg] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgroundGradients.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToProducts = () => {
    const target = document.getElementById("product-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden pt-20"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentBg}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className={`absolute inset-0 z-0 bg-gradient-to-br ${backgroundGradients[currentBg]}`}
        />
      </AnimatePresence>

      <div
        className={`relative z-10 flex flex-col md:flex-row items-center justify-between px-10 h-full ${textColors[currentBg]}`}
      >
        {/* Text on Left */}
        <div className="max-w-xl text-left md:pr-10 w-full md:w-1/2">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight drop-shadow-md">
            WELCOME TO <br /> PROMOKART <br /> YOUR DEAL HUB
          </h1>
          <p className="mb-6 text-lg drop-shadow">
            Discover top deals, exclusive offers, and handpicked products for your lifestyle—all in one place.
          </p>
          <div id="products" className="flex gap-4">
            <button
              onClick={handleScrollToProducts}
              className="bg-white text-black font-semibold px-6 py-2 rounded shadow hover:bg-gray-100 transition"
            >
              Shop Now
            </button>
            <button id="products" className="border border-white text-white px-6 py-2 rounded hover:bg-white hover:text-black transition">
              Explore Categories
            </button>
          </div>
        </div>

        {/* Animation on Right */}
        <div className="w-full md:w-1/2 mt-10 md:mt-0">
          <Lottie animationData={BusinessTeamAnimation} loop={true} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
