import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import GSAPAnimations from "@/components/GSAPAnimations";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brew Haven — Premium Coffee | Discover the Art of Perfect Coffee",
  description:
    "Handpicked beans sourced from the finest coffee farms around the world. Explore our collection of premium coffee varieties, from classic espresso to specialty blends.",
  keywords:
    "coffee, premium coffee, espresso, cappuccino, latte, cold brew, coffee shop, specialty coffee, roasted coffee beans",
  openGraph: {
    title: "Brew Haven — Premium Coffee",
    description:
      "Discover the Art of Perfect Coffee. Handpicked beans from the finest farms.",
    type: "website",
    locale: "en_US",
    siteName: "Brew Haven",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#1a0f0a] text-[#f0e0c8] antialiased overflow-x-hidden font-sans">
        <SmoothScroll />
        <GSAPAnimations />
        {children}
      </body>
    </html>
  );
}
