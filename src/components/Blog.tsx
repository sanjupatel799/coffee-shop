"use client";

import { motion } from "motion/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// 🖼️ IMAGES: Coffee images for blog article cards
import coffeeBeans1Img from "@/assets/coffeeBeans_1.jpg";
import coffeeBeans2Img from "@/assets/coffee-beans_2.jpg";
import coffeeBeans3Img from "@/assets/coffee_beans_3.jpg";
import coffee17Img from "@/assets/coffee17.jpg";

const articles = [
  {
    title: "How to Brew the Perfect Espresso at Home",
    author: "Priya Sharma",
    date: "May 15, 2026",
    excerpt: "Master the art of espresso extraction with our comprehensive guide — from grind size to brew ratio.",
    slug: "perfect-espresso-guide",
    img: coffeeBeans1Img,
  },
  {
    title: "Arabica vs Robusta: What's the Difference?",
    author: "Arjun Patel",
    date: "May 10, 2026",
    excerpt: "Explore the key differences between the world's two most popular coffee bean varieties.",
    slug: "arabica-vs-robusta",
    img: coffeeBeans2Img,
  },
  {
    title: "5 Coffee Brewing Mistakes Beginners Make",
    author: "Priya Sharma",
    date: "May 5, 2026",
    excerpt: "Avoid these common pitfalls to elevate your home coffee brewing from good to exceptional.",
    slug: "brewing-mistakes",
    img: coffeeBeans3Img,
  },
  {
    title: "The History of Coffee Around the World",
    author: "Meera Kapoor",
    date: "April 28, 2026",
    excerpt: "From Ethiopian legends to global phenomenon — trace coffee's remarkable journey through history.",
    slug: "history-of-coffee",
    img: coffee17Img,
  },
];

export default function Blog() {
  return (
    <section id="blog" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(201,168,76,0.02)] to-transparent" />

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
            Our Blog
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Coffee{" "}
            <span className="text-gradient-gold">Stories</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group"
            >
              <Link href={`/blog/${article.slug}`} className="block h-full">
                <div className="glass-card rounded-xl sm:rounded-2xl overflow-hidden h-full">
                  {/* 🖼️ IMAGE: Blog article thumbnail */}
                  <div className="relative h-36 sm:h-40 overflow-hidden">
                    <Image
                      src={article.img}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.6)] to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-3 mb-3 text-[#6b5a4a] text-[10px] sm:text-xs">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" /> {article.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {article.date}
                      </span>
                    </div>
                    <h3 className="font-serif-custom text-base sm:text-lg text-[#f0e0c8] mb-2 group-hover:text-gradient-gold transition-all duration-300 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-[#6b5a4a] text-xs sm:text-sm mb-4 line-clamp-2">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[#c9a84c] text-xs font-medium uppercase tracking-wider group-hover:gap-2.5 transition-all duration-300">
                      Read More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8 sm:mt-12"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 border border-[rgba(160,118,74,0.3)] hover:border-[#c9a84c]/50 text-[#f0e0c8] px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wider uppercase transition-all duration-300 hover:bg-white/5"
          >
            View All Articles <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
