"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Heart, Sparkles } from "lucide-react";

export default function AboutPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } },
  };

  const chefs = [
    {
      name: "Marc Laurent",
      role: "Executive Chef",
      bio: "With over 15 years in Michelin-starred Parisian salons, Chef Marc blends classical French techniques with seasonal local organics. His culinary trademark lies in balancing heavy savory notes with floral acidity.",
      quote: "Every plate is a blank canvas designed to trigger a timeless sensory memory.",
      image: "/images/chef.png",
    },
    {
      name: "Sophie Dubois",
      role: "Head Pastry Chef",
      bio: "A graduate of the prestigious Lenôtre Paris, Sophie approaches pastries with pastry engineering discipline. She specializes in using low-glycemic natural honeys and gold leaf garnishes.",
      quote: "Dessert is not the end of a meal; it is the final impression that lingers in the heart.",
      image: "/images/dessert.png", // reusing dessert image cleanly
    },
  ];

  return (
    <article className="bg-cream">
      {/* 1. Elegant Header */}
      <section className="py-20 border-b border-gold/10 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center items-center space-x-3 mb-4"
        >
          <span className="h-[1px] w-6 bg-gold-dark" />
          <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
            Our Heritage & Vision
          </span>
          <span className="h-[1px] w-6 bg-gold-dark" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl text-charcoal font-light leading-tight"
        >
          Crafting Moments of <br />
          <span className="font-normal italic text-gold-dark">Timeless Gastronomy</span>
        </motion.h1>
      </section>

      {/* 2. Detailed Story Section */}
      <section className="py-20 px-6 lg:px-8 border-b border-gold/10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Story Text */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light">
              The Genesis of <span className="font-normal italic text-gold-dark">L&apos;Ambre</span>
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-charcoal/70 leading-relaxed font-sans font-light">
              <p>
                Founded in the autumn of 2018, L&apos;Ambre arose from a collaborative aspiration between visionary chef Marc Laurent and master sommelier André Moreau. Their goal was to create a modern fine-dining establishment that strips away the cold, rigid intimidation of traditional premium dining, replacing it with warm, sensory comfort and absolute design elegance.
              </p>
              <p>
                We selected the name **L&apos;Ambre** (Amber) because it captures the warm, organic glowing hues of fine cognac, glowing embers, and late-afternoon sun rays reflecting on gold cutlery. This color story informs everything we do—from the soft lighting curves of our dining room to the warm caramel and gold finishes of our pastries and signature truffle crusts.
              </p>
              <p>
                We believe that premium food is an intimate language of care. We know the name of the boutique organic farmer who harvested our saffron, the family farm that pressed our cold-extracted virgin olive oil, and the sustainable day-boat captain who caught our morning sea bass. This attention to origin is the heartbeat of our brand.
              </p>
            </div>

            {/* Core Values grid */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="flex space-x-3 items-start">
                <Award size={18} className="text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-sans font-semibold uppercase tracking-luxury text-charcoal">Michelin Standards</h4>
                  <p className="text-[10px] text-charcoal/60 mt-1">Rigorous culinary discipline in every detail.</p>
                </div>
              </div>
              <div className="flex space-x-3 items-start">
                <ShieldCheck size={18} className="text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[11px] font-sans font-semibold uppercase tracking-luxury text-charcoal">Sustainable Sourcing</h4>
                  <p className="text-[10px] text-charcoal/60 mt-1">100% traceably organic and fair-trade purveyors.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Large decorative block image */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[450px] w-full border border-gold/15 overflow-hidden">
            <Image
              src="/images/hero_ambiance.png"
              alt="L'Ambre dining salon interior layout"
              fill
              sizes="(max-w-768px) 100vw, 40vw"
              className="object-cover object-center transform scale-102 hover:scale-105 transition-luxury"
            />
          </div>
        </div>
      </section>

      {/* 3. Chef / Team Showcase Section */}
      <section className="py-24 px-6 lg:px-8 border-b border-gold/10 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <div className="flex justify-center items-center space-x-3">
            <span className="h-[1px] w-6 bg-gold-dark" />
            <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold-dark font-semibold">
              The Culinary Masters
            </span>
            <span className="h-[1px] w-6 bg-gold-dark" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal font-light">
            Led by Artistic <span className="font-normal italic text-gold-dark">Visionaries</span>
          </h2>
          <p className="text-xs sm:text-sm text-charcoal/60 font-sans font-light">
            Meet the culinary artists who pour their hearts, craftsmanship, and years of international training into L&apos;Ambre&apos;s daily creations.
          </p>
        </div>

        {/* Chefs Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {chefs.map((chef) => (
            <motion.div
              key={chef.name}
              variants={itemVariants}
              className="bg-alabaster border border-gold/10 p-8 flex flex-col md:flex-row items-center md:items-start gap-8"
            >
              {/* Image Frame */}
              <div className="relative h-[220px] w-[180px] shrink-0 overflow-hidden border border-gold/15 shadow-sm">
                <Image
                  src={chef.image}
                  alt={chef.name}
                  fill
                  sizes="180px"
                  className="object-cover object-center transition-luxury hover:scale-103"
                />
              </div>

              {/* Bio and Quote */}
              <div className="flex flex-col justify-between h-full space-y-4 text-center md:text-left">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-luxury text-gold-dark font-semibold">
                    {chef.role}
                  </span>
                  <h3 className="font-serif text-2xl text-charcoal font-medium">
                    Chef {chef.name}
                  </h3>
                  <p className="text-xs text-charcoal/65 leading-relaxed font-sans font-light">
                    {chef.bio}
                  </p>
                </div>
                
                {/* Quote */}
                <div className="pt-2 border-t border-gold/10">
                  <p className="font-serif text-xs text-gold-dark italic leading-relaxed">
                    &quot;{chef.quote}&quot;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. Sensory Vision / Atmosphere Section */}
      <section className="py-24 bg-charcoal text-cream px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text block */}
          <div className="space-y-6 max-w-xl">
            <div className="flex items-center space-x-3">
              <span className="h-[1px] w-6 bg-gold" />
              <span className="text-[10px] sm:text-xs font-sans tracking-luxury uppercase text-gold font-semibold">
                An Immersive Ambience
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-cream font-light leading-tight">
              A Symphony of <br />
              <span className="font-normal italic text-gold">Senses & Light</span>
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-cream/70 leading-relaxed font-sans font-light">
              <p>
                At L&apos;Ambre, fine gastronomy is only one part of the sensory journey. We believe the physical environment is an active participant in your meal. Our salon layout was designed with wide acoustic space, ensuring that conversations flow with quiet, comfortable privacy.
              </p>
              <p>
                Our lighting curves slowly shift through the evening, matching the natural setting sun to preserve your circadian comfort. Every custom clay plate is handcrafted in the Hudson Valley, texturing the physical touch of every serving.
              </p>
              <p>
                A slow, bespoke soundtrack of warm jazz, ambient cello, and soft acoustic records plays softly in the background, creating a cozy and luxurious cushion for your thoughts and memories.
              </p>
            </div>
            
            {/* Custom mini bullet items */}
            <div className="grid grid-cols-2 gap-4 pt-4 text-[10px] sm:text-xs text-gold-light uppercase tracking-luxury font-semibold">
              <span className="flex items-center space-x-2">
                <Heart size={14} className="text-gold" />
                <span>Comfort Acoustics</span>
              </span>
              <span className="flex items-center space-x-2">
                <Sparkles size={14} className="text-gold" />
                <span>Bespoke Lighting</span>
              </span>
            </div>
          </div>

          {/* Side overlapping image collage */}
          <div className="relative h-[320px] sm:h-[450px] w-full flex justify-center items-center">
            {/* Background ambiance collage frame */}
            <div className="relative w-[85%] h-[85%] border border-gold/20 overflow-hidden opacity-80">
              <Image
                src="/images/hero_ambiance.png"
                alt="Ambiance light profile"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
            {/* Overlay foreground pastry art frame */}
            <div className="absolute bottom-0 left-0 w-[45%] h-[55%] border border-gold/45 overflow-hidden shadow-2xl hidden sm:block">
              <Image
                src="/images/coffee.png"
                alt="Exquisite coffee crafting detail"
                fill
                sizes="200px"
                className="object-cover object-center"
              />
            </div>
          </div>

        </div>
      </section>
    </article>
  );
}
