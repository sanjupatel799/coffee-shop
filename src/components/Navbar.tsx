"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/#categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount] = useState(2);
  const [wishlistCount] = useState(1);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#1a0f0a]/90 backdrop-blur-xl border-b border-[rgba(160,118,74,0.15)] shadow-xl shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group"
          >
            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center font-serif-custom text-lg sm:text-xl font-bold"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a0f0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z" />
                <line x1="6" x2="6" y1="2" y2="4" />
                <line x1="10" x2="10" y1="2" y2="4" />
                <line x1="14" x2="14" y1="2" y2="4" />
              </svg>
            </motion.div>
            <span className="font-serif-custom text-xl sm:text-2xl tracking-wide text-[#f0e0c8]">
              Brew<span className="text-[#c9a84c]">Haven</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-[#a0764a] hover:text-[#f0e0c8] transition-all duration-300 text-sm tracking-wider relative group"
              >
                {link.label}
                <span className="absolute -bottom-0 left-2 right-2 h-[2px] bg-[#c9a84c] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="hidden sm:flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all duration-300">
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <Link
              href="/wishlist"
              className="relative hidden sm:flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all duration-300"
            >
              <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#c9a84c] rounded-full text-[9px] flex items-center justify-center font-bold text-[#1a0f0a]">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#c9a84c] rounded-full text-[9px] flex items-center justify-center font-bold text-[#1a0f0a]"
              >
                {cartCount}
              </motion.span>
            </Link>
            <Link
              href="/login"
              className="hidden sm:flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full text-[#a0764a] hover:text-[#c9a84c] hover:bg-white/5 transition-all duration-300"
            >
              <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </Link>
            <Link
              href="/shop"
              className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] hover:from-[#d4b34d] hover:to-[#d9923f] text-[#1a0f0a] px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/20"
            >
              Shop Now
            </Link>
            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full text-[#a0764a] hover:text-[#f0e0c8] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden bg-[#1a0f0a]/95 backdrop-blur-xl border-b border-[rgba(160,118,74,0.15)] overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block text-[#a0764a] hover:text-[#f0e0c8] transition-colors font-serif-custom text-xl tracking-wide py-2"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="flex gap-4 pt-4 border-t border-[rgba(160,118,74,0.15)]"
              >
                <Link
                  href="/wishlist"
                  className="flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm"
                >
                  <Heart className="w-4 h-4" /> Wishlist
                </Link>
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm"
                >
                  <User className="w-4 h-4" /> Login
                </Link>
              </motion.div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  href="/shop"
                  onClick={handleLinkClick}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-8 py-3 rounded-full font-semibold text-sm tracking-wider uppercase hover:shadow-lg hover:shadow-[#c9a84c]/20"
                >
                  <ShoppingCart className="w-4 h-4" /> Shop Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
