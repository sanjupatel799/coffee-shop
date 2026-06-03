"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function GSAPAnimations() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Animate section headers - target the section container, not individual elements
    const sections = document.querySelectorAll("main section");
    sections.forEach((section) => {
      const header = section.querySelector(".section-header");
      if (!header) return;

      gsap.fromTo(
        header,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Animate content cards within main - scoped to main content only
    const mainCards = document.querySelectorAll("main .glass-card");
    mainCards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: (i % 4) * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Animate category icons with a bounce effect
    const categoryIcons = document.querySelectorAll("main .category-icon-wrapper");
    categoryIcons.forEach((icon) => {
      gsap.fromTo(
        icon,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: icon,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Animate timeline nodes with rotation
    const timelineNodes = document.querySelectorAll("main .timeline-node");
    timelineNodes.forEach((node) => {
      gsap.fromTo(
        node,
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: node,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Stat numbers animation
    const statCards = document.querySelectorAll("main .stat-card");
    statCards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { y: 30, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: i * 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    // Refresh ScrollTrigger on any layout changes
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
