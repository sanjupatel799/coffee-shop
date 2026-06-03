"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, Eye, EyeOff, Coffee } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28 min-h-screen flex items-center">
        <section className="w-full max-w-md mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center">
                <Coffee className="w-7 h-7 text-[#1a0f0a]" />
              </div>
              <h1 className="font-serif-custom text-2xl sm:text-3xl text-[#f0e0c8]">Welcome Back</h1>
              <p className="text-[#6b5a4a] text-sm mt-1">Sign in to your Brew Haven account</p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-[#a0764a] text-xs mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b5a4a]" />
                  <input type="email" required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl pl-10 pr-4 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-[#a0764a] text-xs mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b5a4a]" />
                  <input type={showPassword ? "text" : "password"} required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl pl-10 pr-11 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6b5a4a] hover:text-[#a0764a] transition-colors">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded border-[rgba(160,118,74,0.2)] bg-white/5 text-[#c9a84c] focus:ring-[#c9a84c]" />
                  <span className="text-[#6b5a4a] text-xs">Remember me</span>
                </label>
                <a href="#" className="text-[#c9a84c] text-xs hover:underline">Forgot password?</a>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all">
                Sign In
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#6b5a4a] text-xs sm:text-sm">
                Don&apos;t have an account?{" "}
                <a href="#" className="text-[#c9a84c] hover:underline">Create one</a>
              </p>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
