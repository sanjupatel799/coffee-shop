"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Coffee } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

const categories = [
  { href: "/shop", label: "Espresso" },
  { href: "/shop", label: "Latte" },
  { href: "/shop", label: "Cappuccino" },
  { href: "/shop", label: "Cold Brew" },
  { href: "/shop", label: "Specialty Blends" },
];

function SocialIcon({ children, href, label }: { children: React.ReactNode; href: string; label: string }) {
  return (
    <motion.a
      whileHover={{ scale: 1.1, y: -2 }}
      href={href}
      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 flex items-center justify-center text-[#6b5a4a] hover:bg-[rgba(201,168,76,0.15)] hover:text-[#c9a84c] transition-all duration-300"
      aria-label={label}
    >
      {children}
    </motion.a>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-[#150b06] border-t border-[rgba(160,118,74,0.1)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Links */}
        <div className="py-12 sm:py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center">
                <Coffee className="w-5 h-5 text-[#1a0f0a]" />
              </div>
              <span className="font-serif-custom text-xl sm:text-2xl tracking-wide text-[#f0e0c8]">
                Brew<span className="text-[#c9a84c]">Haven</span>
              </span>
            </div>
            <p className="text-[#6b5a4a] text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6">
              Premium coffee crafted with passion. Handpicked beans from the finest farms around the world.
            </p>
            <div className="flex gap-2 sm:gap-3">
              <SocialIcon href="#" label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                </svg>
              </SocialIcon>
              <SocialIcon href="#" label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/><rect x="2" y="3" width="20" height="18" rx="4" ry="4"/>
                </svg>
              </SocialIcon>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] tracking-wide mb-4 sm:mb-6">
              Quick Links
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#6b5a4a] hover:text-[#c9a84c] text-xs sm:text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] tracking-wide mb-4 sm:mb-6">
              Categories
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {categories.map((cat) => (
                <li key={cat.label}>
                  <Link
                    href={cat.href}
                    className="text-[#6b5a4a] hover:text-[#c9a84c] text-xs sm:text-sm transition-colors duration-300"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] tracking-wide mb-4 sm:mb-6">
              Contact Us
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3 text-[#6b5a4a] text-xs sm:text-sm">
                <Mail className="w-4 h-4 text-[#c9a84c] mt-0.5 flex-shrink-0" />
                hello@brewhaven.com
              </li>
              <li className="flex items-start gap-3 text-[#6b5a4a] text-xs sm:text-sm">
                <Phone className="w-4 h-4 text-[#c9a84c] mt-0.5 flex-shrink-0" />
                +91 1800-BREW-HAVEN
              </li>
              <li className="flex items-start gap-3 text-[#6b5a4a] text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#c9a84c] mt-0.5 flex-shrink-0" />
                42 Coffee Street, Indiranagar, Bangalore 560038
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <div className="py-6 sm:py-8 border-t border-[rgba(160,118,74,0.1)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#6b5a4a] text-[10px] sm:text-xs">
            &copy; {new Date().getFullYear()} Brew Haven. All rights reserved. Crafted with love for coffee.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#" className="text-[#6b5a4a] hover:text-[#a0764a] text-[10px] sm:text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#6b5a4a] hover:text-[#a0764a] text-[10px] sm:text-xs transition-colors">
              Terms of Service
            </a>
            <div className="flex items-center gap-2 text-[#6b5a4a] text-[10px] sm:text-xs font-bold">
              <span>VISA</span>
              <span>MC</span>
              <span>UPI</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
