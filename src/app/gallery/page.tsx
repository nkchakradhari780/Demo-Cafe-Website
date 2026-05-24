"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
  span: string; // Tailwind grid span configuration
}

export default function GalleryPage() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const images: GalleryImage[] = [
    {
      id: 0,
      src: "/images/hero_ambiance.png",
      alt: "L'Ambre main dining room table setting",
      title: "The Main Dining Room",
      category: "Ambiance",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      id: 1,
      src: "/images/pizza.png",
      alt: "Close-up of Truffle and Burrata Pizza",
      title: "Truffle & Burrata Crafting",
      category: "Pizza",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 2,
      src: "/images/coffee.png",
      alt: "Exquisite Pistachio Latte Art",
      title: "Pistachio Espresso Art",
      category: "Beverage",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      id: 3,
      src: "/images/dessert.png",
      alt: "Glossy chocolate sphere dome",
      title: "Valrhona Chocolate Sphere",
      category: "Dessert",
      span: "md:col-span-1 md:row-span-2",
    },
    {
      id: 4,
      src: "/images/chef.png",
      alt: "Executive Chef Marc Laurent in the kitchen",
      title: "Chef Marc Laurent in the kitchen",
      category: "Team",
      span: "md:col-span-2 md:row-span-1",
    },
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <article className="bg-cream min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              Sensory Vision
            </span>
            <span className="h-[1px] w-6 bg-gold-dark" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-charcoal font-light leading-tight">
            Visual <span className="font-normal italic text-gold-dark">Gallery</span>
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans font-light max-w-md mx-auto leading-relaxed">
            Take a visual tour of L&apos;Ambre. A celebration of curated dining ambiance, artisanal kitchen details, and gorgeous pastry designs.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {images.map((img, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              key={img.id}
              onClick={() => setSelectedIdx(idx)}
              className={`group relative overflow-hidden border border-gold/10 hover:border-gold transition-luxury cursor-pointer ${img.span}`}
            >
              {/* Image component */}
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover object-center transition-luxury group-hover:scale-104"
              />

              {/* Hover Dark Overlay & details slide up */}
              <div className="absolute inset-0 bg-charcoal/30 opacity-0 group-hover:opacity-100 transition-luxury flex flex-col justify-end p-6 z-10">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-luxury duration-500 flex flex-col space-y-2">
                  <span className="text-[9px] uppercase tracking-luxury text-gold font-bold">
                    {img.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-cream font-medium">
                    {img.title}
                  </h3>
                  <div className="flex items-center space-x-1.5 text-[9px] uppercase tracking-luxury text-cream/70 pt-1">
                    <ZoomIn size={10} className="text-gold" />
                    <span>View Closer</span>
                  </div>
                </div>
              </div>

              {/* Thin Decorative Border inside */}
              <div className="absolute inset-4 border border-cream/0 group-hover:border-cream/20 transition-luxury pointer-events-none z-20" />
            </motion.div>
          ))}
        </div>

        {/* Breathtaking Lightbox Modal */}
        <AnimatePresence>
          {selectedIdx !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIdx(null)}
              className="fixed inset-0 z-50 bg-charcoal/98 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              {/* Close button */}
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute top-6 right-6 p-3 text-cream/60 hover:text-cream hover:bg-cream/10 rounded-full transition-luxury cursor-pointer focus:outline-none z-55"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              {/* Left Selector */}
              <button
                onClick={handlePrev}
                className="absolute left-4 p-3 text-cream/60 hover:text-cream hover:bg-cream/10 rounded-full transition-luxury cursor-pointer focus:outline-none z-55 hidden sm:block"
                aria-label="Previous slide"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Active Image Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-4xl w-full h-[60vh] sm:h-[75vh] flex flex-col justify-between"
              >
                {/* Image Frame */}
                <div className="relative w-full h-[90%] border border-gold/20 overflow-hidden shadow-2xl">
                  <Image
                    src={images[selectedIdx].src}
                    alt={images[selectedIdx].alt}
                    fill
                    sizes="(max-w-1024px) 100vw, 1024px"
                    className="object-contain"
                  />
                </div>

                {/* Subtitle Details */}
                <div className="text-center sm:text-left flex flex-col sm:flex-row justify-between items-center py-4 px-2 text-cream space-y-2 sm:space-y-0">
                  <div>
                    <span className="text-[9px] uppercase tracking-luxury text-gold font-bold">
                      {images[selectedIdx].category}
                    </span>
                    <h2 className="font-serif text-lg sm:text-xl font-light">
                      {images[selectedIdx].title}
                    </h2>
                  </div>
                  <p className="text-[10px] uppercase tracking-luxury text-cream/50">
                    Slide {selectedIdx + 1} of {images.length}
                  </p>
                </div>
              </motion.div>

              {/* Right Selector */}
              <button
                onClick={handleNext}
                className="absolute right-4 p-3 text-cream/60 hover:text-cream hover:bg-cream/10 rounded-full transition-luxury cursor-pointer focus:outline-none z-55 hidden sm:block"
                aria-label="Next slide"
              >
                <ChevronRight size={24} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </article>
  );
}
