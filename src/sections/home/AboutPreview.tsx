"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/Button";

export default function AboutPreview() {
  return (
    <section className="py-24 bg-alabaster border-t border-gold/10 px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Side: Editorial Image Block */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative flex justify-center items-center"
        >
          {/* Back Gold Border Frame */}
          <div className="absolute top-6 left-6 w-[85%] h-[90%] border border-gold/40 z-0 hidden sm:block" />
          
          {/* Main Image Wrapper */}
          <div className="relative w-full sm:w-[85%] h-[400px] sm:h-[500px] overflow-hidden z-10 border border-gold/10">
            <Image
              src="/images/chef.png"
              alt="Executive Chef Marc Laurent"
              fill
              sizes="(max-w-768px) 100vw, 50vw"
              className="object-cover object-center transition-luxury hover:scale-103"
            />
          </div>
          
          {/* Gold Decorative Corner Badge */}
          <div className="absolute -bottom-4 -right-4 bg-cream border border-gold/20 p-6 shadow-lg z-20 text-center max-w-[160px] hidden sm:block">
            <p className="font-serif text-3xl text-gold-dark font-medium leading-none">15+</p>
            <p className="text-[9px] uppercase tracking-luxury text-charcoal/70 font-semibold mt-2">
              Years of Culinary Craft
            </p>
          </div>
        </motion.div>

        {/* Right Side: Philosophy Text Block */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start space-y-6 lg:space-y-8"
        >
          <div className="flex items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              Our Gastronomic Philosophy
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light leading-tight">
            Crafting Culinary <br />
            <span className="font-normal italic text-gold-dark">Narratives of Love</span>
          </h2>

          <div className="space-y-4 text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans font-light">
            <p>
              Under the culinary vision of our acclaimed Executive Chef Marc Laurent, L&apos;Ambre bridges the boundary between classical refinement and modern innovation. Every plate is approached as a blank canvas designed to satisfy the senses.
            </p>
            <p className="italic font-serif text-gold-dark text-sm sm:text-base pr-4 leading-normal">
              &quot;Gastronomy is the sensory art of translating soil, sun, and memory onto a singular plate. At L&apos;Ambre, we want every single bite to feel like a timeless memory.&quot;
            </p>
            <p>
              We source exclusively from boutique regional organic growers, sustainable day-boat fisheries, and small-batch European purveyors to ensure that our materials reflect the highest standards of culinary luxury.
            </p>
          </div>

          <div className="pt-2">
            <Button href="/about" variant="primary">
              Discover Our Story
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
