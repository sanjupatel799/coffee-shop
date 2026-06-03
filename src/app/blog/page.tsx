"use client";

import { motion } from "motion/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";

// 🖼️ IMAGES: Coffee images for blog article listing
import coffee1Img from "@/assets/coffee1.jpg";
import coffee2Img from "@/assets/coffee2.jpg";
import coffee3Img from "@/assets/coffee3.jpg";
import coffee4Img from "@/assets/coffee4.jpg";
import coffeeBeans1Img from "@/assets/coffeeBeans_1.jpg";
import coffee5Img from "@/assets/coffee5.jpg";

const articles = [
  { title: "How to Brew the Perfect Espresso at Home", author: "Priya Sharma", date: "May 15, 2026", slug: "perfect-espresso-guide", excerpt: "Master the art of espresso extraction with our comprehensive guide.", img: coffee1Img },
  { title: "Arabica vs Robusta: What's the Difference?", author: "Arjun Patel", date: "May 10, 2026", slug: "arabica-vs-robusta", excerpt: "Explore the key differences between the world's two most popular coffee bean varieties.", img: coffeeBeans1Img },
  { title: "5 Coffee Brewing Mistakes Beginners Make", author: "Priya Sharma", date: "May 5, 2026", slug: "brewing-mistakes", excerpt: "Avoid these common pitfalls to elevate your home coffee brewing.", img: coffee3Img },
  { title: "The History of Coffee Around the World", author: "Meera Kapoor", date: "April 28, 2026", slug: "history-of-coffee", excerpt: "From Ethiopian legends to global phenomenon — trace coffee's journey through history.", img: coffee4Img },
  { title: "Guide to Coffee Roast Levels", author: "Arjun Patel", date: "April 20, 2026", slug: "coffee-roast-levels", excerpt: "Understanding light, medium, and dark roasts to find your perfect cup.", img: coffee2Img },
  { title: "The Art of Latte Art", author: "Meera Kapoor", date: "April 12, 2026", slug: "latte-art-guide", excerpt: "Learn the basics of creating beautiful latte art at home.", img: coffee5Img },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <section className="relative py-12 sm:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#f0e0c8] mb-3">
              Coffee <span className="text-gradient-gold">Blog</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[#a0764a] text-sm sm:text-base">
              Stories, guides, and insights from our coffee experts
            </motion.p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
              >
                <Link href={`/blog/${article.slug}`} className="block h-full">
                  <div className="glass-card rounded-2xl overflow-hidden h-full">
                    {/* 🖼️ IMAGE: Blog article card thumbnail */}
                    <div className="relative h-40 overflow-hidden">
                      <Image
                        src={article.img}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.6)] to-transparent" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3 text-[#6b5a4a] text-xs">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {article.author}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                      </div>
                      <h3 className="font-serif-custom text-lg text-[#f0e0c8] mb-2 group-hover:text-gradient-gold transition-all line-clamp-2">{article.title}</h3>
                      <p className="text-[#6b5a4a] text-sm mb-4 line-clamp-2">{article.excerpt}</p>
                      <span className="inline-flex items-center gap-1.5 text-[#c9a84c] text-xs font-medium uppercase tracking-wider hover:gap-2.5 transition-all">
                        Read More <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
