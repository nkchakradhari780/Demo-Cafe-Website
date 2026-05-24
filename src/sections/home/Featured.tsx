"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { menuItems } from "@/lib/menuData";
import Button from "@/components/Button";

export default function Featured() {
  // Grab the signature / chef special items
  const featuredDishes = menuItems.filter((item) => item.tag === "Signature");

  return (
    <section className="py-24 bg-cream border-t border-gold/10 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <span className="h-[1px] w-6 bg-gold-dark" />
              <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
                Chef&apos;s Recommendations
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-light leading-tight">
              Signature <span className="font-normal italic text-gold-dark">Delicacies</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans max-w-md leading-relaxed">
            Every creation at L&apos;Ambre represents a harmonious dialogue between the seasons and the chef&apos;s culinary philosophy. Explore our three masterpiece selections.
          </p>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col bg-alabaster border border-gold/10 hover:border-gold transition-luxury relative"
            >
              {/* Product Image Container */}
              <div className="relative h-[280px] sm:h-[320px] w-full overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover object-center transition-luxury group-hover:scale-105"
                />
                
                {/* Ribbon Tag */}
                {dish.tag && (
                  <div className="absolute top-4 left-4 bg-charcoal text-cream text-[9px] uppercase tracking-luxury font-semibold px-3 py-1.5 shadow-md">
                    {dish.tag}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col flex-grow justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-serif text-xl sm:text-2xl text-charcoal group-hover:text-gold-dark transition-luxury">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-lg text-gold-dark font-medium pl-4">
                      ${dish.price}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal/65 leading-relaxed font-sans font-light">
                    {dish.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/menu"
                    className="inline-flex items-center text-[10px] uppercase tracking-luxury text-charcoal font-semibold border-b border-charcoal/20 hover:border-gold hover:text-gold transition-luxury pb-0.5"
                  >
                    View Ingredients
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Call to Full Menu */}
        <div className="flex justify-center">
          <Button href="/menu" variant="secondary" className="px-10">
            Explore Full Gastronomy Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
