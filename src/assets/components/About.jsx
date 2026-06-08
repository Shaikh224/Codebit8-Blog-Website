import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import teamImage from '../img/CodeBit9.png'; // Ensure this image is available in your img folder

const FlipWords = ({ words }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000); // Change word every 2 seconds (2000 milliseconds)

    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <motion.span
      key={currentWordIndex}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="font-semibold text-green-500"
    >
      {words[currentWordIndex]}
    </motion.span>
  );
};

const Footer = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto text-center">
      <p className="text-sm">© 2024 CODEBIT8. All rights reserved.</p>
      <p className="text-sm">Email: Codebit82024@gmail.com</p>
      <div className="mt-4">
        
        <a href="https://www.instagram.com/codebit8?igsh=bjE0eGh5NTRpcmho" className="text-gray-400 hover:text-white mx-2">Instagram</a>
        <a href="https://www.facebook.com" className="text-gray-400 hover:text-white mx-2">Facebook</a>
        <a href="https://www.linkedin.com" className="text-gray-400 hover:text-white mx-2">LinkedIn</a>
      </div>
    </div>
  </footer>
);

export default function About() {
  const words = ["Empower", "Educate", "Inspire"]; // Words for FlipWords component

  return (
    <>
      <Navbar />
      <div className="bg-slate-50 py-16 min-h-screen">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
              >
                About Us
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
                className="mt-4 text-2xl leading-6 text-gray-700 max-w-2xl mx-auto"
              >
                Welcome to CODEBIT8, where we <FlipWords words={words} /> you with the latest insights and trends in the tech industry.
              </motion.p>
            </div>
            <div className="mt-16 flex flex-col items-center lg:flex-row lg:items-start lg:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8, ease: "easeInOut" }}
                className="w-full lg:w-2/3"
              >
                <h3 className="text-3xl font-semibold text-gray-900">Our Mission</h3>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
                  className="mt-4 text-lg leading-8 text-gray-700"
                >
                  At CODEBIT8, our mission is to provide valuable content that helps our readers stay ahead in the fast-paced world of technology. Whether you're looking to boost your conversion rates, explore new technologies, or simply stay updated with the latest trends, we've got you covered.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.8, ease: "easeInOut" }}
                  className="mt-4 text-lg leading-8 text-gray-700"
                >
                  Our team of expert writers and industry professionals work tirelessly to bring you well-researched articles, insightful tutorials, and practical advice that you can apply directly to your projects and business strategies.
                </motion.p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.8, ease: "easeInOut" }}
                className="mt-8 w-full lg:mt-0 lg:w-1/3 lg:pl-8"
              >
                <motion.img
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.8, ease: "easeInOut" }}
                  src={teamImage}
                  alt="Our Team"
                  className="rounded-lg shadow-lg"
                />
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-16"
            >
              <h3 className="text-3xl font-semibold text-gray-900">Our Vision</h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8, ease: "easeInOut" }}
                className="mt-4 text-lg leading-8 text-gray-700"
              >
                Our vision is to create a platform that brings together the best in technology and innovation, helping our readers to not only stay informed but to also thrive in their respective fields. We aim to be a trusted resource and an inspirational guide for tech enthusiasts around the globe.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6, duration: 0.8, ease: "easeInOut" }}
                className="mt-4 text-lg leading-8 text-gray-700"
              >
                Together, we strive to make CODEBIT8 your go-to resource for all things tech. Thank you for being a part of our community!
              </motion.p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}
