"use client";

import { motion } from "motion/react";
import { Coffee, Globe, Users, Truck } from "lucide-react";

const stats = [
  {
    icon: <Coffee className="w-6 h-6 sm:w-7 sm:h-7 text-[#c9a84c]" />,
    value: "50+",
    label: "Coffee Varieties",
    description: "From classic to exotic",
  },
  {
    icon: <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-[#d4873a]" />,
    value: "20+",
    label: "Coffee Origins",
    description: "Ethiopia, Colombia, Brazil & more",
  },
  {
    icon: <Users className="w-6 h-6 sm:w-7 sm:h-7 text-[#c9a84c]" />,
    value: "10K+",
    label: "Happy Customers",
    description: "And growing every day",
  },
  {
    icon: <Truck className="w-6 h-6 sm:w-7 sm:h-7 text-[#d4873a]" />,
    value: "Free",
    label: "Shipping",
    description: "Above ₹999",
  },
];

export default function Features() {
  return (
    <section className="relative py-16 sm:py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.02)] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="section-header text-center mb-12 sm:mb-16">
          <span className="inline-block text-[#c9a84c] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold mb-3 sm:mb-4">
            By the Numbers
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Our <span className="text-gradient-gold">Numbers</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="stat-card glass-card rounded-xl sm:rounded-2xl p-5 sm:p-8 text-center group cursor-default"
            >
              <motion.div
                className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-xl bg-[rgba(201,168,76,0.08)] flex items-center justify-center group-hover:bg-[rgba(201,168,76,0.15)] transition-colors duration-300"
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {stat.icon}
              </motion.div>
              <h3 className="font-serif-custom text-2xl sm:text-3xl text-gradient-gold mb-1">
                {stat.value}
              </h3>
              <p className="text-[#f0e0c8] text-sm sm:text-base font-medium mb-1">
                {stat.label}
              </p>
              <p className="text-[#6b5a4a] text-xs sm:text-sm">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
