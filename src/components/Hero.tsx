"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Coffee, ChevronDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// 🖼️ IMAGE: coffee1.jpg - Main Hero visual (coffee cup/coffee scene)
import heroCoffeeImg from "@/assets/coffee1.jpg";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: any[] = [];
    let mouseX = 0, mouseY = 0;
    let animationId: number;
    let isAnimating = true;

    const resize = () => {
      const hero = heroRef.current;
      if (!hero) return;
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    class Particle {
      x: number; y: number; size: number;
      speedX: number; speedY: number;
      opacity: number; color: string;
      pulse: number; pulseSpeed: number;
      currentOpacity = 0;

      constructor() {
        const cw = canvas!.width;
        const ch = canvas!.height;
        this.x = Math.random() * cw;
        this.y = Math.random() * ch;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.4 + 0.1;
        this.color = Math.random() > 0.5 ? "#c9a84c" : "#d4873a";
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.02 + Math.random() * 0.02;
      }

      update(mx: number, my: number) {
        this.pulse += this.pulseSpeed;
        const dx = mx - this.x;
        const dy = my - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const force = (150 - dist) / 150;
          this.speedX -= (dx / dist) * force * 0.02;
          this.speedY -= (dy / dist) * force * 0.02;
        }
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedX *= 0.99;
        this.speedY *= 0.99;
        const cw = canvas!.width;
        const ch = canvas!.height;
        if (this.x < -10) this.x = cw + 10;
        if (this.x > cw + 10) this.x = -10;
        if (this.y < -10) this.y = ch + 10;
        if (this.y > ch + 10) this.y = -10;
        this.currentOpacity = this.opacity * (0.6 + 0.4 * Math.sin(this.pulse));
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.currentOpacity || this.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    const init = () => {
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 80);
      particles = Array.from({ length: count }, () => new Particle());
    };

    const animate = () => {
      if (!isAnimating || !ctx) return;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      particles.forEach((p) => {
        p.update(mouseX, mouseY);
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const onMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    document.addEventListener("mousemove", onMouse);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isAnimating = entry.isIntersecting;
          if (isAnimating) animate();
          else if (animationId) cancelAnimationFrame(animationId);
        });
      },
      { threshold: 0 }
    );
    if (heroRef.current) observer.observe(heroRef.current);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("mousemove", onMouse);
      observer.disconnect();
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Background Glows */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c9a84c]/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#d4873a]/10 rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-[#a0764a]/8 rounded-full blur-[80px] animate-float-slow" />
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-[1] bg-grid opacity-50" />

      {/* Decorative Coffee Beans */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-[10%] w-6 h-6 rounded-full bg-[#4a2810] border border-[#6b3a1f] opacity-40"
          animate={{ y: [0, -15, 0], rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-[15%] w-4 h-4 rounded-full bg-[#4a2810] border border-[#6b3a1f] opacity-30"
          animate={{ y: [0, -10, 0], rotate: [0, -360] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-1/3 left-[8%] w-5 h-5 rounded-full bg-[#4a2810] border border-[#6b3a1f] opacity-35"
          animate={{ y: [0, -12, 0], rotate: [0, 360] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-[10%] w-3 h-3 rounded-full bg-[#4a2810] border border-[#6b3a1f] opacity-25"
          animate={{ y: [0, -8, 0], rotate: [0, -360] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Tagline Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-[rgba(201,168,76,0.2)] rounded-full px-4 sm:px-5 py-2 mb-6 sm:mb-8"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-[#c9a84c]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-[#a0764a] text-[10px] sm:text-xs tracking-[0.15em] uppercase font-medium">
                Freshly Brewed Every Morning
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-custom text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight mb-4 sm:mb-6"
            >
              <span className="text-[#f0e0c8] block">Discover the</span>
              <span className="text-gradient-gold block">
                Art of Perfect
              </span>
              <span className="text-[#f0e0c8] block">Coffee</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-[#a0764a] text-base sm:text-lg max-w-lg mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed"
            >
              Handpicked beans sourced from the finest coffee farms around the world.
              Every cup tells a story of{" "}
              <span className="text-[#c9a84c] font-medium">craftsmanship</span> and{" "}
              <span className="text-[#d4873a] font-medium">passion</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/shop"
                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] text-[#1a0f0a] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm font-bold tracking-wider uppercase overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#c9a84c]/30"
              >
                <span className="relative z-10 flex items-center gap-2 sm:gap-3">
                  <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />
                  Shop Now
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#d4b34d] to-[#d9923f] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <button
                onClick={() => scrollTo("#categories")}
                className="inline-flex items-center justify-center gap-2 sm:gap-3 border border-[rgba(160,118,74,0.3)] hover:border-[#c9a84c]/50 text-[#f0e0c8] px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-sm font-bold tracking-wider uppercase transition-all duration-300 hover:bg-white/5"
              >
                Explore Menu
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </motion.div>

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-4 sm:gap-6 mt-8 sm:mt-12 justify-center lg:justify-start"
            >
              {[
                { label: "50+ Varieties", color: "text-[#c9a84c]" },
                { label: "Premium Quality", color: "text-[#d4873a]" },
                { label: "Free Shipping", color: "text-[#c9a84c]" },
              ].map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-2 text-[#6b5a4a] text-xs sm:text-sm"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c]" />
                  {h.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right - Coffee Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="relative order-1 lg:order-2 flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Background Glows */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/15 via-transparent to-[#d4873a]/15 rounded-full blur-[80px] animate-pulse-slow" />

              {/* Image Container */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full max-w-[400px] mx-auto"
                >
                  {/* 🖼️ IMAGE: coffee1.jpg - Main hero coffee visual */}
                  <div className="relative aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-[#c9a84c]/10 border border-[rgba(160,118,74,0.2)]">
                    <Image
                      src={heroCoffeeImg}
                      alt="Premium coffee cup"
                      fill
                      className="object-cover"
                      priority
                      sizes="(max-width: 768px) 90vw, 400px"
                    />
                    {/* Gradient overlay for better text readability if needed */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.3)] to-transparent" />
                  </div>

                  {/* Floating coffee beans decoration */}
                  <motion.div
                    className="absolute -right-4 top-10 w-6 h-6 rounded-full bg-[#4a2810] border border-[#6b3a1f] shadow-lg"
                    animate={{ y: [0, -10, 0], rotate: [0, 360] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.div
                    className="absolute -left-4 bottom-16 w-5 h-5 rounded-full bg-[#4a2810] border border-[#6b3a1f] shadow-lg"
                    animate={{ y: [0, -8, 0], rotate: [0, -360] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  />
                  <motion.div
                    className="absolute -top-2 left-1/4 w-4 h-4 rounded-full bg-[#4a2810] border border-[#6b3a1f] shadow-lg"
                    animate={{ y: [0, -6, 0], rotate: [0, 360] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  />
                </motion.div>
              </div>

              {/* Scroll Indicator */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
              >
                <motion.span
                  className="text-[#6b5a4a] text-[10px] tracking-[0.2em] uppercase"
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  Scroll
                </motion.span>
                <div className="w-5 h-8 border border-[rgba(160,118,74,0.3)] rounded-full flex justify-center">
                  <div className="w-1 h-2 bg-[#c9a84c] rounded-full mt-2 animate-scroll-dot" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
