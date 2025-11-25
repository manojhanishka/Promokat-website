// src/pages/Home.jsx
import React from "react";
import { Navbar } from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ProductSection from "../components/ProductSection";
import AboutUs from "../components/AboutUs";
import Footer from "../components/Footer";
import ChatBot from "../components/ChatBot";

import { Element } from "react-scroll";

export default function Home() {
  return (
    <div className="bg-white font-sans">
      <Navbar />
      <Element name="home">
        <HeroSection />
      </Element>
      <Element name="products">
        <ProductSection />
      </Element>
      <Element name="about">
        <AboutUs />
      </Element>
      <Element name="footer">
        <Footer />
      </Element>
      <Element name="chatbot">
        <ChatBot />
      </Element>
    </div>
  );
}
