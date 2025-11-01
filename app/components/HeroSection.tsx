"use client";

import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import OffersSection from "./OffersSection";

export default function HeroCarousel() {
  const slides = [
    {
      title: "Your Prescription for",
      highlight: "Affordable Health Solutions!",
      text: "Elevate your health journey with exclusive discounts and unparalleled convenience. Your path to well-being starts here, where every purchase is a prescription for savings.",
    },
    {
      title: "Trusted Medicines for",
      highlight: "Every Family Member!",
      text: "We bring you genuine products, unbeatable value, and peace of mind with every purchase. Because your family's health is priceless.",
    },
    {
      title: "Healthcare Made",
      highlight: "Simple and Accessible!",
      text: "Get your essentials delivered swiftly and securely. Experience modern healthcare at your fingertips — fast, reliable, and affordable.",
    },
    {
      title: "Healthcare Made",
      highlight: "Simple and Accessible!",
      text: "Get your essentials delivered swiftly and securely. Experience modern healthcare at your fingertips — fast, reliable, and affordable.",
    },
    {
      title: "Healthcare Made",
      highlight: "Simple and Accessible!",
      text: "Get your essentials delivered swiftly and securely. Experience modern healthcare at your fingertips — fast, reliable, and affordable.",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 9000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex flex-col">
      <section className="relative bg-[#2E4639] text-white w-full min-h-[100vh] md:h-[60vh] flex flex-col items-center justify-center overflow-hidden">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full h-full px-6 md:px-12 lg:px-20 gap-10 md:gap-24">
          {/* Texte animé */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center md:items-start justify-center text-center md:text-left space-y-4 sm:space-y-6 w-full md:w-1/2"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                {slides[current].title}
                <br />
                <span className="text-white font-extrabold">
                  {slides[current].highlight}
                </span>
              </h1>

              <p className="text-gray-300 max-w-xl text-sm sm:text-base md:text-lg">
                {slides[current].text}
              </p>

              <button className="mt-4 bg-white text-[#28A745] font-semibold px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-all">
                Start Shopping
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M15 11C15.5523 11 16 10.5523 16 10C16 9.44771 15.5523 9 15 9C14.4477 9 14 9.44771 14 10C14 10.5523 14.4477 11 15 11Z"
                    fill="#28A745"
                  />
                  <path
                    d="M10 10C10 10.5523 9.55228 11 9 11C8.44771 11 8 10.5523 8 10C8 9.44771 8.44771 9 9 9C9.55228 9 10 9.44771 10 10Z"
                    fill="#28A745"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M8.25146 5.27567V5C8.25146 2.92893 9.93039 1.25 12.0015 1.25C14.0726 1.25 15.7515 2.92893 15.7515 5V5.27567C16.4099 5.29605 16.9962 5.33261 17.5164 5.39818C18.7177 5.54961 19.6901 5.8682 20.4412 6.6018C20.6918 6.84656 20.9146 7.1183 21.1054 7.41205C21.6775 8.29247 21.7992 9.30842 21.7121 10.516C21.6269 11.6979 21.3301 13.1818 20.9535 15.0648L20.9343 15.1604C20.673 16.4673 20.465 17.5074 20.2076 18.3256C19.9425 19.1683 19.604 19.8497 19.0376 20.4017C18.8429 20.5915 18.6321 20.7643 18.4078 20.918C17.7555 21.3651 17.0209 21.5634 16.1426 21.6581C15.2898 21.75 14.2291 21.75 12.8963 21.75H11.1068C9.77395 21.75 8.71327 21.75 7.8605 21.6581C6.98214 21.5634 6.2476 21.3651 5.59531 20.918C5.37096 20.7643 5.16023 20.5915 4.96545 20.4017C4.39912 19.8497 4.0606 19.1683 3.79551 18.3256C3.53813 17.5074 3.33013 16.4673 3.06875 15.1604L3.04968 15.065C2.67304 13.1819 2.37624 11.698 2.291 10.516C2.2039 9.30842 2.32561 8.29247 2.89765 7.41205C3.08851 7.1183 3.31128 6.84656 3.5619 6.6018C4.31303 5.8682 5.28538 5.54961 6.48664 5.39818C7.00681 5.33261 7.59308 5.29605 8.25146 5.27567Z"
                    fill="#28A745"
                  />
                </svg>
              </button>
            </motion.div>
          </AnimatePresence>

          {/* Image à droite */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <Image
              src="/assets/bann_img.png"
              alt="banner img"
              width={560}
              height={580}
              className="w-3/4 sm:w-2/3 md:w-[500px] lg:w-[560px] mt-8 md:mt-16 object-contain"
            />
          </div>
        </div>

        {/* Points de navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:flex gap-3 hidden ">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                current === index ? "bg-green-400 w-8" : "bg-gray-500"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Section offres */}
      <section className="bg-white text-white w-full min-h-[25vh] md:h-[28vh] flex items-center justify-center overflow-hidden">
        <OffersSection />
      </section>
    </div>
  );
}
