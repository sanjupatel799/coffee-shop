"use client";

import { motion } from "motion/react";
import { Star, ShoppingCart } from "lucide-react";
import Image from "next/image";

// 🖼️ IMAGES: Coffee images for best seller cards
import coffee16Img from "@/assets/coffee16.jpg";
import coffee17Img from "@/assets/coffee17.jpg";
import coffeeBeans1Img from "@/assets/coffeeBeans_1.jpg";
import coffeeBeans3Img from "@/assets/coffee_beans_3.jpg";

const bestsellers = [
  { name: "House Blend", rating: 4.9, reviews: 203, price: "₹449", desc: "Our signature balanced medium roast", img: coffee16Img },
  { name: "Colombian Roast", rating: 4.8, reviews: 178, price: "₹549", desc: "Single origin from Colombian highlands", img: coffee17Img },
  { name: "Ethiopian Beans", rating: 4.9, reviews: 156, price: "₹649", desc: "Fruity and floral Yirgacheffe", img: coffeeBeans1Img },
  { name: "Signature Espresso", rating: 4.7, reviews: 192, price: "₹399", desc: "Bold and rich espresso blend", img: coffeeBeans3Img },
];

export default function BestSellers() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.02)] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center section-header mb-12 sm:mb-16"
        >
          <span className="inline-block text-[#c9a84c] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold mb-3 sm:mb-4">
            Top Picks
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Best{" "}
            <span className="text-gradient-gold">Sellers</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto scrollbar-hide -mx-4 sm:-mx-6 px-4 sm:px-6">
          <div className="flex gap-4 sm:gap-6 min-w-max pb-4">
            {bestsellers.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="w-[280px] sm:w-[320px] flex-shrink-0"
              >
                <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden">
                  {/* 🖼️ IMAGE: Best seller product image */}
                  <div className="relative h-36 sm:h-40 overflow-hidden">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 280px, 320px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.6)] to-transparent" />
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-serif-custom text-lg sm:text-xl text-[#f0e0c8]">{item.name}</h3>
                    </div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <Star className="w-3.5 h-3.5 fill-[#c9a84c] text-[#c9a84c]" />
                      <span className="text-[#c9a84c] text-sm font-medium">{item.rating}</span>
                      <span className="text-[#6b5a4a] text-sm">({item.reviews})</span>
                    </div>
                    <p className="text-[#6b5a4a] text-xs sm:text-sm mb-3">{item.desc}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-serif-custom text-xl sm:text-2xl text-gradient-gold">{item.price}</span>
                      <button className="flex items-center gap-1.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-[#c9a84c]/30 transition-all duration-300">
                        <ShoppingCart className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
