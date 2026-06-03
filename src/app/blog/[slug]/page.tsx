"use client";

import { motion } from "motion/react";
import { Calendar, User, ArrowLeft, Clock, Heart, Share2 } from "lucide-react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Link from "next/link";
import { useParams } from "next/navigation";

// 🖼️ IMAGES: Feature images for each blog article
import coffee6Img from "@/assets/coffee6.jpg";
import coffee7Img from "@/assets/coffee7.jpg";
import coffee8Img from "@/assets/coffee8.jpg";
import coffee9Img from "@/assets/coffee9.jpg";
import coffee10Img from "@/assets/coffee10.jpg";
import coffee11Img from "@/assets/coffee11.jpg";

const articleImages: Record<string, any> = {
  "perfect-espresso-guide": coffee6Img,
  "arabica-vs-robusta": coffee7Img,
  "brewing-mistakes": coffee8Img,
  "history-of-coffee": coffee9Img,
  "coffee-roast-levels": coffee10Img,
  "latte-art-guide": coffee11Img,
};

const articles: Record<string, { title: string; author: string; date: string; content: string; readTime: string }> = {
  "perfect-espresso-guide": {
    title: "How to Brew the Perfect Espresso at Home",
    author: "Priya Sharma",
    date: "May 15, 2026",
    readTime: "8 min read",
    content: `
Brewing the perfect espresso at home is both an art and a science. Whether you're a beginner or looking to refine your technique, this guide will help you pull café-quality shots.

## 1. Start with Quality Beans

The foundation of any great espresso is fresh, high-quality coffee beans. Look for beans roasted within the past 2-4 weeks and store them in an airtight container away from light and heat.

## 2. Get the Right Grind

Espresso requires a fine, consistent grind. The perfect grind should feel like powdered sugar — not too coarse (which leads to under-extraction) and not too fine (which causes over-extraction and bitterness).

## 3. Dial in Your Dose

A standard double espresso uses 18-20 grams of coffee. Use a scale to measure precisely — consistency is key to repeatable results.

## 4. Distribute and Tamp Evenly

After grinding, distribute the coffee evenly in the portafilter. Tamp with firm, level pressure — about 30 pounds of force. An uneven tamp leads to channeling and uneven extraction.

## 5. Perfect Your Extraction

Aim for a 1:2 ratio (e.g., 18g coffee to 36g liquid) in 25-30 seconds. If it runs too fast, grind finer. Too slow? Grind coarser.

## 6. Temperature Matters

Your water should be between 195°F and 205°F (90°C to 96°C). Too hot and you'll burn the coffee; too cool and you'll under-extract.

## 7. Practice Makes Perfect

Don't be discouraged if your first shots aren't perfect. Keep notes on your grind size, dose, and extraction time. With practice, you'll develop the intuition to consistently brew amazing espresso at home.
    `,
  },
  "arabica-vs-robusta": {
    title: "Arabica vs Robusta: What's the Difference?",
    author: "Arjun Patel",
    date: "May 10, 2026",
    readTime: "6 min read",
    content: `
When choosing coffee, you've likely seen bags labeled "100% Arabica" or "Robusta blend." But what do these terms actually mean?

## Arabica (Coffea Arabica)

Arabica is the most popular coffee species, accounting for about 60% of global production. It's known for its smooth, complex flavor profile with notes of fruit, sugar, and chocolate.

**Characteristics:**
- Grows at higher altitudes (600-2000m)
- More delicate and prone to disease
- Lower caffeine content (1.2-1.5%)
- Sweeter, more acidic flavor
- Prized by specialty coffee roasters

## Robusta (Coffea Canephora)

Robusta is hardier and easier to cultivate, making it more affordable. It has a stronger, more bitter taste with earthy and nutty notes.

**Characteristics:**
- Grows at lower altitudes (0-800m)
- More resistant to pests and disease
- Higher caffeine content (2.2-2.7%)
- More bitter, less acidic flavor
- Creates a thicker crema in espresso

## Which Should You Choose?

For pour-over, drip coffee, and single-origin experiences, Arabica is the clear winner. For espresso blends, a small amount of Robusta can add body and crema. Ultimately, the best choice depends on your personal taste preference.
    `,
  },
  "brewing-mistakes": {
    title: "5 Coffee Brewing Mistakes Beginners Make",
    author: "Priya Sharma",
    date: "May 5, 2026",
    readTime: "5 min read",
    content: `
Even dedicated coffee lovers make mistakes. Here are five common brewing errors and how to fix them.

## 1. Using Stale Coffee

Coffee is a perishable product. After roasting, beans start to degas and lose flavor. Always check the roast date and use beans within 2-4 weeks of roasting.

## 2. Incorrect Grind Size

Each brewing method requires a specific grind size. Using the wrong grind leads to under or over-extraction. Invest in a quality burr grinder for consistent results.

## 3. Wrong Water Temperature

Water that's too hot burns the coffee, while water that's too cool under-extracts it. Aim for 195-205°F (90-96°C) for optimal extraction.

## 4. Inaccurate Coffee-to-Water Ratio

Using too little coffee produces weak, watery brew. Too much creates an overly strong, bitter cup. A good starting point is 1:16 coffee to water ratio (e.g., 15g coffee to 240ml water).

## 5. Not Cleaning Your Equipment

Coffee oils accumulate quickly and become rancid, ruining the flavor of fresh brew. Clean your equipment after every use for the best tasting coffee.

Fix these five issues and you'll instantly notice a dramatic improvement in your home brewed coffee.
    `,
  },
  "history-of-coffee": {
    title: "The History of Coffee Around the World",
    author: "Meera Kapoor",
    date: "April 28, 2026",
    readTime: "10 min read",
    content: `
Coffee's journey from ancient forests to modern cafes is a fascinating story spanning centuries and continents.

## Ethiopian Origins

According to legend, a goat herder named Kaldi discovered coffee in the 9th century when he noticed his goats becoming energetic after eating berries from a certain tree. The story may be apocryphal, but Ethiopia is indeed the birthplace of coffee.

## The Arabian Peninsula

By the 15th century, coffee was being grown and traded in the Arabian Peninsula. The port of Mocha in Yemen became synonymous with coffee. Coffee houses, called qahveh khaneh, became centers of social activity.

## Coffee Arrives in Europe

Coffee reached Europe in the 17th century and quickly gained popularity. Coffee houses sprang up across England, France, and Italy, becoming hubs for intellectual and political discussion.

## The New World

European colonists brought coffee to the Americas, where it thrived in the tropical climates of Brazil, Colombia, and Central America. Today, Brazil is the world's largest coffee producer.

## Modern Coffee Culture

The third wave coffee movement, beginning in the early 2000s, emphasized specialty coffee, direct trade, and the artisanal craft of coffee making. Today, coffee culture continues to evolve with new brewing methods and a focus on sustainability.
    `,
  },
  "coffee-roast-levels": {
    title: "Guide to Coffee Roast Levels",
    author: "Arjun Patel",
    date: "April 20, 2026",
    readTime: "7 min read",
    content: `
Understanding coffee roast levels helps you choose the perfect bean for your taste preferences and brewing method.

## Light Roast

Light brown color, no oil on surface. The beans are roasted to an internal temperature of 356-401°F (180-205°C).

**Taste:** Bright, acidic, fruity, and complex. The original flavors of the bean are preserved.

**Best for:** Pour-over, drip coffee, AeroPress.

## Medium Roast

Medium brown color, dry surface. Roasted to 410-428°F (210-220°C).

**Taste:** Balanced flavor, aroma, and acidity. Slightly sweeter than light roast with more body.

**Best for:** Drip coffee, French press, espresso blends.

## Medium-Dark Roast

Rich dark brown color, slight oil on surface. Roasted to 437-446°F (225-230°C).

**Taste:** Full-bodied with low acidity. Notes of chocolate, nuts, and caramel become prominent.

**Best for:** Espresso, milk-based drinks.

## Dark Roast

Very dark brown to almost black, shiny oily surface. Roasted to 464-482°F (240-250°C).

**Taste:** Bold, smoky, and intense with low acidity. The roast flavor dominates over the bean's origin characteristics.

**Best for:** Espresso, cold brew, strong drip coffee.
    `,
  },
  "latte-art-guide": {
    title: "The Art of Latte Art",
    author: "Meera Kapoor",
    date: "April 12, 2026",
    readTime: "6 min read",
    content: `
Latte art transforms a simple cup of coffee into a visual masterpiece. Here's how to get started.

## The Basics

Latte art requires properly steamed milk with a smooth, velvety microfoam. The milk should have small, uniform bubbles — not large, foamy bubbles.

## Essential Tools

- Espresso machine with steam wand
- Metal milk pitcher
- Fresh, cold whole milk (full-fat produces the best microfoam)
- Fresh espresso with crema

## The Pouring Technique

Start by tilting your cup at a 45-degree angle. Pour the milk gently into the center of the crema from about 2-3 inches above the surface.

## Basic Patterns

**Heart:** Pour steadily in the center, then pull through at the end.

**Rosetta:** Wiggle the pitcher while pouring to create leaf-like patterns.

**Tulip:** Pour in layers, pushing forward with each layer to build petals.

## Practice Tips

- Use water with a drop of dish soap to practice without wasting coffee
- Focus on consistent milk texture first
- Watch tutorials and practice daily
- Don't get discouraged — even baristas take months to master latte art

With patience and practice, you'll be creating beautiful latte art that impresses guests and elevates your coffee experience.
    `,
  },
};

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const article = articles[slug];
  const featureImg = articleImages[slug];

  if (!article) {
    return (
      <>
        <Navbar />
        <main className="pt-28 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif-custom text-3xl text-[#f0e0c8] mb-4">Article Not Found</h1>
            <p className="text-[#6b5a4a] mb-6">The article you're looking for doesn't exist.</p>
            <Link href="/blog" className="text-[#c9a84c] hover:underline">← Back to Blog</Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm mb-6 sm:mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>

            {/* 🖼️ IMAGE: Blog article featured image */}
            {featureImg && (
              <div className="relative h-48 sm:h-64 md:h-80 rounded-2xl sm:rounded-3xl overflow-hidden mb-6 sm:mb-8 border border-[rgba(160,118,74,0.2)]">
                <Image
                  src={featureImg}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 720px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,15,10,0.3)] to-transparent" />
              </div>
            )}

            <div className="flex items-center gap-4 text-[#6b5a4a] text-xs sm:text-sm mb-4">
              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {article.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
            </div>

            <h1 className="font-serif-custom text-3xl sm:text-4xl md:text-5xl text-[#f0e0c8] mb-6 sm:mb-8 leading-tight">
              {article.title}
            </h1>

            <div className="flex items-center gap-3 mb-8 sm:mb-12 pb-8 border-b border-[rgba(160,118,74,0.15)]">
              <button className="flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm transition-colors">
                <Heart className="w-4 h-4" /> Like
              </button>
              <button className="flex items-center gap-2 text-[#a0764a] hover:text-[#c9a84c] text-sm transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>

            <div className="prose prose-invert max-w-none">
              {article.content.split('\n').map((line, i) => {
                if (line.startsWith('## ')) {
                  return <h2 key={i} className="font-serif-custom text-xl sm:text-2xl text-[#f0e0c8] mt-8 mb-4">{line.replace('## ', '')}</h2>;
                }
                if (line.startsWith('**') && line.endsWith('**')) {
                  return <p key={i} className="text-[#f0e0c8] font-medium mb-2">{line.replace(/\*\*/g, '')}</p>;
                }
                if (line.startsWith('- ')) {
                  return <li key={i} className="text-[#a0764a] text-sm sm:text-base ml-4 mb-1">{line.replace('- ', '')}</li>;
                }
                if (line.trim() === '') return <br key={i} />;
                return <p key={i} className="text-[#a0764a] text-sm sm:text-base leading-relaxed mb-4">{line}</p>;
              })}
            </div>

            <div className="mt-12 pt-8 border-t border-[rgba(160,118,74,0.15)]">
              <Link href="/blog" className="text-[#c9a84c] hover:underline text-sm">← Back to all articles</Link>
            </div>
          </motion.div>
        </article>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
