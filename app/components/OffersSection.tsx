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
    image: "/assets/OffersIcons/Offbadge.svg", // ton image locale (dans /public/icons)
    title: "Get 25% OFF",
    color: "#bfe5c8",
  },
  {
    id: 2,
    image: "/assets/OffersIcons/Offdelivery.svg",
    title: "Free Home Delivery",
    color: "#FAEDC9",
  },
  {
    id: 3,
    image: "/assets/OffersIcons/Offdoctor.svg",
    title: "Doctor's Appointment",
    color: "#c5ef99",
  },
  {
    id: 4,
    image: "/assets/OffersIcons/Offutil.svg",
    title: "Health Advice",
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
          className={` flex items-center justify-between  hover:px-4 w-[305px] h-[100px] px-8 py-3 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer`}
        >
          <div className="flex items-center gap-3 text-black">
            <Image
              src={offer.image}
              alt={offer.title}
              width={38}
              height={38}
              className="object-contain"
            />
            <p className="font-semibold leading-tight">{offer.title}</p>
          </div>
          
            <Image
              src={"/assets/OffersIcons/right_line.svg"}
              alt={offer.title}
              width={28}
              height={28}
              className="object-contain"
            />
        </div>
      ))}
    </section>
  );
}
