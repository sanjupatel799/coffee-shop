"use client";

import { motion } from "motion/react";
import { Coffee, CupSoda, Flame, Snowflake, Leaf, Sparkles, Droplets, Bean } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// 🖼️ IMAGES: Using coffee images as category card backgrounds
import coffee10Img from "@/assets/coffee10.jpg";
import coffee11Img from "@/assets/coffee11.jpg";
import coffee12Img from "@/assets/coffee12.jpg";
import coffee13Img from "@/assets/coffee13.jpg";
import coffee14Img from "@/assets/coffee14.jpg";
import coffee15Img from "@/assets/coffee15.jpg";
import coffee16Img from "@/assets/coffee16.jpg";
import coffee17Img from "@/assets/coffee17.jpg";

const categories = [
  { name: "Espresso", description: "Rich and bold concentrated coffee", icon: <Flame className="w-6 h-6" />, color: "from-amber-800 to-amber-700", img: coffee10Img },
  { name: "Cappuccino", description: "Espresso with steamed milk foam", icon: <Coffee className="w-6 h-6" />, color: "from-amber-600 to-amber-500", img: coffee11Img },
  { name: "Latte", description: "Smooth espresso with steamed milk", icon: <CupSoda className="w-6 h-6" />, color: "from-yellow-700 to-amber-600", img: coffee12Img },
  { name: "Americano", description: "Espresso diluted with hot water", icon: <Droplets className="w-6 h-6" />, color: "from-stone-600 to-stone-500", img: coffee13Img },
  { name: "Mocha", description: "Chocolate-infused coffee delight", icon: <Sparkles className="w-6 h-6" />, color: "from-amber-900 to-amber-800", img: coffee14Img },
  { name: "Cold Brew", description: "Slow-steeped, smooth iced coffee", icon: <Snowflake className="w-6 h-6" />, color: "from-blue-800 to-blue-700", img: coffee15Img },
  { name: "Filter Coffee", description: "Traditional pour-over perfection", icon: <Bean className="w-6 h-6" />, color: "from-orange-800 to-amber-700", img: coffee16Img },
  { name: "Specialty Blends", description: "Curated artisanal coffee blends", icon: <Leaf className="w-6 h-6" />, color: "from-emerald-700 to-emerald-600", img: coffee17Img },
];

export default function Categories() {
  return (
    <section id="categories" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#d4873a]/5 rounded-full blur-[100px]" />
      </div>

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
            Our Categories
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Explore Coffee{" "}
            <span className="text-gradient-gold">Categories</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group cursor-pointer"
            >
              <Link href="/shop" className="block h-full">
                <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden h-full">
                  {/* 🖼️ IMAGE: Category card background image */}
                  <div className="relative h-32 sm:h-36 overflow-hidden">
                    <Image
                      src={cat.img}
                      alt={cat.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.85)] via-[rgba(26,15,10,0.3)] to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className={`category-icon-wrapper w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg mb-2`}>
                        <div className="text-white">{cat.icon}</div>
                      </div>
                      <h3 className="font-serif-custom text-lg sm:text-xl text-[#f0e0c8] group-hover:text-gradient-gold transition-all duration-300">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-[#6b5a4a] text-xs sm:text-sm leading-relaxed">
                      {cat.description}
                    </p>
                    <div className="mt-3 h-[2px] bg-gradient-to-r from-[#c9a84c] to-[#d4873a] rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
