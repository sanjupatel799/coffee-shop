"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([
    { id: 1, name: "Classic Espresso", price: 299, qty: 2, image: "☕" },
    { id: 5, name: "Signature Mocha", price: 499, qty: 1, image: "🍫" },
  ]);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      ).filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = items.length > 0 && subtotal < 999 ? 49 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28 min-h-screen">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/shop" className="inline-flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
            <h1 className="font-serif-custom text-3xl sm:text-4xl text-[#f0e0c8] mb-8 flex items-center gap-3">
              <ShoppingBag className="w-7 h-7 text-[#c9a84c]" /> Shopping Cart
            </h1>

            {items.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-[#6b5a4a]" />
                <h2 className="font-serif-custom text-xl text-[#f0e0c8] mb-2">Your cart is empty</h2>
                <p className="text-[#6b5a4a] text-sm mb-6">Looks like you haven&apos;t added any coffee yet.</p>
                <Link href="/shop" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-6 py-3 rounded-full text-sm font-bold uppercase hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div key={item.id} layout className="glass-card rounded-xl sm:rounded-2xl p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-[#2a1a10] to-[#3a2515] flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl sm:text-3xl">{item.image}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] truncate">{item.name}</h3>
                      <p className="text-gradient-gold font-serif-custom text-lg sm:text-xl">₹{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="flex items-center border border-[rgba(160,118,74,0.2)] rounded-full">
                        <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all rounded-l-full"><Minus className="w-3 h-3" /></button>
                        <span className="w-8 sm:w-10 text-center text-[#f0e0c8] text-sm">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all rounded-r-full"><Plus className="w-3 h-3" /></button>
                      </div>
                      <span className="font-serif-custom text-lg sm:text-xl text-gradient-gold w-16 sm:w-20 text-right">₹{item.price * item.qty}</span>
                      <button onClick={() => removeItem(item.id)} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#6b5a4a] hover:text-red-400 hover:bg-red-500/10 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}

                {/* Summary */}
                <div className="glass-card rounded-xl sm:rounded-2xl p-5 sm:p-6 mt-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#a0764a]">Subtotal</span>
                      <span className="text-[#f0e0c8]">₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#a0764a]">Shipping</span>
                      <span className="text-[#f0e0c8]">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                    </div>
                    {subtotal < 999 && subtotal > 0 && (
                      <p className="text-[#c9a84c] text-xs">Add ₹{999 - subtotal} more for free shipping!</p>
                    )}
                    <div className="border-t border-[rgba(160,118,74,0.15)] pt-3 flex justify-between">
                      <span className="text-[#f0e0c8] font-medium">Total</span>
                      <span className="font-serif-custom text-2xl text-gradient-gold">₹{total}</span>
                    </div>
                  </div>
                  <button className="w-full mt-6 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] py-3.5 rounded-full text-sm font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all">
                    Proceed to Checkout
                  </button>
                </div>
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
