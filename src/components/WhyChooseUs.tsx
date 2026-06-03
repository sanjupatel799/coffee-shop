"use client";

import { motion } from "motion/react";
import { Check, Shield, Heart, Truck, Award, Coffee } from "lucide-react";
import Image from "next/image";

// 🖼️ IMAGES: Coffee images for the Why Choose Us section
import coffee1Img from "@/assets/coffee1.jpg";
import coffee2Img from "@/assets/coffee2.jpg";

const features = [
  {
    icon: <Coffee className="w-5 h-5" />,
    title: "Freshly Roasted Beans",
    description: "We roast in small batches to ensure every bean reaches peak flavor.",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Sustainable Sourcing",
    description: "Direct trade partnerships with ethical coffee farms worldwide.",
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: "Premium Quality Control",
    description: "Each batch is cupped and graded by our expert Q-graders.",
  },
  {
    icon: <Truck className="w-5 h-5" />,
    title: "Fast Delivery",
    description: "Free shipping above ₹999 with delivery in 2-4 business days.",
  },
  {
    icon: <Heart className="w-5 h-5" />,
    title: "Expert Craftsmanship",
    description: "Our baristas are trained in the art of perfect extraction.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.02)] to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Left - Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {/* 🖼️ IMAGE: coffee1.jpg - Main coffee image */}
              <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(160,118,74,0.2)] shadow-xl">
                <Image
                  src={coffee1Img}
                  alt="Premium coffee preparation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.3)] to-transparent" />
              </div>
              {/* 🖼️ IMAGE: coffee2.jpg - Secondary coffee image */}
              <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden border border-[rgba(160,118,74,0.2)] shadow-xl mt-6 sm:mt-10">
                <Image
                  src={coffee2Img}
                  alt="Coffee brewing"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.3)] to-transparent" />
              </div>
            </div>

            {/* Decorative frame */}
            <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-[#c9a84c]/30 rounded-tl-2xl pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-2 border-r-2 border-[#c9a84c]/30 rounded-br-2xl pointer-events-none" />

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-2 -right-2 sm:-bottom-4 sm:-right-4 bg-gradient-to-br from-[#c9a84c] to-[#d4873a] rounded-xl sm:rounded-2xl p-3 sm:p-6 shadow-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="text-[#1a0f0a] font-serif-custom text-xl sm:text-3xl font-bold">5+</p>
              <p className="text-[#1a0f0a]/80 text-[8px] sm:text-xs font-medium">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#c9a84c] text-[10px] sm:text-xs tracking-[0.25em] uppercase font-semibold mb-3 sm:mb-4">
              Why Choose Us
            </span>
            <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-4 sm:mb-6">
              Crafted with{" "}
              <span className="text-gradient-gold">Passion</span>
            </h2>
            <p className="text-[#a0764a] text-sm sm:text-base mb-8 sm:mb-10 leading-relaxed">
              Every step of our process, from sourcing to brewing, is driven by an
              unwavering commitment to quality. We believe great coffee is not just
              a drink — it&apos;s an experience.
            </p>

            <div className="space-y-4 sm:space-y-5">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4 group"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.15)] flex items-center justify-center text-[#c9a84c] flex-shrink-0 group-hover:bg-[rgba(201,168,76,0.15)] transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-[#f0e0c8] text-sm sm:text-base font-medium mb-1">{feature.title}</h4>
                    <p className="text-[#6b5a4a] text-xs sm:text-sm">{feature.description}</p>
                  </div>
                  <Check className="w-4 h-4 text-[#c9a84c] mt-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
