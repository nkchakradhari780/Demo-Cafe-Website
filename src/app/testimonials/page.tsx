"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  stars: number;
  review: string;
  source: string; // e.g., "The New York Times", "Michelin Guide"
}

export default function TestimonialsPage() {
  const [activeIdx, setActiveIdx] = useState(0);

  const keyReviews: Testimonial[] = [
    {
      id: 0,
      name: "Arthur Pendelton",
      role: "Chief Gastronomy Critic",
      stars: 5,
      review: "The Truffle & Burrata Pizza is a near-religious sensory event. Laurent possesses an outstanding skill for delivering intense, rich elements alongside fragile, clean acidity. The salon ambiance is purely majestic.",
      source: "The New York Times",
    },
    {
      id: 1,
      name: "Madame Geneviève",
      role: "Lead Gourmet Editor",
      stars: 5,
      review: "L'Ambre brings back the warm, human soul of high-end dining. Every customized plate feels like an intimate hand-sculpted gift. Sophie's Paris-Brest is quite easily the finest dessert in Manhattan.",
      source: "Gourmet Magazine",
    },
    {
      id: 2,
      name: "Michelin Guide Inspector",
      role: "Anonymous Inspector",
      stars: 5,
      review: "Exceptional ingredients sourced traceably with absolute culinary clarity. The balance of warm, glowing sunset lighting, sound cushioning, and delicate saffron tarts establishes a standard of casual dining luxury.",
      source: "Michelin Guide 2026",
    },
  ];

  const gridReviews = [
    {
      id: 10,
      name: "Julian Alvarez",
      role: "Private Member",
      stars: 5,
      review: "The reservation success confirmation pass is beautiful! The pistachio affogato served over hand-churned gelato with gold flakes is a masterwork. Truly our group's favorite salon.",
    },
    {
      id: 11,
      name: "Chloe Sterling",
      role: "Wine & Spirits Writer",
      stars: 5,
      review: "The Negroni smoked with fresh sage leaves and served over a single clear ice sphere is pure theater. A brilliant drink experience accompanied by incredible acoustic design.",
    },
    {
      id: 12,
      name: "Dr. Alistair Vance",
      role: "Milestone Host",
      stars: 5,
      review: "We reserved the Private Suite for our 25th anniversary. The service was flawless, the menu poetics were breathtaking, and the chef made a personal visit to our table. Exceptional class.",
    },
  ];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? keyReviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === keyReviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <article className="bg-cream min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              The Acclaim
            </span>
            <span className="h-[1px] w-6 bg-gold-dark" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-charcoal font-light leading-tight">
            Culinary <span className="font-normal italic text-gold-dark">Critiques</span>
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans font-light max-w-md mx-auto leading-relaxed">
            Discover what acclaimed NY food editors, Michelin inspectors, and our private club members say about their dining journeys at L&apos;Ambre.
          </p>
        </div>

        {/* 1. Large Animated Critic Carousel Panel */}
        <div className="max-w-4xl mx-auto bg-alabaster border border-gold/15 p-8 sm:p-16 relative overflow-hidden mb-24 shadow-sm">
          {/* Ambient Quote Background Icon */}
          <div className="absolute top-8 right-8 text-gold/10 pointer-events-none">
            <Quote size={120} />
          </div>

          <div className="relative z-10 flex flex-col items-center text-center space-y-8">
            {/* Sliding content */}
            <div className="min-h-[220px] sm:min-h-[160px] flex flex-col items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 flex flex-col items-center"
                >
                  {/* Star Ratings */}
                  <div className="flex space-x-1">
                    {[...Array(keyReviews[activeIdx].stars)].map((_, i) => (
                      <Star key={i} size={15} className="fill-gold text-gold" />
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="font-serif text-lg sm:text-2xl text-charcoal/90 italic leading-relaxed max-w-2xl px-4">
                    &quot;{keyReviews[activeIdx].review}&quot;
                  </p>

                  {/* Critic Bio details */}
                  <div className="space-y-1">
                    <h3 className="font-sans text-xs uppercase tracking-luxury font-bold text-charcoal">
                      {keyReviews[activeIdx].name}
                    </h3>
                    <p className="text-[10px] uppercase tracking-luxury text-gold-dark font-medium">
                      {keyReviews[activeIdx].role} • <span className="italic">{keyReviews[activeIdx].source}</span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Selector Controls bar */}
            <div className="flex items-center space-x-6 pt-4 border-t border-gold/10 w-full justify-center">
              <button
                onClick={handlePrev}
                className="p-2 border border-gold/20 hover:border-gold hover:text-gold text-charcoal/60 rounded-full transition-luxury cursor-pointer focus:outline-none"
                aria-label="Previous review"
              >
                <ChevronLeft size={18} />
              </button>

              <span className="text-[10px] font-sans tracking-luxury uppercase text-charcoal/40 font-semibold">
                {activeIdx + 1} / {keyReviews.length}
              </span>

              <button
                onClick={handleNext}
                className="p-2 border border-gold/20 hover:border-gold hover:text-gold text-charcoal/60 rounded-full transition-luxury cursor-pointer focus:outline-none"
                aria-label="Next review"
              >
                <ChevronRight size={18} />
              </button>
            </div>

          </div>
        </div>

        {/* 2. Board Grid of supplementary testimonials */}
        <div className="space-y-10">
          <h2 className="font-serif text-3xl text-charcoal font-light text-center">
            Member <span className="font-normal italic text-gold-dark">Conversations</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {gridReviews.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                key={item.id}
                className="bg-alabaster border border-gold/10 hover:border-gold p-8 flex flex-col justify-between space-y-6 transition-luxury"
              >
                <div className="space-y-4">
                  {/* Rating */}
                  <div className="flex space-x-0.5">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} size={11} className="fill-gold text-gold" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans font-light">
                    &quot;{item.review}&quot;
                  </p>
                </div>

                <div className="pt-2 border-t border-gold/5 flex flex-col">
                  <span className="text-[10px] uppercase tracking-luxury text-charcoal font-bold">{item.name}</span>
                  <span className="text-[9px] uppercase tracking-luxury text-gold-dark mt-0.5">{item.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </article>
  );
}
