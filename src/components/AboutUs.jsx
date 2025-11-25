import React from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import welcomeAnimation from "../animations/Welcome.json";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

const AboutUs = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-10 lg:px-20">
      <div className="text-left mb-12">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          About Us
        </motion.h2>
        <motion.p
          className="text-gray-600 text-lg max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
          variants={fadeInUp}
        >
          At <span className="font-semibold text-blue-600">PromoKart</span>, we’re committed to delivering excellence. We offer top-tier products at great value, with a seamless and trusted shopping experience.
        </motion.p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Animation Left */}
        <motion.div
          className="w-full lg:w-1/2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
          variants={fadeInUp}
        >
          <Lottie animationData={welcomeAnimation} loop />
        </motion.div>

        {/* Card Right */}
        <motion.div
          className="w-full lg:w-1/2 bg-white rounded-2xl shadow-xl p-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
          variants={fadeInUp}
        >
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            Why Choose PromoKart?
          </h3>
          <div className="space-y-5">
            {[
              {
                title: "Fast Delivery",
                desc: "Lightning-fast delivery powered by our robust logistics network.",
              },
              {
                title: "24/7 Support",
                desc: "Dedicated support team available any time you need help.",
              },
              {
                title: "Secure Payments",
                desc: "Shop with confidence using industry-standard secure payment methods.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="bg-blue-50 p-5 rounded-xl shadow"
                custom={i + 4}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h4 className="text-lg font-semibold text-blue-700 mb-1">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
