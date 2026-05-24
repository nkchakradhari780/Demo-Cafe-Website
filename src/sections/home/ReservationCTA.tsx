"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/Button";

export default function ReservationCTA() {
  return (
    <section className="relative py-32 bg-charcoal overflow-hidden px-6 text-center">
      {/* Background Image with elegant dark gold overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_ambiance.png"
          alt="L'Ambre Fine Dining Hall"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30 transform scale-102"
        />
        {/* Deep luxurious color mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/90 to-charcoal/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-6 sm:space-y-8">
        
        {/* Sparkle Gold Icon Spacer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-12 h-[1px] bg-gold"
        />

        {/* Small gold line */}
        <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold font-semibold">
          Exquisite Evenings Await
        </span>

        {/* Title */}
        <h2 className="font-serif text-3xl sm:text-5xl text-cream font-light leading-tight">
          Secure Your Table for an <br />
          <span className="font-normal italic text-gold">Unforgettable Gastronomy</span>
        </h2>

        {/* Short Text */}
        <p className="text-xs sm:text-sm text-cream/70 leading-relaxed font-sans max-w-xl font-light">
          Whether celebrating a milestone, hosting a private salon meeting, or seeking an intimate evening of high-end tastes, our dedicated team is at your complete service.
        </p>

        {/* Action Button */}
        <div className="pt-4">
          <Button href="/reservation" variant="gold" className="px-10 py-5">
            Book A Reservation
          </Button>
        </div>

        {/* Opening note */}
        <p className="text-[9px] uppercase tracking-luxury text-gold-light/60 font-sans">
          Recommended booking: 2 weeks in advance • Walk-ins subject to availability
        </p>
      </div>
    </section>
  );
}
