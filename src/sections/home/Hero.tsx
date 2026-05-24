"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/Button";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-cream px-6">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_ambiance.png"
          alt="L'Ambre Fine Dining Ambiance"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105"
        />
        {/* Soft, high-end warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-transparent md:bg-gradient-to-r md:from-cream/98 md:via-cream/90 md:to-cream/10" />
        <div className="absolute inset-0 bg-charcoal/5" />
      </div>

      {/* Hero Content Panel */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-20">
        <div className="md:col-span-8 lg:col-span-7 flex flex-col items-start space-y-6 md:space-y-8">
          
          {/* Decorative Gold Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center space-x-3"
          >
            <span className="h-[1px] w-8 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              The Art of High-End Gastronomy
            </span>
          </motion.div>

          {/* Luxury Main Title */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-charcoal leading-[1.05] font-light"
            >
              Where Passion <br />
              <span className="font-normal italic text-gold-dark">Meets Elegance</span>
            </motion.h1>
          </div>

          {/* Subtitle Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm lg:text-base text-charcoal/70 leading-relaxed max-w-lg font-sans"
          >
            Indulge in a curated sensory narrative at L&apos;Ambre. From artisanal wood-fired creations to delicate, gold-shimmering pastries, every dish is an absolute masterpiece of sensory delight.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-2"
          >
            <Button href="/menu" variant="primary" className="w-full sm:w-auto">
              View Gastronomy Menu
            </Button>
            <Button href="/reservation" variant="secondary" className="w-full sm:w-auto">
              Book a Table
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Bottom Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center space-y-2 z-10 opacity-70">
        <span className="text-[9px] uppercase tracking-luxury text-gold-dark font-semibold">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gold-dark/40"
        />
      </div>
    </section>
  );
}
