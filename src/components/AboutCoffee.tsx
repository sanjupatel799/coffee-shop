"use client";

import { motion } from "motion/react";
import { Sprout, Search, Flame, CupSoda } from "lucide-react";
import Image from "next/image";

// 🖼️ IMAGES: Coffee images for the bean-to-cup timeline
import coffee12Img from "@/assets/coffee12.jpg";
import coffee13Img from "@/assets/coffee13.jpg";
import coffee14Img from "@/assets/coffee14.jpg";
import coffee15Img from "@/assets/coffee15.jpg";

const steps = [
  {
    icon: <Sprout className="w-5 h-5 sm:w-6 sm:h-6" />,
    title: "Coffee Farm",
    description: "Handpicked cherries from high-altitude farms in Ethiopia, Colombia, and Brazil at peak ripeness.",
    year: "Step 1",
    img: coffee12Img,
  },
  {
    icon: <Search className="w-5 h-5 sm:w-6 sm:h-6" />,
    title: "Bean Selection",
    description: "Expert Q-graders evaluate over 350 attributes to select only the finest specialty-grade beans.",
    year: "Step 2",
    img: coffee13Img,
  },
  {
    icon: <Flame className="w-5 h-5 sm:w-6 sm:h-6" />,
    title: "Roasting Process",
    description: "Small-batch roasting unlocks each bean's unique flavor profile with precision temperature control.",
    year: "Step 3",
    img: coffee14Img,
  },
  {
    icon: <CupSoda className="w-5 h-5 sm:w-6 sm:h-6" />,
    title: "Brewing Process",
    description: "Expert baristas craft the perfect cup using calibrated extraction methods for optimal taste.",
    year: "Step 4",
    img: coffee15Img,
  },
];

export default function AboutCoffee() {
  return (
    <section id="about-coffee" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/2 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[120px]" />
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
            Our Story
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            The Journey From{" "}
            <span className="text-gradient-gold">Bean to Cup</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Center Line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#c9a84c]/40 via-[#d4873a]/30 to-[#c9a84c]/40 transform sm:-translate-x-1/2" />

          <div className="space-y-10 sm:space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex items-start gap-6 sm:gap-0 ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 sm:w-1/2 ${index % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"}`}>
                  <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden">
                    {/* 🖼️ IMAGE: Timeline step image */}
                    <div className="relative h-28 sm:h-36 overflow-hidden">
                      <Image
                        src={step.img}
                        alt={step.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.5)] to-transparent" />
                    </div>
                    <div className="p-4 sm:p-5">
                      <span className="text-[#c9a84c] text-[10px] sm:text-xs tracking-wider uppercase font-semibold">
                        {step.year}
                      </span>
                      <h3 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] mt-1 mb-1.5">
                        {step.title}
                      </h3>
                      <p className="text-[#6b5a4a] text-xs sm:text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2">
                  <motion.div
                    className="timeline-node w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center text-[#1a0f0a] shadow-lg shadow-[#c9a84c]/20 z-10 relative"
                    whileHover={{ scale: 1.1 }}
                  >
                    {step.icon}
                  </motion.div>
                </div>

                {/* Spacer for right-aligned items */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
