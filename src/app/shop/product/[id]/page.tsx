"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Star, Heart, ArrowLeft, Minus, Plus, Coffee } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";
import { useParams } from "next/navigation";

// 🖼️ IMAGES: Coffee images for product detail pages
import coffee1Img from "@/assets/coffee1.jpg";
import coffee2Img from "@/assets/coffee2.jpg";
import coffee3Img from "@/assets/coffee3.jpg";
import coffee4Img from "@/assets/coffee4.jpg";
import coffee5Img from "@/assets/coffee5.jpg";
import coffee6Img from "@/assets/coffee6.jpg";

const allProducts = [
  { id: 1, name: "Classic Espresso", price: 299, rating: 4.8, reviews: 124, tag: "Hot Coffee", category: "Espresso", img: coffee1Img, desc: "Rich, bold espresso with a perfect crema layer. Made from our signature blend of Arabica beans, this espresso delivers a full-bodied experience with notes of dark chocolate and caramel." },
  { id: 2, name: "Caramel Latte", price: 349, rating: 4.7, reviews: 98, tag: "Hot Coffee", category: "Latte", img: coffee2Img, desc: "Smooth latte with house-made caramel drizzle. Our baristas craft each latte with precision, combining velvety steamed milk with rich espresso and sweet caramel." },
  { id: 3, name: "Vanilla Cold Brew", price: 399, rating: 4.9, reviews: 156, tag: "Cold Coffee", category: "Cold Brew", img: coffee3Img, desc: "Slow-steeped for 24 hours with Madagascar vanilla. Our cold brew is smooth, naturally sweet, and incredibly refreshing." },
  { id: 4, name: "Hazelnut Cappuccino", price: 449, rating: 4.6, reviews: 87, tag: "Espresso Based", category: "Cappuccino", img: coffee4Img, desc: "Italian cappuccino with toasted hazelnut. Perfect balance of espresso, steamed milk, and foam with a nutty twist." },
  { id: 5, name: "Signature Mocha", price: 499, rating: 4.8, reviews: 112, tag: "Premium Blends", category: "Mocha", img: coffee5Img, desc: "Belgian chocolate meets single-origin espresso. A decadent blend that chocolate lovers adore." },
  { id: 6, name: "Dark Roast Blend", price: 599, rating: 4.9, reviews: 143, tag: "Premium Blends", category: "Specialty", img: coffee6Img, desc: "Bold dark roast from Sumatra & Colombia. Intense flavor with low acidity and a smoky finish." },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const product = allProducts.find((p) => p.id === productId);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif-custom text-3xl text-[#f0e0c8] mb-4">Product Not Found</h1>
            <Link href="/shop" className="text-[#c9a84c] hover:underline">← Back to Shop</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28 min-h-screen">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/shop" className="inline-flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm mb-6 sm:mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Shop
            </Link>

            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
              {/* 🖼️ IMAGE: Product detail image */}
              <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-hidden">
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden"
                >
                  <Image
                    src={product.img}
                    alt={product.name}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 90vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.2)] to-transparent" />
                </motion.div>
              </div>

              {/* Details */}
              <div>
                <span className="inline-block px-3 py-1 bg-[rgba(201,168,76,0.15)] border border-[rgba(201,168,76,0.2)] rounded-full text-[10px] text-[#c9a84c] font-medium mb-4">
                  {product.tag}
                </span>

                <h1 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#c9a84c] text-[#c9a84c]" />
                    <span className="text-[#c9a84c] font-medium">{product.rating}</span>
                  </div>
                  <span className="text-[#6b5a4a] text-sm">({product.reviews} reviews)</span>
                </div>

                <p className="text-[#6b5a4a] text-sm sm:text-base leading-relaxed mb-6">
                  {product.desc}
                </p>

                <div className="font-serif-custom text-3xl sm:text-4xl text-gradient-gold mb-6">
                  ₹{product.price}
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center border border-[rgba(160,118,74,0.2)] rounded-full">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all rounded-l-full">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-12 text-center text-[#f0e0c8] font-medium">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all rounded-r-full">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] py-3.5 rounded-full text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all">
                    <ShoppingCart className="w-4 h-4" /> Add to Cart — ₹{product.price * qty}
                  </button>
                  <button className="flex items-center justify-center gap-2 border border-[rgba(160,118,74,0.3)] hover:border-[#c9a84c]/50 text-[#a0764a] hover:text-[#c9a84c] px-6 py-3.5 rounded-full text-xs font-bold uppercase transition-all">
                    <Heart className="w-4 h-4" /> Wishlist
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-[rgba(160,118,74,0.15)] space-y-3">
                  <div className="flex items-center gap-2 text-[#6b5a4a] text-sm">
                    <Coffee className="w-4 h-4 text-[#c9a84c]" /> Free shipping above ₹999
                  </div>
                  <div className="flex items-center gap-2 text-[#6b5a4a] text-sm">
                    <Coffee className="w-4 h-4 text-[#c9a84c]" /> Freshly roasted & packed
                  </div>
                  <div className="flex items-center gap-2 text-[#6b5a4a] text-sm">
                    <Coffee className="w-4 h-4 text-[#c9a84c]" /> 100% satisfaction guaranteed
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
