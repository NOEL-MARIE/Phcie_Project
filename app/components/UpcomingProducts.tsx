"use client";
import { motion } from "framer-motion";
import Image from "next/image";
const products = [
  {
    image: "/assets/Upcoming Products/Wound Dressing.png",
    title: "Wound Dressing",
    price: "$5.78",
    // text: "Elevate your health journey with exclusive discounts and unparalleled convenience. Your path to well-being starts here, where every purchase is a prescription for savings.",
  },
  {
    image: "/assets/Upcoming Products/IV Catheter.png",
    title: "IV Catheter",
    price: "$2.00",
    // text: "We bring you genuine products, unbeatable value, and peace of mind with every purchase. Because your family's health is priceless.",
  },
  {
    image: "/assets/Upcoming Products/Blood Pressure Cuff.png",
    title: "Blood Pressure Cuff",
    price: "$24.78",
    // text: "Get your essentials delivered swiftly and securely. Experience modern healthcare at your fingertips — fast, reliable, and affordable.",
  },
  {
    image: "/assets/Upcoming Products/Chest Tube.png",
    title: "Chest Tube",
    price: "$58.56",
    // text: "Get your essentials delivered swiftly and securely. Experience modern healthcare at your fingertips — fast, reliable, and affordable.",
  },
];


export default function ProductsSection() {
  return (
    <section className=" py-10 max-w-7xl flex justify-center w-full flex-col mx-auto ">
      <div className="flex justify-between items-baseline mb-8">
        <h2 className="text-3xl font-bold font-Ultravision text-black">
          New Products
        </h2>
        <a href="#" className="text-green-600 font-medium hover:underline">
          View All &rarr;
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {products.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.2 }}
            className="bg-white rounded-xl group-hover:shadow-xl flex flex-col items-center p-6 w-full "
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-32 object-contain mb-4 "
            />
            <div className="text-lg font-semibold text-gray-900    mb-1 justify-between flex flex-col  w-full">
              <span className="text-black">{item.title}</span>
              <span className="text-green-600">{item.price}</span>
            </div>

            <button className="bg-green-500 hover:bg-green-600 text-white rounded-xl py-2 w-full font-medium transition-colors flex items-center justify-center gap-2">
              Add to Cart
              <Image src="/assets/MedicalProducts/ProdCard.svg" width={20} height={20} alt=""></Image>
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
