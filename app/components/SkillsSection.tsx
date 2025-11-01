"use client";
import {
  ArrowRight,
  DollarSign,
  Truck,
  Stethoscope,
  User2,
} from "lucide-react";
import Image from "next/image";
const offers = [
  {
    id: 1,
    image: "/assets/SkillsIcon/orders.svg", // ton image locale (dans /public/icons)
    title: "Orders Completed",
    text: "14K+",
    color: "#bfe5c8",
  },
  {
    id: 2,
    image: "/assets/SkillsIcon/awards.svg",
    title: "Won Awards",
    text: "250+",
    color: "#FAEDC9",
  },
  {
    id: 3,
    image: "/assets/SkillsIcon/hapcustomers.svg",
    title: "Happy Customers",
    text: "8K+",
    color: "#c5ef99",
  },
  {
    id: 4,
    image: "/assets/SkillsIcon/posreviews.svg",
    title: "Positive Reviews ",
    text: "12K+",
    color: "#F8ECFE",
  },
];

export default function OffersSection() {
  return (
    <section className="flex flex-wrap gap-4 justify-center items-center w-full py-6">
      {offers.map((offer) => (
        <div
          key={offer.id}
          style={{ backgroundColor: offer.color }}
          className={` flex items-center justify-between w-[305px] h-[161px] px-4 hover:px-8 shadow-md hover:shadow-lg py-3 rounded-2xl  transition-all duration-300 cursor-pointer`}
        >
          <div className="flex flex-col items-center gap-3 text-black">
            <span className="flex gap-4 items-center">
              <Image
                src={offer.image}
                alt={offer.title}
                width={40}
                height={40}
                className="object-contain"
              />
              <p className="font-semibold leading-tight font-Ultravision text-2xl">{offer.text}</p>
            </span>
            <p className="font-semibold leading-tight w-10 text-start">{offer.title}</p>
          </div>


        </div>
      ))}
    </section>
  );
}
