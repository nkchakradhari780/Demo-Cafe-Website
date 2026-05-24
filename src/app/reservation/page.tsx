"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, Award, CheckCircle2, Ticket } from "lucide-react";
import Button from "@/components/Button";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  date?: string;
  time?: string;
  guests?: string;
}

export default function ReservationPage() {
  const [formValues, setFormValues] = useState<FormValues>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const timeSlots = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", 
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", 
    "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const tempErrors: FormErrors = {};
    if (!formValues.name.trim()) tempErrors.name = "Please provide your full name.";
    
    if (!formValues.email.trim()) {
      tempErrors.email = "Please provide your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.email)) {
      tempErrors.email = "Please provide a valid email format.";
    }

    if (!formValues.phone.trim()) {
      tempErrors.phone = "Please provide your contact phone number.";
    } else if (!/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/.test(formValues.phone)) {
      tempErrors.phone = "Please provide a valid contact number.";
    }

    if (!formValues.date) tempErrors.date = "Please select a booking date.";
    if (!formValues.time) tempErrors.time = "Please select a preferred seating time.";
    if (!formValues.guests) tempErrors.guests = "Please select the guest count.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate luxury API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmed(true);
      // Generate a random high-end booking reference
      const randId = `AMB-${Math.floor(1000 + Math.random() * 9000)}`;
      setTicketId(randId);
    }, 1800);
  };

  return (
    <article className="bg-cream min-h-screen py-16 px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div
              key="booking-form"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6 }}
              className="bg-alabaster border border-gold/15 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden shadow-xl"
            >
              {/* Left Column: Premium Branding Sidebar */}
              <div className="lg:col-span-4 bg-charcoal p-8 text-cream flex flex-col justify-between relative min-h-[300px] lg:min-h-auto">
                <div className="space-y-6">
                  <span className="text-[10px] uppercase tracking-luxury text-gold font-semibold">
                    The Salon Table
                  </span>
                  <h1 className="font-serif text-3xl font-light leading-tight">
                    Secure <br />
                    <span className="font-normal italic text-gold">Your Seating</span>
                  </h1>
                  <p className="text-xs text-cream/70 leading-relaxed font-sans font-light">
                    Every reservation guarantees an exquisite culinary journey. Select your time and details, and our chefs will orchestrate a sensory story just for you.
                  </p>
                </div>
                
                {/* Visual guidelines */}
                <div className="space-y-4 pt-8 border-t border-gold/10">
                  <div className="flex items-center space-x-2 text-[10px] text-gold uppercase tracking-luxury font-semibold">
                    <Award size={14} />
                    <span>L&apos;Ambre Premium Service</span>
                  </div>
                  <p className="text-[9px] text-cream/50">
                    * Casual luxury attire recommended. Seating holds for a maximum of 15 minutes past reservation.
                  </p>
                </div>
              </div>

              {/* Right Column: Detailed Form inputs */}
              <form onSubmit={handleSubmit} className="lg:col-span-8 p-8 sm:p-12 space-y-6">
                
                {/* 2x2 Fields Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formValues.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Lord Sterling"
                      className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                        errors.name ? "border-red-400" : "border-gold/20"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[9px] text-red-500 font-sans">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formValues.email}
                      onChange={handleInputChange}
                      placeholder="e.g. sterling@luxury.com"
                      className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                        errors.email ? "border-red-400" : "border-gold/20"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[9px] text-red-500 font-sans">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Contact Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formValues.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 (555) 0199"
                      className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                        errors.phone ? "border-red-400" : "border-gold/20"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-[9px] text-red-500 font-sans">{errors.phone}</p>
                    )}
                  </div>

                  {/* Guests Dropdown */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Guest Count
                    </label>
                    <div className="relative">
                      <select
                        name="guests"
                        value={formValues.guests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-cream border border-gold/20 text-xs text-charcoal outline-none rounded-none appearance-none transition-luxury focus:border-gold-dark"
                      >
                        <option value="1">1 Seater</option>
                        <option value="2">2 Seaters (Standard)</option>
                        <option value="3">3 Seaters</option>
                        <option value="4">4 Seaters (Family)</option>
                        <option value="5">5 Seaters</option>
                        <option value="6">6 Seaters (Private Suite)</option>
                        <option value="8">8 Seaters (Private Hall)</option>
                        <option value="10">10 Seaters (Chef&apos;s Table)</option>
                      </select>
                      <Users size={14} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gold-dark pointer-events-none" />
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        value={formValues.date}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none transition-luxury focus:border-gold-dark ${
                          errors.date ? "border-red-400" : "border-gold/20"
                        }`}
                      />
                    </div>
                    {errors.date && (
                      <p className="text-[9px] text-red-500 font-sans">{errors.date}</p>
                    )}
                  </div>

                  {/* Time Slots Grid-Like Selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                      Seating Time
                    </label>
                    <div className="relative">
                      <select
                        name="time"
                        value={formValues.time}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-cream border text-xs text-charcoal outline-none rounded-none appearance-none transition-luxury focus:border-gold-dark ${
                          errors.time ? "border-red-400" : "border-gold/20"
                        }`}
                      >
                        <option value="">Choose Time Slot</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      <Clock size={14} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gold-dark pointer-events-none" />
                    </div>
                    {errors.time && (
                      <p className="text-[9px] text-red-500 font-sans">{errors.time}</p>
                    )}
                  </div>
                </div>

                {/* Textarea Special Requests */}
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-luxury font-semibold text-charcoal/80">
                    Allergies or Special Occasions (Optional)
                  </label>
                  <textarea
                    name="requests"
                    value={formValues.requests}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="e.g. Celebrating an anniversary, strict gluten allergy profile, preferred window seating..."
                    className="w-full px-4 py-3 bg-cream border border-gold/20 text-xs text-charcoal outline-none rounded-none resize-none transition-luxury focus:border-gold-dark"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full py-4 text-xs font-semibold"
                  >
                    {isSubmitting ? "Orchestrating Seating..." : "Confirm My Table"}
                  </Button>
                </div>
              </form>
            </motion.div>
          ) : (
            /* Luxury digital receipt confirmation ticket state */
            <motion.div
              key="booking-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="bg-charcoal border border-gold/30 p-8 sm:p-12 text-cream text-center shadow-2xl relative max-w-xl mx-auto overflow-hidden"
            >
              {/* Decorative radial blur for premium atmosphere background */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col items-center space-y-6">
                
                {/* Ambient dynamic Check icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                  className="p-4 bg-gold/15 rounded-full border border-gold/40 text-gold"
                >
                  <CheckCircle2 size={36} />
                </motion.div>

                {/* Congratulatory copy */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-luxury text-gold font-bold">
                    Seating Confirmed
                  </span>
                  <h2 className="font-serif text-3xl font-light">
                    Table Reserved at <span className="font-normal italic text-gold">L&apos;Ambre</span>
                  </h2>
                  <p className="text-xs text-cream/70 max-w-sm mx-auto leading-relaxed">
                    Greetings, {formValues.name}. Your table is successfully booked. A digital confirmation summary has been routed to your inbox at **{formValues.email}**.
                  </p>
                </div>

                {/* Digital Ticket Layout */}
                <div className="w-full bg-cream/5 border border-gold/10 p-6 space-y-4 my-2 text-left relative">
                  
                  {/* Decorative Ticket Punches */}
                  <div className="absolute -left-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-charcoal rounded-full border-r border-gold/10" />
                  <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-charcoal rounded-full border-l border-gold/10" />

                  {/* Refined ticket details */}
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-luxury text-gold font-semibold pb-3 border-b border-cream/10">
                    <span className="flex items-center gap-1.5">
                      <Ticket size={12} />
                      <span>Seating Pass</span>
                    </span>
                    <span className="text-cream">{ticketId}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-sans font-light text-cream/80 pt-1">
                    <div>
                      <p className="text-[9px] uppercase tracking-luxury text-gold-light/45">Date</p>
                      <p className="font-medium text-cream">{formValues.date}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-luxury text-gold-light/45">Time</p>
                      <p className="font-medium text-cream">{formValues.time}</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-luxury text-gold-light/45">Guests</p>
                      <p className="font-medium text-cream">{formValues.guests} Seaters</p>
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-luxury text-gold-light/45">Salon Lounge</p>
                      <p className="font-medium text-cream">Main Gallery</p>
                    </div>
                  </div>
                </div>

                {/* Action CTA to head home or menu */}
                <div className="pt-4 flex flex-col sm:flex-row gap-4 w-full justify-center">
                  <Button onClick={() => setConfirmed(false)} variant="secondary" className="px-6 py-3.5 border-cream/20 text-cream hover:border-gold hover:text-gold text-[10px]">
                    Book Another Seating
                  </Button>
                  <Button href="/menu" variant="gold" className="px-6 py-3.5 text-[10px]">
                    Explore Gastronomy
                  </Button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
