"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, MenuItem } from "@/lib/menuData";
import { Coffee, Pizza, Wine, Dessert } from "lucide-react";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<"all" | "pizza" | "coffee" | "drinks" | "dessert">("all");

  const categories = [
    { id: "all", label: "Full Gastronomy", icon: null },
    { id: "pizza", label: "Artisanal Pizza", icon: Pizza },
    { id: "coffee", label: "Bespoke Coffee", icon: Coffee },
    { id: "drinks", label: "Signature Drinks", icon: Wine },
    { id: "dessert", label: "Luxury Dessert", icon: Dessert },
  ];

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <article className="bg-cream min-h-screen py-16 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              The Art of Cooking
            </span>
            <span className="h-[1px] w-6 bg-gold-dark" />
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-charcoal font-light leading-tight">
            The Culinary <span className="font-normal italic text-gold-dark">Symphony</span>
          </h1>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans font-light max-w-md mx-auto leading-relaxed">
            Every dish is handcrafted by our master chefs, combining organic ingredients with modern artistry to satisfy the most demanding gourmet standards.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16 max-w-4xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`flex items-center space-x-2 px-5 py-3 transition-luxury border text-[10px] sm:text-xs font-sans uppercase tracking-luxury font-medium cursor-pointer rounded-none select-none ${
                  isActive
                    ? "bg-charcoal text-cream border-charcoal"
                    : "bg-transparent text-charcoal/70 border-gold/20 hover:border-gold hover:text-charcoal"
                }`}
              >
                {Icon && <Icon size={13} className={isActive ? "text-gold" : "text-charcoal/50"} />}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={dish.id}
                className="group bg-alabaster border border-gold/10 hover:border-gold transition-luxury flex flex-col justify-between"
              >
                {/* Image panel */}
                <div className="relative h-[240px] w-full overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-w-768px) 100vw, 33vw"
                    className="object-cover object-center transition-luxury group-hover:scale-104"
                  />
                  {/* Tag */}
                  {dish.tag && (
                    <div className="absolute top-4 left-4 bg-charcoal text-cream text-[9px] uppercase tracking-luxury font-semibold px-3 py-1.5 shadow-md">
                      {dish.tag}
                    </div>
                  )}
                </div>

                {/* Body panel */}
                <div className="p-8 flex flex-col flex-grow justify-between space-y-6 bg-alabaster">
                  <div className="space-y-4">
                    <div className="flex justify-between items-baseline gap-4">
                      <h3 className="font-serif text-xl text-charcoal group-hover:text-gold-dark transition-luxury font-medium">
                        {dish.name}
                      </h3>
                      <span className="font-serif text-lg text-gold-dark font-medium shrink-0">
                        ${dish.price}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal/65 leading-relaxed font-sans font-light">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-2 flex justify-between items-center text-[9px] uppercase tracking-luxury font-semibold text-bronze/60 border-t border-gold/5">
                    <span>Category: {dish.category}</span>
                    <span className="text-gold-dark">L&apos;Ambre Select</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dietary Note */}
        <div className="mt-20 text-center max-w-lg mx-auto bg-alabaster border border-gold/10 p-6">
          <p className="font-serif text-xs italic text-gold-dark">
            Note: Standard menu pricing excludes local taxes and a 15% gratuity. Please inform your server of any allergy profiles or strict dietary needs prior to ordering.
          </p>
        </div>

      </div>
    </article>
  );
}
