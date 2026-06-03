"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Send, Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a84c]/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-grid opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div
            className="w-16 h-16 mx-auto mb-6 sm:mb-8 rounded-2xl bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Mail className="w-7 h-7 sm:w-8 sm:h-8 text-[#1a0f0a]" />
          </motion.div>

          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Stay Updated With{" "}
            <span className="text-gradient-gold">New Brews</span>
          </h2>
          <p className="text-[#a0764a] text-sm sm:text-base mb-6 sm:mb-8 max-w-md mx-auto">
            Subscribe for exclusive offers, new arrivals, brewing tips, and 10% off your first order.
          </p>

          {!subscribed ? (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b5a4a]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-full pl-11 pr-4 py-3.5 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all duration-300"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-gradient-to-r from-[#c9a84c] to-[#d4873a] hover:from-[#d4b34d] hover:to-[#d9923f] text-[#1a0f0a] px-6 sm:px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/25 whitespace-nowrap flex items-center justify-center gap-2"
              >
                Subscribe <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 text-[#c9a84c] text-sm sm:text-base"
            >
              <div className="w-10 h-10 rounded-full bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              Thanks for subscribing! Check your inbox for 10% off.
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
