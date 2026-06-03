"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";

// 🖼️ IMAGES: Coffee images for wishlist items
import coffee8Img from "@/assets/coffee8.jpg";
import coffee13Img from "@/assets/coffee13.jpg";

const wishlistItems = [
  { id: 4, name: "Hazelnut Cappuccino", price: "₹449", rating: 4.6, img: coffee8Img },
  { id: 6, name: "Dark Roast Blend", price: "₹599", rating: 4.9, img: coffee13Img },
];

export default function WishlistPage() {
  const [items, setItems] = useState(wishlistItems);

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28 min-h-screen">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/shop" className="inline-flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Shop
            </Link>
            <h1 className="font-serif-custom text-3xl sm:text-4xl text-[#f0e0c8] mb-8 flex items-center gap-3">
              <Heart className="w-7 h-7 text-[#c9a84c]" /> My Wishlist
            </h1>

            {items.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <Heart className="w-16 h-16 mx-auto mb-4 text-[#6b5a4a]" />
                <h2 className="font-serif-custom text-xl text-[#f0e0c8] mb-2">Your wishlist is empty</h2>
                <p className="text-[#6b5a4a] text-sm mb-6">Save your favorite coffees here.</p>
                <Link href="/shop" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-6 py-3 rounded-full text-sm font-bold uppercase transition-all hover:shadow-lg hover:shadow-[#c9a84c]/20">
                  Explore Coffee
                </Link>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                {items.map((item) => (
                  <motion.div key={item.id} layout className="glass-card rounded-xl sm:rounded-2xl overflow-hidden flex">
                    {/* 🖼️ IMAGE: Wishlist product image */}
                    <div className="relative w-24 sm:w-28 h-24 sm:h-28 flex-shrink-0">
                      <Image
                        src={item.img}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(26,15,10,0.3)] to-transparent" />
                    </div>
                    <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-w-0">
                      <div>
                        <h3 className="font-serif-custom text-sm sm:text-base text-[#f0e0c8] truncate">{item.name}</h3>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="font-serif-custom text-base sm:text-lg text-gradient-gold">{item.price}</span>
                          <span className="text-[#6b5a4a] text-[10px]">⭐ {item.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <button className="flex items-center gap-1 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-2.5 py-1.5 rounded-full text-[9px] font-bold uppercase transition-all hover:shadow-lg text-nowrap">
                          <ShoppingCart className="w-2.5 h-2.5" /> Add to Cart
                        </button>
                        <button onClick={() => removeItem(item.id)} className="w-6 h-6 rounded-full flex items-center justify-center text-[#6b5a4a] hover:text-red-400 hover:bg-red-500/10 transition-all">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
