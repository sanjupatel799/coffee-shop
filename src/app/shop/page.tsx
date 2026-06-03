"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Star, Search, SlidersHorizontal, ChevronDown } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";

// 🖼️ IMAGES: Coffee images for shop product listings
import coffee1Img from "@/assets/coffee1.jpg";
import coffee2Img from "@/assets/coffee2.jpg";
import coffee3Img from "@/assets/coffee3.jpg";
import coffee4Img from "@/assets/coffee4.jpg";
import coffee5Img from "@/assets/coffee5.jpg";
import coffee6Img from "@/assets/coffee6.jpg";
import coffee7Img from "@/assets/coffee7.jpg";
import coffee8Img from "@/assets/coffee8.jpg";
import coffee9Img from "@/assets/coffee9.jpg";
import coffeeBeans1Img from "@/assets/coffeeBeans_1.jpg";
import coffeeBeans2Img from "@/assets/coffee-beans_2.jpg";
import coffeeBeans3Img from "@/assets/coffee_beans_3.jpg";

const allProducts = [
  { id: 1, name: "Classic Espresso", price: "₹299", rating: 4.8, reviews: 124, tag: "Hot Coffee", category: "Espresso", img: coffee1Img },
  { id: 2, name: "Caramel Latte", price: "₹349", rating: 4.7, reviews: 98, tag: "Hot Coffee", category: "Latte", img: coffee2Img },
  { id: 3, name: "Vanilla Cold Brew", price: "₹399", rating: 4.9, reviews: 156, tag: "Cold Coffee", category: "Cold Brew", img: coffee3Img },
  { id: 4, name: "Hazelnut Cappuccino", price: "₹449", rating: 4.6, reviews: 87, tag: "Espresso Based", category: "Cappuccino", img: coffee4Img },
  { id: 5, name: "Signature Mocha", price: "₹499", rating: 4.8, reviews: 112, tag: "Premium Blends", category: "Mocha", img: coffee5Img },
  { id: 6, name: "Dark Roast Blend", price: "₹599", rating: 4.9, reviews: 143, tag: "Premium Blends", category: "Specialty", img: coffee6Img },
  { id: 7, name: "Iris Cookie Frap", price: "₹529", rating: 4.5, reviews: 76, tag: "Cold Coffee", category: "Cold Brew", img: coffee6Img },
  { id: 8, name: "Ethiopian Pour Over", price: "₹649", rating: 4.9, reviews: 89, tag: "Best Sellers", category: "Specialty", img: coffee7Img },
  { id: 9, name: "Cinnamon Dolce Latte", price: "₹379", rating: 4.6, reviews: 67, tag: "Hot Coffee", category: "Latte", img: coffee8Img },
  { id: 10, name: "Iced Americano", price: "₹249", rating: 4.5, reviews: 93, tag: "Cold Coffee", category: "Americano", img: coffee9Img },
  { id: 11, name: "Colombian Roast", price: "₹549", rating: 4.8, reviews: 178, tag: "Premium Blends", category: "Specialty", img: coffeeBeans1Img },
  { id: 12, name: "Matcha Latte", price: "₹429", rating: 4.4, reviews: 54, tag: "Cold Coffee", category: "Latte", img: coffeeBeans2Img },
];

const categories = ["All", "Espresso", "Latte", "Cappuccino", "Cold Brew", "Mocha", "Americano", "Specialty"];
const sortOptions = ["Popular", "Newest", "Price: Low", "Price: High", "Rating"];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Popular");
  const [showSort, setShowSort] = useState(false);

  const filtered = allProducts
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "Price: Low": return parseInt(a.price.replace("₹", "")) - parseInt(b.price.replace("₹", ""));
      case "Price: High": return parseInt(b.price.replace("₹", "")) - parseInt(a.price.replace("₹", ""));
      case "Rating": return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        {/* Header */}
        <section className="relative py-12 sm:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#f0e0c8] mb-3"
            >
              Our Coffee{" "}
              <span className="text-gradient-gold">Collection</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#a0764a] text-sm sm:text-base"
            >
              Discover premium coffee from around the world
            </motion.p>
          </div>
        </section>

        {/* Filters */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a]"
                      : "border border-[rgba(160,118,74,0.2)] text-[#a0764a] hover:border-[#c9a84c]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search & Sort */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b5a4a]" />
                <input
                  type="text"
                  placeholder="Search coffee..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-48 bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-full pl-10 pr-4 py-2 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all"
                />
              </div>
              <div className="relative">
                <button
                  onClick={() => setShowSort(!showSort)}
                  className="flex items-center gap-2 border border-[rgba(160,118,74,0.2)] rounded-full px-4 py-2 text-[#a0764a] text-xs hover:border-[#c9a84c]/40 transition-all"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  {sortBy}
                  <ChevronDown className={`w-3 h-3 transition-transform ${showSort ? "rotate-180" : ""}`} />
                </button>
                {showSort && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full right-0 mt-2 bg-[#2a1a10] border border-[rgba(160,118,74,0.2)] rounded-xl overflow-hidden z-20 min-w-[160px]"
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { setSortBy(opt); setShowSort(false); }}
                        className={`block w-full text-left px-4 py-2.5 text-xs transition-colors ${
                          sortBy === opt ? "text-[#c9a84c] bg-[rgba(201,168,76,0.08)]" : "text-[#a0764a] hover:bg-white/5"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {sorted.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link href={`/shop/product/${product.id}`}>
                  <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden h-full">
                    {/* 🖼️ IMAGE: Shop product image */}
                    <div className="relative h-36 sm:h-40 overflow-hidden">
                      <Image
                        src={product.img}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.6)] to-transparent" />
                      <span className="absolute top-3 left-3 px-2 py-1 bg-[rgba(26,15,10,0.7)] backdrop-blur-sm border border-[rgba(201,168,76,0.2)] rounded-full text-[9px] text-[#c9a84c] font-medium z-10">
                        {product.tag}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Star className="w-3 h-3 fill-[#c9a84c] text-[#c9a84c]" />
                        <span className="text-[#c9a84c] text-xs font-medium">{product.rating}</span>
                        <span className="text-[#6b5a4a] text-xs">({product.reviews})</span>
                      </div>
                      <h3 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] mb-1">{product.name}</h3>
                      <div className="flex items-center justify-between mt-3">
                        <span className="font-serif-custom text-lg sm:text-xl text-gradient-gold">{product.price}</span>
                        <button className="flex items-center gap-1.5 bg-[rgba(201,168,76,0.1)] hover:bg-[rgba(201,168,76,0.2)] text-[#c9a84c] px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase transition-all border border-[rgba(201,168,76,0.15)]">
                          <ShoppingCart className="w-3 h-3" /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {sorted.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#6b5a4a] text-lg">No products found</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
