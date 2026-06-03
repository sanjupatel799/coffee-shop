"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah",
    role: "Coffee Enthusiast",
    text: "Best coffee I've ever tasted. The aroma and premium quality are unmatched. Every sip is a delight!",
    rating: 5,
    location: "Mumbai",
  },
  {
    name: "John",
    role: "Home Barista",
    text: "Amazing aroma and premium quality. Their Ethiopian beans make the most incredible pour-over I've ever brewed.",
    rating: 5,
    location: "Bangalore",
  },
  {
    name: "Priya",
    role: "Cafe Owner",
    text: "We source all our beans from Brew Haven. Our customers consistently compliment the quality and freshness.",
    rating: 5,
    location: "Delhi",
  },
  {
    name: "Raj",
    role: "Regular Customer",
    text: "The cold brew concentrate is a game-changer. Smooth, bold, and perfect for iced coffee at home.",
    rating: 5,
    location: "Pune",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-[#d4873a]/5 rounded-full blur-[100px]" />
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
            Testimonials
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            What Our{" "}
            <span className="text-gradient-gold">Customers Say</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="glass-card rounded-xl sm:rounded-2xl p-5 sm:p-6 h-full relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 text-[rgba(201,168,76,0.1)]" />

                {/* Stars */}
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {Array.from({ length: t.rating }, (_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#c9a84c] text-[#c9a84c]" />
                  ))}
                </div>

                <p className="text-[#a0764a] text-xs sm:text-sm mb-4 sm:mb-5 leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center text-[#1a0f0a] font-serif-custom font-bold text-sm sm:text-base">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-[#f0e0c8] text-xs sm:text-sm font-medium">{t.name}</p>
                      <p className="text-[#6b5a4a] text-[10px] sm:text-xs">{t.role} · {t.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
