"use client";

import { motion } from "motion/react";
import { Coffee, Award, Users, Heart, Shield, Sprout } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

// 🖼️ IMAGES: Coffee images for the About page
import coffee15Img from "@/assets/coffee15.jpg";
import coffee16Img from "@/assets/coffee16.jpg";
import coffee17Img from "@/assets/coffee17.jpg";

const values = [
  { icon: <Sprout className="w-6 h-6" />, title: "Sustainable Sourcing", desc: "We partner directly with farmers who practice ethical and sustainable farming methods." },
  { icon: <Award className="w-6 h-6" />, title: "Premium Quality", desc: "Every batch is graded by certified Q-graders to ensure exceptional quality standards." },
  { icon: <Heart className="w-6 h-6" />, title: "Crafted with Love", desc: "Our passion for coffee drives everything we do, from sourcing to the final cup." },
  { icon: <Shield className="w-6 h-6" />, title: "Direct Trade", desc: "Fair prices for farmers mean better beans and better livelihoods for growing communities." },
];

const team = [
  { name: "Arjun Mehta", role: "Founder & Head Roaster", initial: "A" },
  { name: "Priya Sharma", role: "Master Barista", initial: "P" },
  { name: "Raj Kapoor", role: "Head of Sourcing", initial: "R" },
  { name: "Meera Patel", role: "Coffee Educator", initial: "M" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        {/* Hero */}
        <section className="relative py-16 sm:py-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            {/* 🖼️ IMAGE: coffee2.jpg - About page hero background */}
            <div className="absolute inset-0 z-0 opacity-20">
              <Image
                src={coffee15Img}
                alt=""
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="relative z-10 text-center">
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#f0e0c8] mb-4">
                Our <span className="text-gradient-gold">Story</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[#a0764a] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
                Brew Haven was born from a simple belief: that great coffee has the power to bring people together. Founded in 2020, we set out to create a coffee experience that honors the craft, the farmers, and the moment.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Image Showcase */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {/* 🖼️ IMAGE: coffee4.jpg - Coffee preparation showcase */}
            <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-[rgba(160,118,74,0.2)]">
              <Image
                src={coffee16Img}
                alt="Coffee preparation"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.4)] to-transparent" />
            </div>
            {/* 🖼️ IMAGE: coffee5.jpg - Coffee art showcase */}
            <div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden border border-[rgba(160,118,74,0.2)]">
              <Image
                src={coffee17Img}
                alt="Coffee art"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.4)] to-transparent" />
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[rgba(201,168,76,0.08)] flex items-center justify-center text-[#c9a84c]">{v.icon}</div>
                <h3 className="font-serif-custom text-lg text-[#f0e0c8] mb-2">{v.title}</h3>
                <p className="text-[#6b5a4a] text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-serif-custom text-3xl sm:text-4xl text-[#f0e0c8] mb-3">Meet Our <span className="text-gradient-gold">Team</span></h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card rounded-2xl p-6 text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#d4873a] flex items-center justify-center text-[#1a0f0a] font-serif-custom text-2xl font-bold">{member.initial}</div>
                <h3 className="font-serif-custom text-lg text-[#f0e0c8] mb-1">{member.name}</h3>
                <p className="text-[#6b5a4a] text-sm">{member.role}</p>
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
