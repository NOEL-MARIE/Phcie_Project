// import Image from "next/image";
import HeroSection from "@/app/components/HeroSection";
import AboutSection from "@/app/components/ProductCard";
import ServicesSection from "@/app/components/ServicesSection";
import ContactSection from "@/app/components/ContactSection";
import NewProducts from "./components/NewProducts";
import ProductCard from "@/app/components/ProductCard";
import PopularProducts from "./components/PopularProducts";
import TopProducts from "./components/TopProducts";
import UpcomingProducts from "./components/UpcomingProducts";
import SkillsSection from "./components/SkillsSection";

export default function Home() {
  return (
    <>
      <main className="overflow-x-hidden bg-white ">
        {/* Chaque bloc correspond à une section */}
        <section
          id="hero"
          className="flex items-center justify-center bg-gradient-to-b from-neutral-900"
        >
          <HeroSection />
        </section>

        <section id="#AboutSection">
          <AboutSection />
        </section>

        <section id="services">
          <NewProducts />
        </section>

        <section id="contact">
          <PopularProducts />
        </section>

        <section id="services">
          <TopProducts />
        </section>
        
        <section id="services">
          <SkillsSection />
        </section>

        <section id="contact">
          <ProductCard />
        </section>
        
        <section id="contact">
          <UpcomingProducts />
        </section>
      </main>
    </>
  );
}
