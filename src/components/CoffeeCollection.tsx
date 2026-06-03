"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, Eye, Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// 🖼️ IMAGES: Coffee images for product cards
import coffee10Img from "@/assets/coffee10.jpg";
import coffee11Img from "@/assets/coffee11.jpg";
import coffee12Img from "@/assets/coffee12.jpg";
import coffee13Img from "@/assets/coffee13.jpg";
import coffee14Img from "@/assets/coffee14.jpg";
import coffee15Img from "@/assets/coffee15.jpg";
import coffee16Img from "@/assets/coffee16.jpg";
import coffee17Img from "@/assets/coffee17.jpg";

const products = [
  { id: 1, name: "Classic Espresso", price: "₹299", rating: 4.8, reviews: 124, tag: "Hot Coffee", image: coffee10Img, description: "Rich, bold espresso with a perfect crema layer" },
  { id: 2, name: "Caramel Latte", price: "₹349", rating: 4.7, reviews: 98, tag: "Hot Coffee", image: coffee11Img, description: "Smooth latte with house-made caramel drizzle" },
  { id: 3, name: "Vanilla Cold Brew", price: "₹399", rating: 4.9, reviews: 156, tag: "Cold Coffee", image: coffee12Img, description: "Slow-steeped 24hrs with Madagascar vanilla" },
  { id: 4, name: "Hazelnut Cappuccino", price: "₹449", rating: 4.6, reviews: 87, tag: "Espresso Based", image: coffee13Img, description: "Italian cappuccino with toasted hazelnut" },
  { id: 5, name: "Signature Mocha", price: "₹499", rating: 4.8, reviews: 112, tag: "Premium Blends", image: coffee14Img, description: "Belgian chocolate meets single-origin espresso" },
  { id: 6, name: "Dark Roast Blend", price: "₹599", rating: 4.9, reviews: 143, tag: "Premium Blends", image: coffee15Img, description: "Bold dark roast from Sumatra & Colombia" },
  { id: 7, name: "Iris Cookie Frap", price: "₹529", rating: 4.5, reviews: 76, tag: "Cold Coffee", image: coffee16Img, description: "Creamy frappuccino with cookie crumble" },
  { id: 8, name: "Ethiopian Pour Over", price: "₹649", rating: 4.9, reviews: 89, tag: "Best Sellers", image: coffee17Img, description: "Single origin Yirgacheffe with floral notes" },
];

const filters = ["All", "Hot Coffee", "Cold Coffee", "Espresso Based", "Premium Blends", "Best Sellers"];

const ITEMS_PER_PAGE = 6;

export default function CoffeeCollection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = activeFilter === "All"
    ? products
    : products.filter((p) => p.tag === activeFilter);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  return (
    <section id="collection" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center section-header mb-10 sm:mb-14"
        >
          <span className="inline-block text-[#c9a84c] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold mb-3 sm:mb-4">
            Our Selection
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Coffee{" "}
            <span className="text-gradient-gold">Collection</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Filter Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterChange(filter)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm tracking-wider uppercase font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] shadow-lg shadow-[#c9a84c]/20"
                  : "border border-[rgba(160,118,74,0.2)] text-[#a0764a] hover:border-[#c9a84c]/40 hover:text-[#f0e0c8]"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {paginated.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="group"
              >
                <Link href={`/shop/product/${product.id}`} className="block h-full">
                  <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden h-full">
                    {/* 🖼️ IMAGE: Product image */}
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.6)] to-transparent" />
                      {/* Tag */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[rgba(26,15,10,0.7)] backdrop-blur-sm border border-[rgba(201,168,76,0.2)] rounded-full text-[10px] text-[#c9a84c] font-medium z-10">
                        {product.tag}
                      </span>
                      {/* Quick View */}
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[rgba(26,15,10,0.7)] backdrop-blur-sm flex items-center justify-center text-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#1a0f0a] transition-all duration-300 z-10"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Content */}
                    <div className="p-4 sm:p-5">
                      {/* Rating */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
                        <span className="text-[#c9a84c] text-xs font-medium">{product.rating}</span>
                        <span className="text-[#6b5a4a] text-xs">({product.reviews})</span>
                      </div>

                      <h3 className="font-serif-custom text-lg sm:text-xl text-[#f0e0c8] mb-1 group-hover:text-gradient-gold transition-all duration-300">
                        {product.name}
                      </h3>
                      <p className="text-[#6b5a4a] text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                        {product.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="font-serif-custom text-xl sm:text-2xl text-gradient-gold">
                          {product.price}
                        </span>
                        <button className="flex items-center gap-1.5 bg-[rgba(201,168,76,0.1)] hover:bg-[rgba(201,168,76,0.2)] text-[#c9a84c] px-3 sm:px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border border-[rgba(201,168,76,0.15)]">
                          <ShoppingCart className="w-3 h-3" /> Add
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center items-center gap-3 mt-8 sm:mt-12"
          >
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-10 h-10 rounded-full border border-[rgba(160,118,74,0.2)] flex items-center justify-center text-[#a0764a] hover:border-[#c9a84c]/40 hover:text-[#c9a84c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-full text-sm font-medium transition-all duration-300 ${
                  page === currentPage
                    ? "bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a]"
                    : "border border-[rgba(160,118,74,0.2)] text-[#a0764a] hover:border-[#c9a84c]/40 hover:text-[#f0e0c8]"
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-10 h-10 rounded-full border border-[rgba(160,118,74,0.2)] flex items-center justify-center text-[#a0764a] hover:border-[#c9a84c]/40 hover:text-[#c9a84c] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
