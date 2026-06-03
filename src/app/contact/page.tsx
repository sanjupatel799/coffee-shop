"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <section className="relative py-12 sm:py-16 overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-serif-custom text-4xl sm:text-5xl md:text-6xl text-[#f0e0c8] mb-4 text-center">
              Get In <span className="text-gradient-gold">Touch</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[#a0764a] text-sm sm:text-base text-center max-w-xl mx-auto mb-12">
              Have a question, feedback, or just want to say hello? We&apos;d love to hear from you.
            </motion.p>

            <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 max-w-5xl mx-auto">
              {/* Contact Info */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                {[
                  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@brewhaven.com" },
                  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+91 1800-BREW-HAVEN" },
                  { icon: <MapPin className="w-5 h-5" />, label: "Address", value: "42 Coffee Street, Indiranagar, Bangalore 560038" },
                  { icon: <Clock className="w-5 h-5" />, label: "Hours", value: "Mon-Sat: 7AM - 10PM, Sun: 8AM - 8PM" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.15)] flex items-center justify-center text-[#c9a84c] flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[#f0e0c8] text-sm font-medium mb-0.5">{item.label}</p>
                      <p className="text-[#a0764a] text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Contact Form */}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 sm:space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#a0764a] text-xs mb-1.5">Name</label>
                        <input type="text" required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl px-4 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all" placeholder="Your name" />
                      </div>
                      <div>
                        <label className="block text-[#a0764a] text-xs mb-1.5">Email</label>
                        <input type="email" required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl px-4 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all" placeholder="your@email.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[#a0764a] text-xs mb-1.5">Subject</label>
                      <input type="text" required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl px-4 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all" placeholder="How can we help?" />
                    </div>
                    <div>
                      <label className="block text-[#a0764a] text-xs mb-1.5">Message</label>
                      <textarea rows={4} required className="w-full bg-white/5 border border-[rgba(160,118,74,0.2)] rounded-xl px-4 py-3 text-[#f0e0c8] text-sm placeholder:text-[#6b5a4a] focus:outline-none focus:border-[#c9a84c]/50 transition-all resize-none" placeholder="Write your message..." />
                    </div>
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] py-3.5 rounded-xl text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#c9a84c]/20 transition-all">
                      <Send className="w-4 h-4" /> Send Message
                    </motion.button>
                  </form>
                ) : (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-2xl p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
                      <Check className="w-8 h-8 text-[#c9a84c]" />
                    </div>
                    <h3 className="font-serif-custom text-xl text-[#f0e0c8] mb-2">Message Sent!</h3>
                    <p className="text-[#6b5a4a] text-sm">We&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
