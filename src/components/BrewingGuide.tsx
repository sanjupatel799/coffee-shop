"use client";

import { motion } from "motion/react";
import { Clock, Thermometer, Droplets, Coffee, Snowflake, TimerReset } from "lucide-react";

const methods = [
  {
    icon: <Coffee className="w-6 h-6" />,
    name: "French Press",
    time: "4 min",
    difficulty: "Easy",
    description: "Full-bodied immersion brewing for rich flavors",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    name: "Pour Over",
    time: "3 min",
    difficulty: "Medium",
    description: "Manual pour-over for clean, bright cups",
  },{icon: <TimerReset className="w-6 h-6" />,
    name: "AeroPress",
    time: "2 min",
    difficulty: "Easy",
    description: "Quick pressure brewing, smooth & clean",
  },
  {
    icon: <Thermometer className="w-6 h-6" />,
    name: "Espresso Machine",
    time: "30 sec",
    difficulty: "Advanced",
    description: "Concentrated extraction under pressure",
  },
  {
    icon: <Snowflake className="w-6 h-6" />,
    name: "Cold Brew Method",
    time: "12-24 hrs",
    difficulty: "Easy",
    description: "Slow steeped for smooth, low-acid coffee",
  },
];

const difficulties = ["Easy", "Medium", "Advanced"];

export default function BrewingGuide() {
  return (
    <section id="brewing" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#d4873a]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#c9a84c]/5 rounded-full blur-[100px]" />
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
            Brew Guide
          </span>
          <h2 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-3 sm:mb-4">
            Coffee Brewing{" "}
            <span className="text-gradient-gold">Guide</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4873a] mx-auto rounded-full" />
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {methods.map((method, index) => (
            <motion.div
              key={method.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="glass-card rounded-xl sm:rounded-2xl p-5 sm:p-6 text-center h-full">
                <motion.div
                  className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-5 rounded-2xl bg-[rgba(201,168,76,0.08)] flex items-center justify-center text-[#c9a84c] group-hover:bg-[rgba(201,168,76,0.15)] transition-all duration-300"
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                >
                  {method.icon}
                </motion.div>
                <h3 className="font-serif-custom text-lg sm:text-xl text-[#f0e0c8] mb-2 group-hover:text-gradient-gold transition-all duration-300">
                  {method.name}
                </h3>
                <p className="text-[#6b5a4a] text-xs sm:text-sm mb-4 sm:mb-5 leading-relaxed">
                  {method.description}
                </p>
                <div className="flex items-center justify-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-1.5 text-[#a0764a] text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {method.time}
                  </div>
                  <span className="text-[#6b5a4a]">|</span>
                  <span className={`text-xs font-medium ${
                    method.difficulty === "Easy" ? "text-green-400" :
                    method.difficulty === "Medium" ? "text-[#d4873a]" : "text-[#c9a84c]"
                  }`}>
                    {method.difficulty}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
