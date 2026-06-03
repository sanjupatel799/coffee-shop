"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Categories from "@/components/Categories";
import CoffeeCollection from "@/components/CoffeeCollection";
import WhyChooseUs from "@/components/WhyChooseUs";
import BrewingGuide from "@/components/BrewingGuide";
import BestSellers from "@/components/BestSellers";
import AboutCoffee from "@/components/AboutCoffee";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Categories />
        <CoffeeCollection />
        <WhyChooseUs />
        <BrewingGuide />
        <BestSellers />
        <AboutCoffee />
        <Blog />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
